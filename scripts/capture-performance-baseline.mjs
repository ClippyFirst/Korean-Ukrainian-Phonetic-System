import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';

const baseUrl = process.env.PERFORMANCE_BASE_URL || 'http://127.0.0.1:4173';
const outputDir = 'artifacts/performance-baseline';
const samplesPerPage = 5;
const routes = [
  { name: 'service', path: '/' },
  { name: 'methodology', path: '/system.html' },
];
const profiles = [
  {
    name: 'desktop-local',
    viewport: { width: 1440, height: 1000 },
    latencyMs: 0,
    downloadBytesPerSecond: 0,
    uploadBytesPerSecond: 0,
    cpuRate: 1,
  },
  {
    name: 'mobile-constrained',
    viewport: { width: 390, height: 844 },
    latencyMs: 150,
    downloadBytesPerSecond: 1.6 * 1024 * 1024 / 8,
    uploadBytesPerSecond: 750 * 1024 / 8,
    cpuRate: 4,
  },
];

const median = (values) => {
  const sorted = values.filter(Number.isFinite).sort((a, b) => a - b);
  if (!sorted.length) return null;
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
};
const round = (value) => value == null ? null : Math.round(value * 100) / 100;

const browser = await chromium.launch({ headless: true });
const report = {
  schema: 'clippyfirst-browser-performance-baseline-v1',
  generatedAt: new Date().toISOString(),
  baseUrl,
  environment: {
    browser: 'Playwright Chromium',
    cache: 'disabled per sample',
    samplesPerPageAndProfile: samplesPerPage,
    profiles,
    note: 'Synthetic throttling on a local production preview; compare runs on the same GitHub-hosted runner class.',
  },
  pages: [],
};

try {
  for (const route of routes) {
    for (const profile of profiles) {
      const samples = [];
      for (let index = 0; index < samplesPerPage; index += 1) {
        const context = await browser.newContext({
          viewport: profile.viewport,
          reducedMotion: 'reduce',
          serviceWorkers: 'block',
        });
        const page = await context.newPage();
        const cdp = await context.newCDPSession(page);
        await cdp.send('Network.enable');
        await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
        await cdp.send('Emulation.setCPUThrottlingRate', { rate: profile.cpuRate });
        if (profile.latencyMs > 0) {
          await cdp.send('Network.emulateNetworkConditions', {
            offline: false,
            latency: profile.latencyMs,
            downloadThroughput: profile.downloadBytesPerSecond,
            uploadThroughput: profile.uploadBytesPerSecond,
            connectionType: 'cellular4g',
          });
        }
        await page.addInitScript(() => {
          window.__clippyLargestContentfulPaint = 0;
          try {
            const observer = new PerformanceObserver((list) => {
              for (const entry of list.getEntries()) {
                window.__clippyLargestContentfulPaint = entry.startTime;
              }
            });
            observer.observe({ type: 'largest-contentful-paint', buffered: true });
          } catch {}
        });

        const response = await page.goto(new URL(route.path, baseUrl).href, {
          waitUntil: 'load',
          timeout: 60000,
        });
        if (!response?.ok()) {
          throw new Error(route.path + ' returned HTTP ' + (response?.status() ?? 'no response'));
        }
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(300);

        const metrics = await page.evaluate(() => {
          const navigation = performance.getEntriesByType('navigation')[0];
          const paints = performance.getEntriesByType('paint');
          const resources = performance.getEntriesByType('resource')
            .filter((entry) => {
              const url = new URL(entry.name);
              return url.origin === location.origin && /\\.(?:js|css|woff2?|ttf|otf)(?:$|\\?)/iu.test(url.pathname);
            })
            .map((entry) => ({
              path: new URL(entry.name).pathname,
              type: /\\.m?js$/iu.test(new URL(entry.name).pathname) ? 'js'
                : /\\.css$/iu.test(new URL(entry.name).pathname) ? 'css' : 'font',
              encodedBytes: entry.encodedBodySize || entry.transferSize || 0,
              decodedBytes: entry.decodedBodySize || 0,
              durationMs: entry.duration,
            }));
          const sum = (type) => resources.filter((item) => item.type === type)
            .reduce((total, item) => total + item.encodedBytes, 0);
          const largestJs = resources.filter((item) => item.type === 'js')
            .sort((a, b) => b.encodedBytes - a.encodedBytes)[0] || null;
          return {
            domContentLoadedMs: navigation?.domContentLoadedEventEnd ?? null,
            loadMs: navigation?.loadEventEnd ?? null,
            responseMs: navigation?.responseEnd ?? null,
            fcpMs: paints.find((entry) => entry.name === 'first-contentful-paint')?.startTime ?? null,
            lcpMs: window.__clippyLargestContentfulPaint || null,
            jsEncodedBytes: sum('js'),
            cssEncodedBytes: sum('css'),
            fontEncodedBytes: sum('font'),
            largestJs,
            resources,
          };
        });
        samples.push(metrics);
        await context.close();
      }

      const summary = {
        page: route.name,
        path: route.path,
        profile: profile.name,
        sampleCount: samples.length,
        median: Object.fromEntries([
          'domContentLoadedMs', 'loadMs', 'responseMs', 'fcpMs', 'lcpMs',
          'jsEncodedBytes', 'cssEncodedBytes', 'fontEncodedBytes',
        ].map((key) => [key, round(median(samples.map((sample) => sample[key])))])),
        largestJs: samples[0].largestJs,
        samples,
      };
      report.pages.push(summary);
    }
  }
} finally {
  await browser.close();
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + '/baseline.json', JSON.stringify(report, null, 2) + '\\n');
const markdown = [
  '# Browser performance baseline',
  '',
  'Local production preview; Playwright Chromium; cache disabled; five cold samples per page/profile.',
  'Desktop: 1440×1000, no throttling. Mobile: 390×844, 150 ms latency, 1.6 Mbps down, 750 Kbps up, 4× CPU.',
  '',
  '| Page | Profile | DCL median (ms) | Load median (ms) | FCP median (ms) | LCP median (ms) | JS bytes | CSS bytes |',
  '|---|---|---:|---:|---:|---:|---:|---:|',
  ...report.pages.map((page) => '| ' + [
    page.page,
    page.profile,
    page.median.domContentLoadedMs,
    page.median.loadMs,
    page.median.fcpMs,
    page.median.lcpMs,
    page.median.jsEncodedBytes,
    page.median.cssEncodedBytes,
  ].join(' | ') + ' |'),
  '',
  'This artifact is an observational baseline, not a performance pass/fail threshold. Synthetic throttling is directional and does not replace measurements on representative physical devices.',
  '',
];
writeFileSync(outputDir + '/summary.md', markdown.join('\\n'));
for (const page of report.pages) {
  console.log(JSON.stringify({
    page: page.page,
    profile: page.profile,
    median: page.median,
    largestJs: page.largestJs,
  }));
}
