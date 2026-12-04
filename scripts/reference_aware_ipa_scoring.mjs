/**
 * Reference-profile-aware IPA comparison.
 *
 * Primary accepted-alternative Exact/CER for the primary engine output.
 * Strict Exact/CER remains available as a separate audit metric. Only explicitly
 * documented, context-conditioned correspondences enter the accepted reference class.
 */
const VOWELS = new Set([..."iɪeɛæaɐəɜɘʌɤɯɨuʊoɔøœyʏ"]);
const SONORANTS = new Set([..."m n ɱ ɲ ŋ ɴ l ɾ r ɹ ɻ ʎ ɭ j w ɥ ɰ".split(" ")]);
const VOICED_NEIGHBOURS = new Set([...VOWELS, ...SONORANTS]);
const VOWEL_QUALITY_MARKS = new Set(["\u0320", "\u031e", "\u031d", "\u0339"]);
const IPA_MODIFIER_LETTERS = new Set(["ʰ", "ʷ", "ʲ", "ˠ", "ˤ", "ⁿ", "ˡ", "ᶣ", "ː", "ˑ", "ʼ"]);

function tokenize(value) {
  const chars = [...String(value ?? "").normalize("NFD")
    .replaceAll("g", "ɡ")
    .replaceAll("͡", "").replaceAll("͜", "")
    .replace(/[.\s]/gu, "")];
  const tokens = [];
  for (let i = 0; i < chars.length; i += 1) {
    const char = chars[i];
    if (/\p{M}/u.test(char)) {
      if (tokens.length) tokens[tokens.length - 1] += char;
      continue;
    }
    let token = char;
    if ((char === "d" || char === "t") && (chars[i + 1] === "ʑ" || chars[i + 1] === "ɕ")) {
      token += chars[i + 1];
      i += 1;
    }
    while (i + 1 < chars.length && (/\p{M}/u.test(chars[i + 1]) || IPA_MODIFIER_LETTERS.has(chars[i + 1]))) {
      token += chars[i + 1];
      i += 1;
    }
    tokens.push(token);
  }
  return tokens;
}

function baseOf(token) {
  return [...token].find(char => !/\p{M}/u.test(char)) ?? token;
}

function isVowel(token) {
  return VOWELS.has(baseOf(token));
}

function isVoicedNeighbour(token) {
  const base = baseOf(token);
  return VOICED_NEIGHBOURS.has(base);
}

function isCoda(tokens, index) {
  if (index === tokens.length - 1) return true;
  const nextBase = baseOf(tokens[index + 1]);
  // A Korean onset glide can follow the initial consonant of the same onset;
  // it must not make that consonant look like a preceding coda.
  if (["j", "w", "ɥ"].includes(nextBase)) return false;
  return !isVowel(tokens[index + 1]);
}

/**
 * Profile IDs:
 * - seoul-phonemic-v1: broad phonemic reference; accepts contextual Korean
 *   lenis voicing and phonemic /ɯ/~[ɨ] transcription crosswalk.
 * - kspan-worldbet-v1: surface-phonetic WorldBet conversion; does not collapse
 *   voiced/voiceless or place/manner contrasts.
 */
