import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { resolve } from 'node:path';
import {
  IPA_TARGET_MAPPINGS,
  NARROW_V36_IPA_TARGET_MAPPINGS
} from '../src/app/ipa_target_data.js';
import { ipaTargetForSource } from '../src/app/engine_ipa.js';

const PROFILE = 'clippyfirst-korean-narrow-contextual-allophones-v36';
const CONSONANTS = [
  'k','t','p','ɡ','d','b','k͈','t͈','p͈','kʰ','tʰ','pʰ',
  't͡ɕ','t͡ɕ͈','t͡ɕʰ','d͡ʑ','sʰ','ɕʰ','s͈',
  'm','n','ŋ','ɲ','ɾ','l','ʎ','k̚','t̚','p̚',
  'h','ç','x','ɸʷ','ʝ','ɣ','β','ɦ'
];
const VOWELS = ['a̠','ʌ̹','o̞','e̞','ɛ̝','ø̞','i','u','ɯ'];
const GLIDES = ['ja̠','jɛ̝','jʌ̹','je̞','jo','ju','wa̠','wɛ̝','wʌ̹','we̞','ɰi'];
const MODIFIERS = ['ʰ','ʱ','ʲ','ʷ','ː','ˑ','͈','͉','̚','̃','̥','̬','̩','̯','̝','̞','̹','̜','̟','̠'];
const BASES = [...CONSONANTS, ...VOWELS, ...GLIDES];

function buildCases() {
  const cases = new Set();
  for (const row of NARROW_V36_IPA_TARGET_MAPPINGS) cases.add(row.source_ipa);
  for (const c of CONSONANTS) for (const v of VOWELS) {
    cases.add(c + v);
    for (const tail of CONSONANTS) cases.add(c + v + tail);
  }
  for (const base of BASES) {
    for (const mark of MODIFIERS) cases.add(base + mark);
    for (const first of MODIFIERS) for (const second of MODIFIERS) {
      cases.add(base + first + second);
    }
  }
  const tieBases = ['p','b','t','d','k','ɡ','s','z','ɕ','ʑ','ʃ','ʒ','x','ç'];
  for (const left of tieBases) for (const right of tieBases) {
    cases.add(left + '͡' + right);
    cases.add(left + '͜' + right);
  }
  for (const value of ['aː','a̠ː','ʌ̹ː','ø̞ː','ɰiː','kʰjʌː','haːn','kː','t͡ɕː','kʰː','aːː','ːa','a.ː','hanː']) {
    cases.add(value);
  }
  return [...cases];
}

function compactBrowserResult(ipa, ipaProfile) {
  const options = {
    ...(ipaProfile ? { ipaProfile } : {}),
    allowProvisional: true
  };
  const result = ipaTargetForSource('', ipa, options);
  const strict = result.status === 'provisional'
    ? ipaTargetForSource('', ipa, { ...options, allowProvisional: false })
    : null;
  return {
    status: result.status,
    text: result.text ?? null,
    reason: result.reason ?? null,
    trace: (result.mappingTrace ?? []).map(item => ({
      ipa: item.ipa,
      target: item.ukrainian,
      status: item.status,
      id: item.mapping_id,
      scope: item.scope,
      source_ref: item.source_ref,
      notes: item.notes,
      mapping_source: item.mapping_source
    })),
    strict: strict ? {
      text: strict.text ?? null,
      candidateText: strict.candidateText ?? null,
      status: strict.status,
      reason: strict.reason ?? null
    } : null
  };
}

