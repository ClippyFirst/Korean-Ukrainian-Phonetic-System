import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {collectMethodologyReferences} from '../scripts/copy-public-tables.mjs';

test('every direct docs/ and research/ link in the public methodology is discovered', async () => {
  const html = await readFile(resolve('system.html'), 'utf8');
  const references = collectMethodologyReferences(html);
  assert.deepEqual(references, [
    'docs/CLIPPYFIRST-NARROW-V36-KOREAN-UKRAINIAN-TABLE.md',
    'docs/CLIPPYFIRST-NATIVE-KOREAN-UKRAINIAN-TABLE.md',
    'docs/MASTER-EXECUTION-PLAN-AND-CHAT-HANDOFF.md',
    'docs/NARROW-V36-IPA-UKRAINIAN-CORRESPONDENCE-2026-12-09.md',
    'docs/NATIVE-NARROW-SOFT-MODE-CONTRACT-2026-12-08.md',
    'docs/WEB-SERVICE-USER-GUIDE.md',
    'docs/ukrainian-target-layer.md',
    'research/ACCEPTANCE-GATES.md',
    'research/SOURCE-REGISTER.csv',
  ]);
});

test('reference discovery ignores external URLs, anchors, and unrelated assets', () => {
  assert.deepEqual(
    collectMethodologyReferences('<a href="https://example.com">x</a><a href="#part">x</a><a href="./assets/app.js">x</a><a href="./docs/a%20b.md#section">x</a>'),
    ['docs/a b.md'],
  );
});