export function normalizeReferenceAwareIpa(value, profileId) {
  if (!["seoul-phonemic-v1", "kspan-modern-worldbet-v1", "kspan-conservative-worldbet-v1"].includes(profileId)) {
    throw new TypeError("unsupported reference-aware IPA profile: " + profileId);
  }
  const tokens = tokenize(value);
  const families = new Set();
  const normalized = [];
  const phonemic = profileId === "seoul-phonemic-v1";

  for (let i = 0; i < tokens.length; i += 1) {
    let token = tokens[i];
    const base = baseOf(token);
    const marks = [...token].filter(char => /\p{M}/u.test(char));

    if (base === "ɛ" && marks.includes("\u031d")) {
      token = "e";
      families.add("raised_vowel_quality");
    } else if (isVowel(token) && marks.some(mark => VOWEL_QUALITY_MARKS.has(mark))) {
      token = base;
      families.add("narrow_vowel_quality_diacritic");
    }

    if (["p", "t", "k"].includes(base) && token.includes("\u031a") && isCoda(tokens, i)) {
      token = base;
      families.add("unreleased_coda_stop");
    }

    // Seoul SLR113 is phonemic: obstruents neutralize in coda position to
    // [p̚], [t̚] or [k̚]. K-SPAN is surface-phonetic and keeps these contrasts.
    if (phonemic && isCoda(tokens, i)) {
      const coronalCoda = ["s", "ɕ", "h"].includes(base)
        || token.startsWith("tɕ") || token.startsWith("dʑ");
      // Fortis codas are excluded: their underlying occurrence in this position
      // is rare/debated, so a blanket collapse would be over-permissive.
      if (!token.includes("͈") && (["p", "t", "k"].includes(base) || coronalCoda)) {
        const neutral = coronalCoda ? "t" : base;
        if (token !== neutral) families.add("seoul_coda_obstruent_neutralization");
        token = neutral;
      }
    }

    // Seoul lax /s/ has an alveolo-palatal [ɕ] allophone before /i, j/.
    // Exclude tense /s͈/: its palatalization is less consistent in the sources.
    if (phonemic && token === "ɕ" && (tokens[i + 1] === "i" || tokens[i + 1] === "j")) {
      token = "s";
      families.add("lax_sibilant_palatalization");
    }

    const previous = tokens[i - 1];
    const next = tokens[i + 1];
    const betweenVoiced = previous && next && isVoicedNeighbour(previous) && isVoicedNeighbour(next);

    if (base === "ɾ" && previous && next && isVowel(previous) && isVowel(next)) {
      token = "l";
      families.add("intervocalic_liquid_allophony");
    } else if (phonemic && betweenVoiced && token.startsWith("dʑ")) {
      token = "tɕ";
      families.add("intervocalic_lenis_affricate_voicing");
    } else if (phonemic && betweenVoiced && base === "ɡ") {
      token = "k";
      families.add("intervocalic_lenis_stop_voicing");
    } else if (phonemic && betweenVoiced && base === "d") {
      token = "t";
      families.add("intervocalic_lenis_stop_voicing");
    } else if (phonemic && betweenVoiced && base === "b") {
      token = "p";
      families.add("intervocalic_lenis_stop_voicing");
    }

    if (phonemic && base === "ɨ") {
      token = "ɯ";
      families.add("phonemic_vowel_symbol_crosswalk");
    }

    normalized.push(token);
  }

  return {
    normalized: normalized.join("").normalize("NFC"),
    accepted_families: [...families].sort()
  };
}

export function scoreReferenceAwarePair(prediction, goldRaw, profileId, editDistance) {
  if (typeof editDistance !== "function") throw new TypeError("editDistance function is required");
  const predicted = normalizeReferenceAwareIpa(prediction, profileId);
  const references = String(goldRaw ?? "").split(",").map(value => normalizeReferenceAwareIpa(value, profileId))
    .filter(value => value.normalized);
  if (!references.length) throw new TypeError("no usable IPA reference");
  const closest = references.map(reference => ({
    distance: editDistance(predicted.normalized, reference.normalized),
    gold: reference.normalized,
    accepted_families: reference.accepted_families
  })).sort((a, b) => a.distance - b.distance)[0];
  return {
    exact: closest.distance === 0,
    distance: closest.distance,
    reference_length: [...closest.gold].length,
    // An accepted correspondence may be expressed on either side of the pair.
    // Attribute it symmetrically so the family report is not prediction-direction biased.
    accepted_families: [...new Set([
      ...predicted.accepted_families,
      ...closest.accepted_families
    ])].sort()
  };
}

export function aggregateReferenceAware(records, profileId, editDistance) {
  const scored = records.filter(record => typeof record.predicted === "string" && typeof record.gold === "string");
  let exact = 0;
  let distance = 0;
  let referenceLength = 0;
  let accepted = 0;
  const families = {};
  for (const record of scored) {
    const result = scoreReferenceAwarePair(record.predicted, record.gold, profileId, editDistance);
    if (result.exact) exact += 1;
    const newlyAccepted = result.exact && record.exact !== true;
    if (newlyAccepted) {
      accepted += 1;
      for (const family of result.accepted_families) {
        families[family] = (families[family] ?? 0) + 1;
      }
    }
    distance += result.distance;
    referenceLength += result.reference_length;
  }
  return {
    profile_id: profileId,
    scored_tokens: scored.length,
    exact_matches: exact,
    exact_match_rate: scored.length ? exact / scored.length : null,
    coverage_adjusted_exact_match_rate: records.length ? exact / records.length : null,
    character_error_rate: referenceLength ? distance / referenceLength : null,
    additional_matches_vs_strict: accepted,
    accepted_alternative_families: Object.fromEntries(Object.entries(families).sort(([a], [b]) => a.localeCompare(b))),
    exact_matches_from_accepted_alternatives: accepted,
    interpretation: "primary-output accepted-alternative Exact/CER; strict Exact/CER is retained separately as an audit metric, not as the acceptance criterion"
  };
}
