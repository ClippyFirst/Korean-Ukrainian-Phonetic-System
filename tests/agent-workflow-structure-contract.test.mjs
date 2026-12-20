import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

const rootGuide = read('AGENTS.md');
const workflowGuide = read('docs/AGENT-WORKFLOWS.md');
const docsIndex = read('docs/README.md');
const structureGuide = read('docs/REPOSITORY-STRUCTURE.md');
const researchIndex = read('research/README.md');

const skills = [
  '.agents/skills/engineering-change/SKILL.md',
  '.agents/skills/repository-audit/SKILL.md',
  '.agents/skills/change-review/SKILL.md',
];

test('root agent guide routes all general and domain-specific work to maintained skills', () => {
  for (const path of skills) {
    assert.ok(existsSync(new URL('../' + path, import.meta.url)), 'missing skill: ' + path);
    assert.ok(rootGuide.includes(path), 'root AGENTS.md does not route to ' + path);
  }
  for (const path of [
    '.agents/skills/phonetic-engineering/SKILL.md',
    '.agents/skills/nikl-evidence-audit/SKILL.md',
    '.agents/skills/nikl-rule-coverage/SKILL.md',
    '.agents/skills/nikl-norm-crawler/SKILL.md',
  ]) assert.ok(rootGuide.includes(path), 'missing specialized skill route: ' + path);
});

test('agent workflow guide preserves canonical records and project transformation boundaries', () => {
  for (const phrase of [
    'DONE_VERIFIED',
    'PARTIAL',
    'TODO',
    'BLOCKED',
    'DEFERRED',
    'Korean source orthography',
    'IPA',
    'Ukrainian target adaptation',
    'one canonical register',
    'No wholesale copy of upstream skills',
    'No Ponytail benchmark savings',
  ]) assert.ok(workflowGuide.includes(phrase), 'missing workflow safeguard: ' + phrase);
});

test('documentation navigation exposes the workflow guide and root agent instructions', () => {
  assert.match(docsIndex, /AGENT-WORKFLOWS\.md/u);
  assert.match(docsIndex, /\.\.\/AGENTS\.md/u);
  assert.match(read('README.md'), /AGENT-WORKFLOWS\.md/u);
  assert.match(read('README.md'), /AGENTS\.md/u);
});

test('new agent documentation uses valid local Markdown links', () => {
  const pages = [
    ['AGENTS.md', rootGuide],
    ['docs/AGENT-WORKFLOWS.md', workflowGuide],
    ['docs/README.md', docsIndex],
    ['docs/REPOSITORY-STRUCTURE.md', structureGuide],
    ['research/README.md', researchIndex],
  ];
  for (const [source, content] of pages) {
    for (const [, href] of content.matchAll(/\[[^\]]+\]\(([^)]+)\)/gu)) {
      if (/^(?:https?:|mailto:|#)/u.test(href)) continue;
      const local = decodeURIComponent(href.split('#', 1)[0]);
      if (!local) continue;
      const sourceDir = source.includes('/') ? source.slice(0, source.lastIndexOf('/') + 1) : '';
      assert.ok(
        existsSync(new URL('../' + sourceDir + local, import.meta.url)),
        source + ' has a broken local link: ' + href,
      );
    }
  }
});

test('Karpathy principles are attributed and operationalized without copying upstream skill text', () => {
  for (const phrase of [
    '2c606141936f1eeef17fa3043a72095b4765b9c2',
    'explicit assumptions',
    'smallest complete change',
    'no upstream skill text is copied',
  ]) assert.ok(workflowGuide.includes(phrase), 'missing Karpathy adoption boundary: ' + phrase);
  const engineering = read('.agents/skills/engineering-change/SKILL.md');
  for (const phrase of [
    'smallest **complete** change',
    'do not stop after reconnaissance',
    're-run every affected acceptance check on the final commit',
  ]) assert.ok(engineering.includes(phrase), 'missing engineering discipline: ' + phrase);
});

test('Unlazy is adopted as a gate/evidence discipline without importing its execution machinery', () => {
  for (const phrase of [
    '16671491f6679ad9378f52604d3bc2415b4120c7',
    'definition-bound evidence',
    'stale/cancelled/skipped evidence as non-passing',
    'Do not import',
    'not sandboxing',
    'No unlazy code, skill text, hook or dependency is copied',
  ]) assert.ok(workflowGuide.includes(phrase), 'missing Unlazy boundary: ' + phrase);
});

test('workflow guide points to the canonical research and execution records', () => {
  for (const path of [
    '../research/MASTER-DIRECTIVE.md',
    '../research/ACCEPTANCE-GATES.md',
    '../research/DECISION-LOG.md',
    'MASTER-EXECUTION-PLAN-AND-CHAT-HANDOFF.md',
  ]) assert.ok(workflowGuide.includes(path), 'missing canonical pointer: ' + path);
});


