import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = path => readFileSync(join(root, path), 'utf8');
const baseline = '02f5ccd0fbd4611227b3dca72ddf006deffd5df8';

test('current repository summaries identify the verified audit baseline, not its parent', () => {
  const checks = [
    ['README.md', /Latest verified mainline baseline at start of this audit/u],
    ['docs/MASTER-EXECUTION-PLAN-AND-CHAT-HANDOFF.md', /Audit baseline main/u],
    ['docs/REPOSITORY-AUDIT-AND-STRUCTURE-2026-11-06.md', /Audit baseline main/u],
    ['docs/REPOSITORY-STRUCTURE.md', /Latest verified mainline baseline/u],
    ['research/ACCEPTANCE-GATES.md', /Latest verified mainline baseline/u],
    ['research/ROADMAP.md', /Latest verified mainline baseline/u],
  ];
  for (const [path, heading] of checks) {
    const content = read(path);
    const markers = {
      'README.md': '> **Benchmark snapshot',
      'docs/MASTER-EXECUTION-PLAN-AND-CHAT-HANDOFF.md': '## Previous mainline closeout',
      'docs/REPOSITORY-AUDIT-AND-STRUCTURE-2026-11-06.md': '## Prior exact-head verification observed',
      'docs/REPOSITORY-STRUCTURE.md': '\n---',
      'research/ACCEPTANCE-GATES.md': '\n---',
      'research/ROADMAP.md': '\n---',
    };
    const currentBlock = content.split(markers[path])[0];
    assert.match(currentBlock, heading, path + ': missing current baseline label');
    assert.ok(currentBlock.includes(baseline), path + ': missing verified main baseline SHA');
    assert.ok(!currentBlock.includes('76cf865759e888f88c73c12dddd69c769558408d'), path + ': stale parent SHA is presented as current');
  }
});

test('current release evidence points to the latest exact-main workflow runs', () => {
  const readme = read('README.md').split('> **Benchmark snapshot')[0];
  for (const run of ['49240074346', '49240074318', '49240074337', '49240074326', '49240074245']) {
    assert.ok(readme.includes(run), 'README is missing latest exact-main run ' + run);
  }
});

test('shared [sʰ] target is distinguished from Native broad source-phonology output', () => {
  const native = read('docs/CLIPPYFIRST-NATIVE-KOREAN-UKRAINIAN-TABLE.md');
  assert.match(native, /Native broad v2 у базовому рядку ㅅ формує \[s\], а не \[sʰ\]/u);
  assert.match(native, /спільного\/default IPA-адаптера[\s\S]*\[sʰ\][\s\S]*с'/u);
  assert.match(native, /не твердження, що Native broad генерує \[sʰ\]/u);

  const narrow = read('docs/CLIPPYFIRST-NARROW-V36-KOREAN-UKRAINIAN-TABLE.md');
  assert.match(narrow, /\| ㅅ \| \[sʰ\] \/ \[ɕʰ\] \| с' \/ с'ь \|/u);

  const evidence = read('docs/METHODOLOGY-CLAIMS-AND-EVIDENCE-REGISTER-2026-10-30.md').split('\n# 2026-12-12')[0];
  assert.match(evidence, /Fortition is represented consistently[\s\S]*DONE_VERIFIED/u);
  assert.match(evidence, /Aspirated alveolar sibilant retains aspiration[\s\S]*DONE_VERIFIED/u);
});

test('current Narrow v36 summaries distinguish accepted target inventory from partial source phonology', () => {
  const methodology = read('docs/methodology.md').split('\n---')[0];
  assert.match(methodology, /target_compatible`?\s*[:=]\s*`?true/u);
  assert.match(methodology, /partial-research-only/u);
  assert.doesNotMatch(methodology, /target_compatible`?\s*[:=]\s*`?false/u);

  const report = read('docs/NARROW-V36-IPA-UKRAINIAN-CORRESPONDENCE-2026-12-09.md').split('\n## 1\.')[0];
  assert.match(report, /DEC-2026-014/u);
  assert.match(report, /target_compatible=true/u);
  assert.doesNotMatch(report, /not an approved production IPA profile/u);
});

test('the documentation index describes the active Strict/Soft contract and current audit continuation', () => {
  const index = read('docs/README.md');
  const currentContract = index.split('## Current benchmark execution contract')[1]?.split('\n## ')[0] ?? '';
  assert.ok(currentContract.length > 0, 'current benchmark contract section is present');
  assert.doesNotMatch(currentContract, /Super-soft 100% candidate-availability requirement/u);
  assert.match(currentContract, /Strict\/Soft/u);
  assert.match(index.slice(0, 5000), /2026-12-14/u);
  assert.match(index.slice(0, 5000), /comprehensive repository audit/u);
  assert.match(index.slice(0, 5000), /DEC-2026-014/u);
});

test('current repository administration status distinguishes an unprotected main branch from an API permission error', () => {
  const audit = read('docs/REPOSITORY-AUDIT-AND-STRUCTURE-2026-11-06.md').split('\n## Prior exact-head verification observed')[0];
  assert.match(audit, /protected: false/u);
  assert.match(audit, /rulesets: none/u);
  assert.doesNotMatch(audit, /PR #576 remains open/u);
});