test('Native and Narrow v36 Python/Browser renderers have exhaustive parity over the declared finite test space', () => {
  const cases = buildCases();
  const profiles = [null, PROFILE];
  const python = spawnSync(process.env.PYTHON || 'python', ['-c', String.raw`
import json, sys
from korean_ukrainian.ipa_target_renderer import render_ipa_sequence_to_ukrainian
profiles = [None, "clippyfirst-korean-narrow-contextual-allophones-v36"]
items = json.load(sys.stdin)
out = []
for profile in profiles:
    profile_rows = []
    for ipa in items:
        result = render_ipa_sequence_to_ukrainian(
            ipa, ipa_profile=profile, allow_provisional=True
        )
        strict = None
        if result.get("status") == "provisional":
            withheld = render_ipa_sequence_to_ukrainian(
                ipa, ipa_profile=profile, allow_provisional=False
            )
            strict = {
                "text": withheld.get("ukrainian_orthography"),
                "candidateText": withheld.get("candidate_orthography"),
                "status": withheld.get("status"),
                "reason": withheld.get("reason"),
            }
        profile_rows.append({
            "status": result.get("status"),
            "text": result.get("ukrainian_orthography"),
            "reason": result.get("reason"),
            "trace": [{
                "ipa": item.get("source_ipa"),
                "target": item.get("target_grapheme"),
                "status": item.get("mapping_status"),
                "id": item.get("mapping_id"),
                "scope": item.get("scope"),
                "source_ref": item.get("source_ref"),
                "notes": item.get("notes"),
                "mapping_source": item.get("mapping_source"),
            } for item in result.get("segments", [])],
            "strict": strict,
        })
    out.append(profile_rows)
json.dump(out, sys.stdout, ensure_ascii=False)
`], {
    cwd: process.cwd(),
    input: JSON.stringify(cases),
    encoding: 'utf8',
    maxBuffer: 128 * 1024 * 1024,
    env: { ...process.env, PYTHONPATH: [resolve('src'), process.env.PYTHONPATH].filter(Boolean).join(':') }
  });
  assert.equal(python.status, 0, python.stderr || python.error?.message || 'Python parity subprocess failed');
  const pythonProfiles = JSON.parse(python.stdout);
  assert.equal(pythonProfiles.length, profiles.length);
  for (let profileIndex = 0; profileIndex < profiles.length; profileIndex++) {
    assert.equal(pythonProfiles[profileIndex].length, cases.length);
    for (let index = 0; index < cases.length; index++) {
      const ipa = cases[index];
      assert.deepEqual(
        compactBrowserResult(ipa, profiles[profileIndex]),
        pythonProfiles[profileIndex][index],
        `Python/Browser parity mismatch for profile ${profiles[profileIndex] || 'Native'} and IPA ${JSON.stringify(ipa)}`
      );
    }
  }
  assert.equal(cases.length, 36811, 'the exhaustive parity input set must remain complete and deduplicated');
});

test('every canonical and Narrow target mapping row has identical runtime metadata', () => {
  const rows = [
    ...IPA_TARGET_MAPPINGS,
    ...NARROW_V36_IPA_TARGET_MAPPINGS
  ];
  const unique = new Map(rows.map(row => [row.source_ipa, row]));
  const cases = [...unique.keys()];
  const python = spawnSync(process.env.PYTHON || 'python', ['-c', String.raw`
import json, sys
from korean_ukrainian.ipa_target_renderer import render_ipa_sequence_to_ukrainian
profile = "clippyfirst-korean-narrow-contextual-allophones-v36"
out = []
for ipa in json.load(sys.stdin):
    result = render_ipa_sequence_to_ukrainian(ipa, ipa_profile=profile, allow_provisional=True)
    out.append([result.get("status"), result.get("ukrainian_orthography"),
                [[x.get("source_ipa"), x.get("target_grapheme"), x.get("mapping_status"), x.get("mapping_id")]
                 for x in result.get("segments", [])]])
json.dump(out, sys.stdout, ensure_ascii=False)
`], {
    cwd: process.cwd(),
    input: JSON.stringify(cases),
    encoding: 'utf8',
    maxBuffer: 32 * 1024 * 1024,
    env: { ...process.env, PYTHONPATH: [resolve('src'), process.env.PYTHONPATH].filter(Boolean).join(':') }
  });
  assert.equal(python.status, 0, python.stderr || 'Python mapping-row parity subprocess failed');
  const pythonRows = JSON.parse(python.stdout);
  for (let i = 0; i < cases.length; i++) {
    const browser = compactBrowserResult(cases[i], PROFILE);
    const expected = [browser.status, browser.text, browser.trace.map(x => [x.ipa, x.target, x.status, x.id])];
    assert.deepEqual(expected, pythonRows[i], cases[i]);
  }
});
