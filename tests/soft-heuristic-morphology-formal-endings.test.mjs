import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it } from 'node:test';
import { createEngine } from '../src/app/engine.js';

const canonical = readFileSync(resolve('data/korean/canonical_correspondence.csv'), 'utf8');
const lexical = readFileSync(resolve('data/korean/lexical_pronunciations.csv'), 'utf8');
const engine = createEngine(canonical, lexical);
const STRICT = { morphologyMode: 'strict' };
const SOFT = { morphologyMode: 'soft' };

function softTrace(result) {
  return result.trace.filter(t => (t.rules || []).includes('soft-heuristic-morphology'));
}

describe('soft-heuristic morphology — integrated browser engine', () => {
  it('strict remains the default and matches explicit strict mode', () => {
    for (const text of ['굳이', '값어치', '삶이', '넋이', '읽고', '값 이']) {
      assert.deepEqual(engine.convert(text), engine.convert(text, STRICT), text);
    }
  });

  it('soft mode really fires on an unlisted same-eojeol formal candidate', () => {
    // 삶이 is kept out of the exact lexical CSV: this checks the
    // opt-in heuristic path rather than a lexical shortcut such as 굳이.
    const result = engine.convert('삶이', SOFT);
    const applied = softTrace(result);
    assert.ok(applied.length > 0, 'expected at least one soft trace for 삶이');
    assert.ok(applied.every(t => t.status === 'soft-morphology-heuristic'));
    assert.equal(result.status, 'soft-heuristic-coverage');
  });

  it('does not create a soft license across whitespace', () => {
    const result = engine.convert('삶 이', SOFT);
    assert.equal(softTrace(result).length, 0);
  });

  it('fails closed on an adversarial complex-coda + 어 sequence', () => {
    // 값어 is intentionally adversarial, not an asserted standard lexical item.
    // It guards against accidentally treating every adjacent vowel as §13 liaison.
    const result = engine.convert('값어', SOFT);
    assert.equal(softTrace(result).length, 0);
  });

  it('does not guess §15-sensitive substantive liaison from 값어치', () => {
    const result = engine.convert('값어치', SOFT);
    assert.equal(softTrace(result).length, 0);
  });

  it('never uses the soft layer for ㄺ-before-ㄱ exception handling', () => {
    const result = engine.convert('읽고', SOFT);
    assert.equal(softTrace(result).length, 0);
  });

  it('types unresolved ㄺ-before-ㄱ as low-confidence orthographic fallback without accepted Ukrainian output', () => {
    const strict = engine.convert('긁고', STRICT);
    const soft = engine.convert('긁고', SOFT);
    const fallback = soft.trace.filter(t => t.status === 'soft-orthographic-fallback');

    assert.equal(strict.status, 'unresolved');
    assert.equal(soft.status, 'soft-orthographic-fallback');
    assert.equal(soft.ipa, 'kɯk̚.ko', 'unresolved R008 must not trigger following-onset fortition');
    assert.ok(soft.ipa, 'Soft should expose the orthographic-phonemic IPA candidate');
    assert.ok(fallback.length > 0, 'expected an explicitly typed fallback trace');
    assert.ok(fallback.every(t => t.phoneticResultType === 'orthographic-phonemic-fallback'));
    assert.ok(fallback.every(t => t.confidence === 'low'));
    assert.ok(fallback.some(t => (t.unresolvedMorphologyFlags || []).includes('__rieulGiyeokUnlicensed')));
    assert.equal(soft.ukrainian, '', 'fallback IPA must not be promoted to accepted Ukrainian orthography');
  });

  it('keeps exact-lexical readings authoritative in both modes', () => {
    const strict = engine.convert('넋이', STRICT);
    const soft = engine.convert('넋이', SOFT);
    assert.equal(strict.ipa, soft.ipa);
    assert.equal(strict.ukrainian||strict.candidate_ukrainian, soft.ukrainian||soft.candidate_ukrainian);
    assert.equal(softTrace(soft).length, 0);

    const strictRieul = engine.convert('읽고', STRICT);
    const softRieul = engine.convert('읽고', SOFT);
    assert.equal(strictRieul.ipa, softRieul.ipa);
    assert.ok(softRieul.ipa.includes('k͈o'), 'exact R016 license must retain its fortis onset');
    assert.notEqual(softRieul.status, 'soft-orthographic-fallback');
  });
});
