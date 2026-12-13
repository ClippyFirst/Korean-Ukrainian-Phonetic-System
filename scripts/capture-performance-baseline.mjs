import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';

const baseUrl = process.env.PERFORMANCE_BASE_URL || 'http://127.0.0.1:4173';
const outputDir = 'artifacts/performance-baseline';
const samplesPerPage = 5;
const routes = [
  { name: 'service', path: '/' },
  { name: 'methodology', path: '/system.html' },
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
    viewport: { width: 1440, height: 1000 },
    cache: 'disabled per sample',
    samplesPerPage,
    throttling: 'none; local production preview on GitHub-hosted runner',
  },
  pages: [],
};

try {
  for (const route of routes) {
    const samples = [];
    for (let index = 0; index < samplesPerPage; index += 1) {
      const context = await browser.newContext({
        viewport: { width: 1440, height: 1000 },
        reducedMotion: 'reduce',
        serviceWorkers: 'block',
      });
      const page = await context.newPage();
      const cdp = await context.newCDPSession(page);
      await cdp.send('Network.enable');
      await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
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
        timeout: 30000,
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
} finally {
  await browser.close();
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + '/baseline.json', JSON.stringify(report, null, 2) + '\\n');
const markdown = [
  '# Browser performance baseline',
  '',
  'Local production preview; Playwright Chromium; 1440×1000; cache disabled; five cold samples per page; no CPU/network throttling.',
  '',
  '| Page | DCL median (ms) | Load median (ms) | FCP median (ms) | LCP median (ms) | JS (encoded bytes) | CSS (encoded bytes) |',
  '|---|---:|---:|---:|---:|---:|---:|',
  ...report.pages.map((page) => '| ' + [
    page.page,
    page.median.domContentLoadedMs,
    page.median.loadMs,
    page.median.fcpMs,
    page.median.lcpMs,
    page.median.jsEncodedBytes,
    page.median.cssEncodedBytes,
  ].join(' | ') + ' |'),
  '',
  'This artifact is an observational baseline, not a performance pass/fail threshold. CI runner timings are not a substitute for representative mobile/network measurements.',
  '',
];
writeFileSync(outputDir + '/summary.md', markdown.join('\\n'));
for (const page of report.pages) {
  console.log(JSON.stringify({
    page: page.page,
    median: page.median,
    largestJs: page.largestJs,
  }));
}
