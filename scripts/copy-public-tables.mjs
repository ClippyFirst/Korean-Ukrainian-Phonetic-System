import {copyFile, mkdir, readFile, stat} from 'node:fs/promises';
import {dirname, resolve, sep} from 'node:path';
import {pathToFileURL} from 'node:url';

const root = process.cwd();
const ignoredSchemes = /^(?:https?:|mailto:|tel:|data:|javascript:|#)/i;

/** Discover all direct docs/ and research/ links in system.html. */
export function collectMethodologyReferences(html) {
  const references = new Set();
  for (const match of html.matchAll(/\bhref\s*=\s*["']([^"']+)["']/gi)) {
    const raw = match[1].trim();
    if (!raw || ignoredSchemes.test(raw)) continue;
    const pathname = decodeURIComponent(raw.split(/[?#]/, 1)[0]);
    const normalized = pathname.replace(/^\.\//, '');
    if (/^(?:docs|research)\//.test(normalized)) references.add(normalized);
  }
  return [...references].sort();
}

export async function publishMethodologyReferences({rootDir = root, outputDir = resolve(rootDir, 'dist')} = {}) {
  const html = await readFile(resolve(rootDir, 'system.html'), 'utf8');
  const references = collectMethodologyReferences(html);
  if (references.length === 0) throw new Error('No docs/ or research/ references found in system.html');

  for (const relativePath of references) {
    const source = resolve(rootDir, relativePath);
    const destination = resolve(outputDir, relativePath);
    if (!source.startsWith(resolve(rootDir) + sep)) throw new Error(`Unsafe source path: ${relativePath}`);
    if (!destination.startsWith(resolve(outputDir) + sep)) throw new Error(`Unsafe output path: ${relativePath}`);
    await mkdir(dirname(destination), {recursive: true});
    await copyFile(source, destination);
  }

  for (const relativePath of references) {
    const {size} = await stat(resolve(outputDir, relativePath));
    if (size === 0) throw new Error(`Published methodology reference is empty: ${relativePath}`);
  }

  console.log(`Published and verified ${references.length} direct methodology references under dist/ (docs/, research/).`);
  return references;
}

const invokedPath = process.argv[1] ? resolve(process.argv[1]) : '';
if (invokedPath && pathToFileURL(invokedPath).href === import.meta.url) {
  await publishMethodologyReferences();
}
