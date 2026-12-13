import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (path) => readFileSync(join(root, path), 'utf8');

test('the canonical release script includes tests, dependency audit, rights, generated data and build', () => {
  const pkg = JSON.parse(read('package.json'));
  const script = pkg.scripts['check:release'];
  assert.ok(script);
  for (const command of [
    'npm test',
    'npm run audit:dependencies',
    'npm run audit:source-rights',
    'npm run check:ipa-target-data',
    'npm run build',
  ]) {
    assert.ok(script.includes(command), 'missing release gate command: ' + command);
  }
  assert.equal(pkg.scripts['audit:dependencies'], 'npm audit --audit-level=high');
});

test('Verify and Pages deployment both invoke the canonical release gate before publication', () => {
  const verify = read('.github/workflows/verify.yml');
  const deploy = read('.github/workflows/deploy-pages.yml');
  assert.match(verify, /run: npm run check:release/u);
  assert.match(deploy, /run: npm run check:release/u);
  assert.ok(
    deploy.indexOf('run: npm run check:release') < deploy.indexOf('name: Upload Pages artifact'),
    'Pages artifact upload must follow the complete release gate',
  );
});

test('all first-party workflow actions use the maintained Node 24-compatible majors', () => {
  const dir = join(root, '.github/workflows');
  const workflows = readdirSync(dir).filter((name) => name.endsWith('.yml') || name.endsWith('.yaml'));
  assert.ok(workflows.length > 0);
  for (const name of workflows) {
    const content = readFileSync(join(dir, name), 'utf8');
    assert.doesNotMatch(content, /actions\/checkout@v[1-6](?:\b|$)/u, name + ': outdated checkout action');
    assert.doesNotMatch(content, /actions\/setup-node@v[1-6](?:\b|$)/u, name + ': outdated setup-node action');
    assert.doesNotMatch(content, /actions\/setup-python@v[1-6](?:\b|$)/u, name + ': outdated setup-python action');
  }
});

test('Python dependency consistency is checked in test, verification and deployment workflows', () => {
  for (const path of [
    '.github/workflows/test.yml',
    '.github/workflows/verify.yml',
    '.github/workflows/deploy-pages.yml',
  ]) {
    assert.match(read(path), /python -m pip check/u, path + ': missing pip check');
  }
});