test('current documentation navigation exposes the four-source audit and 236-case decision record', () => {
  const rootReadme = read('README.md');
  const audit = read('docs/ENGINEERING-WORKFLOW-REFERENCE-AUDIT-2026-11-06.md');
  const repositoryAudit = read('docs/REPOSITORY-AUDIT-AND-STRUCTURE-2026-11-06.md');
  const integration = read('docs/KOZAK-KIM-236-ENGINE-INTEGRATION-2026-11-06.md');
  for (const phrase of [
    'ENGINEERING-WORKFLOW-REFERENCE-AUDIT-2026-11-06.md',
    'KOZAK-KIM-236-ENGINE-INTEGRATION-2026-11-06.md',
    'REPOSITORY-AUDIT-AND-STRUCTURE-2026-11-06.md',
  ]) {
    assert.ok(rootReadme.includes(phrase), 'README missing current document: ' + phrase);
    assert.ok(docsIndex.includes(phrase), 'docs index missing current document: ' + phrase);
  }
  assert.ok(audit.includes('16671491f6679ad9378f52604d3bc2415b4120c7'));
  assert.ok(audit.includes('22f0b463e7a5e579904dd6211a520321035526f7'));
  assert.ok(audit.includes('4ae2317ddb22b046e26455e4f9c9b3aaaf62212d'));
  assert.ok(audit.includes('96608e078b2d5ea607c5c3b8b5a54d1c1fba6846'));
  assert.ok(repositoryAudit.includes('236 occurrence rows'));
  assert.ok(integration.includes('15 occurrences integrated or already implemented'));
});

test('current repository documentation records exact benchmark, rights and research boundaries', () => {
  const rootReadme = read('README.md');
  const repositoryAudit = read('docs/REPOSITORY-AUDIT-AND-STRUCTURE-2026-11-06.md');
  const acceptance = read('research/ACCEPTANCE-GATES.md');
  for (const phrase of [
    'software-verified research prototype',
    'not yet release-ready as an authoritative transcription standard',
    '42226435101',
    '42226435403',
  ]) assert.ok(rootReadme.includes(phrase), 'README missing current status evidence: ' + phrase);
  assert.ok(repositoryAudit.includes('bb972871a207b1f703503ade980a36cf3b976085'), 'repository audit missing the merge commit');
  for (const phrase of [
    '15 exact standard-form runtime dispositions',
    '181 profile-convention cases',
    '12 abstentions + 28 unadjudicated',
    'Narrow v36 target adapter',
  ]) assert.ok(repositoryAudit.toLowerCase().includes(phrase.toLowerCase()), 'repository audit missing current disposition: ' + phrase);
  assert.ok(acceptance.includes('42226435101'), 'acceptance gates missing the mandatory multi-engine result');
  assert.ok(acceptance.includes('SKIPPED'), 'acceptance gates must distinguish skipped optional jobs');
});


test('owner-selected mainline policy and third-party rights documents remain discoverable', () => {
  for (const phrase of [
    'owner designates `main`',
    'do not create task-specific branches',
    'Preserve historical branches',
  ]) assert.ok(rootGuide.includes(phrase), 'root guide missing owner-selected mainline policy: ' + phrase);
  assert.ok(workflowGuide.includes('owner has designated `main`'));
  assert.ok(docsIndex.includes('KOZAK-236-SOURCE-RIGHTS-AUDIT-2026-11-06.md'));
  assert.ok(docsIndex.includes('../licenses/README.md'));
  assert.ok(structureGuide.includes('`licenses/`'));
  assert.ok(read('README.md').includes('licenses/README.md'));
  assert.ok(existsSync(new URL('../licenses/Apache-2.0.txt', import.meta.url)));
  assert.ok(existsSync(new URL('../licenses/UGTPHON-KO-SOURCE-NOTICE.md', import.meta.url)));
  assert.ok(existsSync(new URL('../docs/KOZAK-236-INDEPENDENT-REVIEW.md', import.meta.url)));
});


test('historical 2026-11-10 integration checkpoint remains reflected across canonical documentation', () => {
  const rootReadme = read('README.md');
  const docsIndex = read('docs/README.md');
  const structureGuide = read('docs/REPOSITORY-STRUCTURE.md');
  const audit = read('docs/REPOSITORY-AUDIT-AND-STRUCTURE-2026-11-06.md');
  const handoff = read('docs/MASTER-EXECUTION-PLAN-AND-CHAT-HANDOFF.md');

  for (const [label, content] of [
    ['README', rootReadme],
    ['docs index', docsIndex],
    ['structure guide', structureGuide],
    ['audit', audit],
    ['handoff', handoff],
  ]) {
    assert.ok(content.includes('PR #465'), label + ' missing active integration PR');
    assert.ok(content.includes('22,843'), label + ' missing explicit K-SPAN warning count');
  }
  assert.ok(structureGuide.includes('Historical repository state — 2026-12-10 (superseded)'));
  assert.ok(structureGuide.includes('Historical repository state — 2026-11-10 (superseded)'));
  assert.ok(structureGuide.includes('Historical integration checkpoint — superseded by the verified 2026-11-10 integration above'));
  assert.ok(audit.includes('five-dataset benchmark'));
  assert.ok(handoff.includes('Execution continuation — 2026-11-10'));
});

