import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const workflowDir = join(root, '.github/workflows');

test('all JavaScript GitHub Actions use maintained Node 24-compatible major versions', () => {
  const expected = new Map([
    ['actions/checkout', 'v7'],
    ['actions/setup-node', 'v7'],
    ['actions/setup-python', 'v7'],
    ['actions/configure-pages', 'v6'],
    ['actions/upload-pages-artifact', 'v5'],
    ['actions/deploy-pages', 'v5'],
    ['actions/upload-artifact', 'v7'],
    ['actions/download-artifact', 'v8'],
    ['mamba-org/setup-micromamba', 'v3'],
  ]);
  const workflows = readdirSync(workflowDir).filter(name => /\.ya?ml$/u.test(name));
  const seen = new Set();
  for (const name of workflows) {
    const content = readFileSync(join(workflowDir, name), 'utf8');
    for (const match of content.matchAll(/^\s*uses:\s*([A-Za-z0-9_.-]+)@([^\s#]+)/gmu)) {
      const [, action, version] = match;
      if (!expected.has(action)) continue;
      seen.add(action);
      assert.equal(version, expected.get(action), `${name}: ${action} must use ${expected.get(action)}, got ${version}`);
    }
  }
  for (const action of expected.keys()) {
    if (action === 'mamba-org/setup-micromamba') continue;
    if (action === 'actions/configure-pages' || action === 'actions/upload-pages-artifact' || action === 'actions/deploy-pages') {
      assert.ok(seen.has(action), `Pages action ${action} must remain present in the deployment workflow`);
    }
  }
});