test('historical documentation merge evidence remains in the canonical audit and handoff', () => {
  const audit = read('docs/REPOSITORY-AUDIT-AND-STRUCTURE-2026-11-06.md');
  const handoff = read('docs/MASTER-EXECUTION-PLAN-AND-CHAT-HANDOFF.md');
  for (const [label, content] of [['audit', audit], ['handoff', handoff]]) {
    assert.ok(content.includes('d2699911dbc70ef9978e5af06643b1281725a71a'), label + ' missing PR #464 merge SHA');
    assert.ok(content.includes('42678483929'), label + ' missing PR #464 exact-head test evidence');
  }
  assert.ok(audit.includes('Documentation navigation and status reconciliation | DONE_VERIFIED'));
  assert.ok(handoff.includes('Documentation/navigation update | DONE_VERIFIED'));
});

test('post-merge mainline verification is recorded separately from PR-head verification', () => {
  const audit = read('docs/REPOSITORY-AUDIT-AND-STRUCTURE-2026-11-06.md');
  const handoff = read('docs/MASTER-EXECUTION-PLAN-AND-CHAT-HANDOFF.md');
  for (const [label, content] of [['audit', audit], ['handoff', handoff]]) {
    assert.ok(content.includes('5c12f92c36ecae455dc4281dd7a8c0217f5dc4dc'), label + ' missing post-merge main SHA');
    assert.ok(content.includes('42679091977'), label + ' missing Pages live-smoke result');
    assert.ok(content.includes('42679091769'), label + ' missing main test matrix result');
  }
});


test('latest 2026-11-10 integration checkpoint records exact PR head and non-final matrix status', () => {
  const rootReadme = read('README.md');
  const docsIndex = read('docs/README.md');
  const structureGuide = read('docs/REPOSITORY-STRUCTURE.md');
  const audit = read('docs/REPOSITORY-AUDIT-AND-STRUCTURE-2026-11-06.md');
  const handoff = read('docs/MASTER-EXECUTION-PLAN-AND-CHAT-HANDOFF.md');
  for (const [label, content] of [
    ['README', rootReadme], ['docs index', docsIndex], ['structure guide', structureGuide],
    ['audit', audit], ['handoff', handoff],
  ]) {
    assert.ok(content.includes('de841219a3ecc50db874ebde90d250edce7cdf9f'), label + ' missing latest PR head');
    assert.ok(content.includes('42776987807'), label + ' missing active matrix evidence');
    assert.ok(content.includes('42777829497'), label + ' missing latest queued matrix evidence');
  }
  assert.ok(audit.includes('22,843 discrepancies (Modern 13,078; Conservative 9,765)'));
  assert.ok(handoff.includes('cancel-in-progress: false'));
});


const currentSummary = (path) => {
  const source = read(path);
  const separator = source.indexOf('\n---\n');
  return separator < 0 ? source : source.slice(0, separator);
};

test('current repository status summaries use the enabled Narrow adapter and current dependency gates', () => {
  const currentDocs = [
    ['repository structure', currentSummary('docs/REPOSITORY-STRUCTURE.md')],
    ['repository audit', currentSummary('docs/REPOSITORY-AUDIT-AND-STRUCTURE-2026-11-06.md')],
    ['acceptance gates', currentSummary('research/ACCEPTANCE-GATES.md')],
    ['roadmap', currentSummary('research/ROADMAP.md')],
  ];
  for (const [label, summary] of currentDocs) {
    assert.match(summary, /target_compatible=true/u, label + ' must describe the enabled Narrow v36 target adapter');
    assert.doesNotMatch(summary, /target_compatible=false/u, label + ' retains a superseded target gate');
    assert.doesNotMatch(summary, /production(?:-profile)? allowlist is empty/u, label + ' retains a superseded allowlist state');
    assert.doesNotMatch(summary, /independent (?:Korean )?IPA (?:gold|review|validation) (?:is )?(?:required|a prerequisite)|independent Ukrainian target (?:gold|review|adjudication) (?:is )?(?:required|a prerequisite)/iu, label + ' must not make external review a project acceptance blocker');
  }
  const acceptance = currentDocs.find(([label]) => label === 'acceptance gates')[1];
  assert.match(acceptance, /111 rows/u);
  assert.match(acceptance, /83 `model-selected`/u);
  assert.match(acceptance, /28 `provisional`/u);
  assert.match(acceptance, /36,811/u);
  const audit = currentDocs.find(([label]) => label === 'repository audit')[1];
  assert.match(audit, /package-lock[.]json.*DONE_VERIFIED/u);
  assert.match(audit, /requirements-ci.*DONE_VERIFIED/u);
  assert.match(read('research/DECISION-LOG.md'), /DEC-2026-014/u);
});
