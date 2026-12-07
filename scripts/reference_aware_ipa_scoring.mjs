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
// Mirrors the four-mark legacy remove_ignorable_diacritics prediction option.
const PREDICTION_IGNORABLE_DIACRITICS = new Set(["\u0320", "\u031e", "\u031d", "\u0339"]);
const IPA_MODIFIER_LETTERS = new Set(["ʰ", "ʷ", "ʲ", "ˠ", "ˤ", "ⁿ", "ˡ", "ᶣ", "ː", "ˑ", "ʼ"]);

function tokenize(value, { removeDots = true, removeTieBar = false } = {}) {
  let serialized = String(value ?? "").normalize("NFD")
    .replaceAll("c\u0327", "ç")
    .replaceAll("g", "ɡ");
  if (removeTieBar) serialized = serialized.replaceAll("͡", "").replaceAll("͜", "");
  const chars = [...serialized.replace(removeDots ? /[.\s]/gu : /\s/gu, "")];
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

export function tokenizeReferenceAwareIpa(value, options) {
  return tokenize(value, options);
}

function syllableDotBoundaries(value, { removeTieBar = false } = {}) {
  const boundaries = [];
  let segmentCount = 0;
  for (const token of tokenize(value, { removeDots: false, removeTieBar })) {
    if (token === ".") boundaries.push(segmentCount);
    else segmentCount += 1;
  }
  return boundaries;
}

function baseOf(token) {
  return [...token].find(char => !/\p{M}/u.test(char)) ?? token;
}

function replaceBaseToken(token, replacement) {
  const points = [...String(token)];
  const index = points.findIndex(char => !/\p{M}/u.test(char));
  if (index >= 0) points[index] = replacement;
  return points.join('');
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

const HANGUL_ONSETS = [..."ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ"];
const HANGUL_VOWELS = ["ㅏ","ㅐ","ㅑ","ㅒ","ㅓ","ㅔ","ㅕ","ㅖ","ㅗ","ㅘ","ㅙ","ㅚ","ㅛ","ㅜ","ㅝ","ㅞ","ㅟ","ㅠ","ㅡ","ㅢ","ㅣ"];
const HANGUL_CODAS = ["","ㄱ","ㄲ","ㄳ","ㄴ","ㄵ","ㄶ","ㄷ","ㄹ","ㄺ","ㄻ","ㄼ","ㄽ","ㄾ","ㄿ","ㅀ","ㅁ","ㅂ","ㅄ","ㅅ","ㅆ","ㅇ","ㅈ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ"];
const FINAL_REPRESENTATIVE = new Map([
  ["ㄳ","ㄱ"],["ㄲ","ㄱ"],["ㄺ","ㄱ"],["ㅋ","ㄱ"],
  ["ㄷ","ㄷ"],["ㅅ","ㄷ"],["ㅆ","ㄷ"],["ㅈ","ㄷ"],["ㅊ","ㄷ"],["ㅌ","ㄷ"],["ㅎ","ㄷ"],
  ["ㅂ","ㅂ"],["ㅍ","ㅂ"],["ㄿ","ㅂ"],["ㅄ","ㅂ"]
]);
const PLAIN_ONSET_IPA = new Map([
  ["ㄱ",["k","k͈"]],["ㄷ",["t","t͈"]],["ㅂ",["p","p͈"]],
  ["ㅅ",["s","s͈"]],["ㅈ",["tɕ","tɕ͈"]]
]);
const SONORANT_CODAS = new Set(["ㄴ","ㄹ","ㅁ","ㅇ","ㄵ","ㄶ","ㄻ","ㄼ","ㄽ","ㄾ","ㅀ"]);
const FRONT_H_NUCLEI = new Set(["ㅣ","ㅑ","ㅒ","ㅕ","ㅖ","ㅛ","ㅠ"]);
const ROUNDED_H_NUCLEI = new Set(["ㅗ","ㅜ","ㅘ","ㅙ","ㅚ","ㅝ","ㅞ","ㅟ"]);
const HIGH_FRONT_NUCLEI = FRONT_H_NUCLEI;
const RETROFLEX_BACK_NUCLEI = new Set(["ㅏ","ㅓ","ㅗ","ㅜ","ㅡ"]);
const RETROFLEX_FOLLOWING_ONSETS = new Set(["ㅂ","ㅃ","ㅍ","ㅁ","ㄱ","ㄲ","ㅋ","ㅎ","ㄹ"]);
const LAX_SIBILANT_PALATAL_NUCLEI = new Set(["ㅣ","ㅑ","ㅕ","ㅛ","ㅠ","ㅒ","ㅖ"]);
const LAX_SIBILANT_ASPIRATION_NUCLEI = new Set(["ㅏ","ㅐ","ㅓ","ㅗ"]);
const H_LIKE_TOKENS = new Set(["h","ç","x","ɸ","ɸʷ","ɦ","ʝ","ɣ","β"]);

function parseHangulSyllables(value) {
  const syllables = [];
  let wordIndex = 0;
  for (const char of [...String(value ?? "")]) {
    if (/\s/u.test(char)) {
      wordIndex += 1;
      continue;
    }
    const code = char.codePointAt(0) - 0xac00;
    if (code < 0 || code >= 11172) continue;
    const onset = Math.floor(code / 588);
    const vowel = Math.floor((code % 588) / 28);
    const coda = code % 28;
    syllables.push({
      text: char,
      onset: HANGUL_ONSETS[onset],
      vowel: HANGUL_VOWELS[vowel],
      coda: HANGUL_CODAS[coda],
      wordIndex
    });
  }
  return syllables;
}

function hasCodaNBeforeAffricate(syllables) {
  const affricates = new Set(["ㅈ","ㅉ","ㅊ"]);
  return syllables.some((syllable, index) =>
    syllable.coda === "ㄴ" && syllables[index + 1]?.wordIndex === syllable.wordIndex
    && affricates.has(syllables[index + 1]?.onset));
}

function hasRetroflexCodaContext(syllables) {
  const allCodaLaterals = syllables.filter(syllable => syllable.coda === "ㄹ").length;
  const candidates = syllables.filter((syllable, index) =>
    syllable.coda === "ㄹ" && syllables[index + 1]?.wordIndex === syllable.wordIndex
    && RETROFLEX_BACK_NUCLEI.has(syllable.vowel)
    && RETROFLEX_FOLLOWING_ONSETS.has(syllables[index + 1]?.onset));
  return allCodaLaterals === 1 && candidates.length === 1;
}

function hasGeminateLateralHighFrontContext(syllables) {
  const allCodaLaterals = syllables.filter(syllable => syllable.coda === "ㄹ").length;
  const candidates = syllables.filter((syllable, index) =>
    syllable.coda === "ㄹ" && syllables[index + 1]?.wordIndex === syllable.wordIndex
    && syllables[index + 1]?.onset === "ㄹ"
    && HIGH_FRONT_NUCLEI.has(syllables[index + 1]?.vowel));
  return allCodaLaterals === 1 && candidates.length === 1;
}

function hasCodaLBeforeHContext(syllables) {
  const allCodaLaterals = syllables.filter(syllable => syllable.coda === "ㄹ").length;
  const candidates = syllables.filter((syllable, index) =>
    syllable.coda === "ㄹ" && syllables[index + 1]?.wordIndex === syllable.wordIndex
    && syllables[index + 1]?.onset === "ㅎ");
  return allCodaLaterals === 1 && candidates.length === 1;
}

function hasKspanIntervocalicLenisOnset(syllables, onset) {
  const voicedPredecessorCodas = new Set(["", "ㄴ", "ㄹ", "ㅁ", "ㅇ"]);
  return syllables.some((syllable, index) => {
    const previous = syllables[index - 1];
    return syllable.onset === onset && previous && voicedPredecessorCodas.has(previous.coda);
  });
}

function hasSingleLaxSibilantContext(syllables) {
  return syllables.filter(syllable => syllable.onset === "ㅅ").length === 1;
}

function hasLaxSibilantPalatalContext(syllables) {
  const candidates = syllables.filter(syllable =>
    syllable.onset === "ㅅ" && LAX_SIBILANT_PALATAL_NUCLEI.has(syllable.vowel));
  return candidates.length === 1 && hasSingleLaxSibilantContext(syllables);
}

function hasLaxSibilantAspirationContext(syllables) {
  const candidates = syllables.filter(syllable =>
    syllable.onset === "ㅅ" && LAX_SIBILANT_ASPIRATION_NUCLEI.has(syllable.vowel));
  return candidates.length === 1 && hasSingleLaxSibilantContext(syllables);
}

const NASAL_AFTER_CODA = new Map([
  ["ㄱ","ŋ"],["ㄲ","ŋ"],["ㅋ","ŋ"],
  ["ㄷ","n"],["ㅅ","n"],["ㅆ","n"],["ㅈ","n"],["ㅊ","n"],["ㅌ","n"],["ㅎ","n"],
  ["ㅂ","m"],["ㅍ","m"]
]);
const R006_LIQUID_CODA_NASALS = new Map([
  ["ㄱ","ŋ"],["ㄲ","ŋ"],["ㅋ","ŋ"],
  ["ㅂ","m"],["ㅍ","m"],["ㅁ","m"],["ㅇ","ŋ"]
]);

function findPostCodaFortitionContext(syllables) {
  const contexts = [];
  for (let index = 0; index < syllables.length - 1; index += 1) {
    const current = syllables[index];
    const next = syllables[index + 1];
    if (current.wordIndex !== next.wordIndex || !current.coda
        || !PLAIN_ONSET_IPA.has(next.onset)) continue;

    let representative = current.coda === "ㄼ" ? "ㄹ"
      : FINAL_REPRESENTATIVE.get(current.coda) ?? current.coda;
    // NIKL §23's exact ㄼ exceptions: 밟- has representative ㅂ, as do
    // 넓죽/넓둥/넓적. Other ㄼ forms remain outside generic fortition.
    if (current.coda === "ㄼ" && current.text === "밟") representative = "ㅂ";
    else if (current.coda === "ㄼ" && current.text === "넓"
        && ["죽","둥","적"].includes(next.text)) representative = "ㅂ";
    // The ㄺ-before-ㄱ sequence is a morphology-sensitive exception zone
    // handled by R016, not by generic R008.
    if (current.coda === "ㄺ" && next.onset === "ㄱ") continue;

    if (!["ㄱ","ㄷ","ㅂ"].includes(representative)) continue;
    const [plain, fortis] = PLAIN_ONSET_IPA.get(next.onset);
    contexts.push({
      codaIpa: representative === "ㄱ" ? "k" : representative === "ㄷ" ? "t" : "p",
      onsetPlain: plain,
      onsetFortis: fortis
    });
  }
  return contexts.length === 1 ? contexts[0] : null;
}

function applyPostCodaFortition(tokens, context, families) {
  if (!context) return;
  const matches = [];
  for (let index = 1; index < tokens.length - 2; index += 1) {
    if (baseOf(tokens[index]) !== context.codaIpa || !isCoda(tokens, index)
        || !isOnsetFollowedByVowel(tokens, index + 1)) continue;
    if ([context.onsetPlain, context.onsetFortis].includes(tokens[index + 1])) {
      matches.push(index + 1);
    }
  }
  if (matches.length !== 1) return;
  const index = matches[0];
  if (tokens[index] === context.onsetFortis) {
    tokens[index] = context.onsetPlain;
    families.add("seoul_post_coda_fortition");
  }
}

function findCodaObstruentNasalContext(syllables) {
  const contexts = [];
  for (let index = 0; index < syllables.length - 1; index += 1) {
    const current = syllables[index];
    const next = syllables[index + 1];
    if (current.wordIndex !== next.wordIndex || !NASAL_AFTER_CODA.has(current.coda)
        || !["ㄴ","ㅁ"].includes(next.onset)) continue;
    contexts.push({
      coda: current.coda,
      target: NASAL_AFTER_CODA.get(current.coda),
      followingNasal: next.onset === "ㅁ" ? "m" : "n"
    });
  }
  return contexts.length === 1 ? contexts[0] : null;
}

function findLiquidAssimilationContext(syllables) {
  const contexts = [];
  for (let index = 0; index < syllables.length - 1; index += 1) {
    const current = syllables[index];
    const next = syllables[index + 1];
    if (current.wordIndex !== next.wordIndex) continue;
    if (current.coda === "ㄴ" && next.onset === "ㄹ") {
      contexts.push({ kind: "n_l" });
    } else if (current.coda === "ㄹ" && next.onset === "ㄴ") {
      contexts.push({ kind: "l_n" });
    } else if (R006_LIQUID_CODA_NASALS.has(current.coda) && next.onset === "ㄹ") {
      contexts.push({ kind: "noncoronal_l", coda: current.coda,
        target: R006_LIQUID_CODA_NASALS.get(current.coda) });
    }
  }
  return contexts.length === 1 ? contexts[0] : null;
}

function isOnsetFollowedByVowel(tokens, index) {
  const following = tokens[index + 1] ?? "";
  return isVowel(following) || ["j","w","ɥ"].includes(baseOf(following));
}

function codaObstruentToNasal(token, target) {
  const clean = token.replaceAll("\u031a", "").replaceAll("ʰ", "").replaceAll("͈", "");
  const shape = clean.startsWith("tɕ") ? "tɕ"
    : clean.startsWith("dʑ") ? "dʑ" : clean;
  const allowed = target === "m" ? ["p"]
    : target === "ŋ" ? ["k"]
    : ["t","s","ɕ","h","tɕ","dʑ"];
  return allowed.includes(shape) ? target : null;
}

function r006CodaToNasal(token, target) {
  const clean = token.replaceAll("\u031a", "").replaceAll("ʰ", "").replaceAll("͈", "");
  const shape = clean.startsWith("tɕ") ? "tɕ"
    : clean.startsWith("dʑ") ? "dʑ" : clean;
  const allowed = target === "m" ? ["p","m"] : ["k","ŋ"];
  return allowed.includes(shape) ? target : null;
}

function applyCodaObstruentNasalization(tokens, context, families) {
  if (!context) return;
  const matches = [];
  for (let index = 1; index < tokens.length - 2; index += 1) {
    if (isCoda(tokens, index) && tokens[index + 1] === context.followingNasal
        && isOnsetFollowedByVowel(tokens, index + 1)) {
      const target = codaObstruentToNasal(tokens[index], context.target);
      if (target) matches.push({ index, target });
    }
  }
  if (matches.length !== 1) return;
  const { index, target } = matches[0];
  if (tokens[index] !== target) {
    tokens[index] = target;
    families.add("coda_obstruent_nasalization_before_nasal");
  }
}

function applyLiquidAssimilation(tokens, context, families, spliceTokens = (...args) => tokens.splice(...args)) {
  if (!context) return;
  const lateralCount = tokens.filter(token => ["l","ɾ"].includes(baseOf(token))).length;
  const longLateral = tokens.map((token, index) => ({ token, index }))
    .filter(item => item.token === "lː");
  if (longLateral.length === 1 && lateralCount === 1) {
    const index = longLateral[0].index;
    if (isVowel(tokens[index - 1] ?? "") && isOnsetFollowedByVowel(tokens, index)) {
      spliceTokens(index, 1, "l", "l");
      families.add(context.kind === "noncoronal_l"
        ? "liquid_assimilation_after_noncoronal_coda"
        : "liquid_assimilation_across_coda_onset");
      return;
    }
  }
  // Do not require the entire word to contain only one lateral: a separate
  // coda /l/ elsewhere (e.g. 설날 [sʌllal]) does not make the local R006
  // coda-onset correspondence ambiguous. Uniqueness is checked below.
  const matches = [];
  for (let index = 1; index < tokens.length - 2; index += 1) {
    if (!isCoda(tokens, index)) continue;
    if (context.kind === "n_l" && tokens[index] === "n"
        && ["l","ɾ"].includes(tokens[index + 1]) && isOnsetFollowedByVowel(tokens, index + 1)) {
      matches.push({ index, mode: "n_l" });
    } else if (context.kind === "l_n" && tokens[index] === "l"
        && tokens[index + 1] === "n" && isOnsetFollowedByVowel(tokens, index + 1)) {
      matches.push({ index, mode: "l_n" });
    } else if (context.kind === "noncoronal_l"
        && ["l","ɾ"].includes(tokens[index + 1]) && isOnsetFollowedByVowel(tokens, index + 1)) {
      const target = r006CodaToNasal(tokens[index], context.target);
      if (target) matches.push({ index, mode: "noncoronal_l", target });
    }
  }
  if (matches.length !== 1) return;
  const match = matches[0];
  if (match.mode === "n_l") {
    tokens[match.index] = "l";
    tokens[match.index + 1] = "l";
  } else if (match.mode === "l_n") {
    tokens[match.index + 1] = "l";
  } else {
    tokens[match.index] = match.target;
    tokens[match.index + 1] = "n";
  }
  families.add(match.mode === "noncoronal_l"
    ? "liquid_assimilation_after_noncoronal_coda"
    : "liquid_assimilation_across_coda_onset");
}

function expectedHAllophones(syllables) {
  const positions = syllables.map((syllable, index) => ({ syllable, index }))
    .filter(item => item.syllable.onset === "ㅎ");
  if (positions.length !== 1) return null;
  const { syllable, index } = positions[0];
  const previous = syllables[index - 1];
  if (index === 0 || !previous || previous.wordIndex !== syllable.wordIndex) {
    if (FRONT_H_NUCLEI.has(syllable.vowel)) return new Set(["ç"]);
    if (syllable.vowel === "ㅡ") return new Set(["x"]);
    if (["ㅗ","ㅜ"].includes(syllable.vowel)) return new Set(["ɸʷ"]);
    return new Set();
  }
  if (previous && !previous.coda) {
    if (FRONT_H_NUCLEI.has(syllable.vowel)) return new Set(["ʝ"]);
    if (syllable.vowel === "ㅡ") return new Set(["ɣ"]);
    if (["ㅗ","ㅜ"].includes(syllable.vowel)) return new Set(["β"]);
    return new Set(["ɦ"]);
  }
  if (previous && SONORANT_CODAS.has(previous.coda)) {
    if (FRONT_H_NUCLEI.has(syllable.vowel)) return new Set(["ç","ɦ"]);
    if (ROUNDED_H_NUCLEI.has(syllable.vowel)) return new Set(["β","ɦ"]);
    return new Set(["ɦ"]);
  }
  return null;
}

/**
 * Profile IDs:
 * - seoul-phonemic-v1: broad phonemic reference; accepts contextual Korean
 *   lenis voicing and phonemic /ɯ/~[ɨ] transcription crosswalk.
 * - K-SPAN Modern/Conservative: surface-phonetic WorldBet conversion; retain
 *   laryngeal and place/manner contrasts except explicitly source-conditioned
 *   predictable lenis voicing (stops and intervocalic ㅈ affricate).
 */
export function normalizeReferenceAwareIpa(value, profileId, context = null, options = {}) {
  const sourceReferenceProfiles = new Set([
    "ugtphon-single-reference-v1",
    "sigmorphon-single-reference-v1",
    "ipa-dict-single-reference-v1",
    "sigmorphon-wikipron-optional-length-v2",
    "ipa-dict-source-pronunciation-alternatives-v2"
  ]);
  if (!["seoul-phonemic-v1", "kspan-modern-worldbet-v1", "kspan-conservative-worldbet-v1"].includes(profileId)
      && !sourceReferenceProfiles.has(profileId)) {
    throw new TypeError("unsupported reference-aware IPA profile: " + profileId);
  }
  // Dots are excluded from phonological context matching, but their exact
  // boundaries are retained for output whenever the caller does not own the
  // prediction. Gold references always use this preservation path.
  const dotBoundaries = options.removeDots === false
    ? syllableDotBoundaries(value, { removeTieBar: options.removeTieBar }) : [];
  const tokens = tokenize(value, { ...options, removeDots: true });
  const spliceTokens = (start, deleteCount, ...inserted) => {
    const end = start + deleteCount;
    tokens.splice(start, deleteCount, ...inserted);
    for (let index = 0; index < dotBoundaries.length; index += 1) {
      const boundary = dotBoundaries[index];
      if (boundary > start && boundary < end) {
        dotBoundaries[index] = start + Math.min(boundary - start, inserted.length);
      } else if (boundary >= end) {
        dotBoundaries[index] += inserted.length - deleteCount;
      }
    }
  };
  const contextToken = typeof context === "string" ? context : context?.token;
  const parsedSyllables = parseHangulSyllables(contextToken);
  const oneWordContext = parsedSyllables.length > 0
    && parsedSyllables.every(syllable => syllable.wordIndex === parsedSyllables[0].wordIndex);
  const syllables = oneWordContext ? parsedSyllables : [];
  const phonemic = profileId === "seoul-phonemic-v1";
  const narrowEngine = ["clippyfirst_narrow_v36"].includes(options.engineId);
  // Type 1 notation simplification is a prediction-side scoring allowance,
  // never a transformation of the benchmark reference.
  const normalizeType1 = options.normalizeType1 === true;
  // Contextual sound changes (Type 3) and mergers/neutralizations (Type 4)
  // remain research-only unless a caller explicitly requests diagnostic mode.
  const includeResearchOnly = options.includeResearchOnly === true;
  const kspanModern = profileId === "kspan-modern-worldbet-v1";
  const kspanSurfaceProfile = kspanModern || profileId === "kspan-conservative-worldbet-v1";
  const codaObstruentNasalContext = includeResearchOnly ? findCodaObstruentNasalContext(syllables) : null;
  const postCodaFortitionContext = includeResearchOnly && phonemic ? findPostCodaFortitionContext(syllables) : null;
  const liquidAssimilationContext = includeResearchOnly ? findLiquidAssimilationContext(syllables) : null;
  const hasRetroflexContext = includeResearchOnly && hasRetroflexCodaContext(syllables);
  const hasGeminateLateralContext = includeResearchOnly && hasGeminateLateralHighFrontContext(syllables);
  const hasCodaLBeforeH = includeResearchOnly && hasCodaLBeforeHContext(syllables);
  const hasSingleLaxSibilant = includeResearchOnly && hasSingleLaxSibilantContext(syllables);
  const hasSibilantPalatalContext = includeResearchOnly && hasLaxSibilantPalatalContext(syllables);
  const hasSibilantAspirationContext = normalizeType1 && narrowEngine
    && hasLaxSibilantAspirationContext(syllables);
  const retroflexTokenCount = tokens.filter(token => token === "ɭ").length;
  const geminateLateralTokenCount = tokens.filter(token => token === "ʎ").length;
  const sibilantTokenCount = tokens.filter(token => ["s","sʰ","ɕ","ɕʰ"].includes(token)).length;
  const families = new Set();
  if (options.removeTieBar && /[͜͡]/u.test(String(value ?? ""))) {
    families.add("affricate_tie_bar_notation");
  }
  const normalized = [];

  // The agreed broad-level benchmark allowance removes only these four
  // selected ignorable diacritics from captured predictions for every engine.
  // Gold/reference input is never normalized; every other diacritic remains.
  const normalizePredictionQualityDiacritics =
    options.normalizePredictionQualityDiacritics === true;
  if (normalizePredictionQualityDiacritics) {
    for (let i = 0; i < tokens.length; i += 1) {
      const token = tokens[i];
      const simplified = [...token].filter(char => !PREDICTION_IGNORABLE_DIACRITICS.has(char)).join("");
      if (simplified !== token) {
        tokens[i] = simplified;
        families.add("prediction_ignorable_diacritic");
      }
    }
  }

  // SLR113 Table 3 is phonemic, while Narrow is phonetic. Apply only
  // source-defined correspondences whose Hangul nuclei are unambiguous.
  if (phonemic && syllables.length) {
    const schwaNuclei = syllables.filter(syllable => ["ㅓ","ㅕ","ㅝ"].includes(syllable.vowel)).length;
    const schwaPatterns = tokens.filter(token => ["ə","ʌ"].includes(baseOf(token))).length;
    if (schwaNuclei > 0 && schwaPatterns === schwaNuclei) {
      for (let i = 0; i < tokens.length; i += 1) {
        if (baseOf(tokens[i]) === "ə") {
          tokens[i] = replaceBaseToken(tokens[i], "ʌ");
          families.add("seoul_schwa_open_mid_vowel_crosswalk");
        }
      }
    }

    const aeNuclei = syllables.filter(syllable => syllable.vowel === "ㅐ").length;
    const eNuclei = syllables.filter(syllable => syllable.vowel === "ㅔ").length;
    const simpleFrontMidPatterns = tokens.filter((token, index) =>
      ["e","ɛ"].includes(baseOf(token)) && !["j","w"].includes(baseOf(tokens[index - 1] ?? ""))
    ).length;
    if (aeNuclei > 0 && eNuclei === 0 && simpleFrontMidPatterns === aeNuclei) {
      for (let i = 0; i < tokens.length; i += 1) {
        if (baseOf(tokens[i]) === "e" && !["j","w"].includes(baseOf(tokens[i - 1] ?? ""))) {
          tokens[i] = replaceBaseToken(tokens[i], "ɛ");
          families.add("seoul_ae_vowel_symbol_crosswalk");
        }
      }
    }

    const yaeNuclei = syllables.filter(syllable => syllable.vowel === "ㅒ").length;
    const yeNuclei = syllables.filter(syllable => syllable.vowel === "ㅖ").length;
    const palatalFrontMidPatterns = tokens.reduce((count, token, index) =>
      count + (baseOf(token) === "j" && ["e","ɛ"].includes(baseOf(tokens[index + 1] ?? "")) ? 1 : 0), 0);
    if (yaeNuclei > 0 && yeNuclei === 0 && palatalFrontMidPatterns === yaeNuclei) {
      for (let i = 0; i + 1 < tokens.length; i += 1) {
        if (baseOf(tokens[i]) === "j" && baseOf(tokens[i + 1]) === "e") {
          tokens[i + 1] = replaceBaseToken(tokens[i + 1], "ɛ");
          families.add("seoul_yae_vowel_symbol_crosswalk");
        }
      }
    }

    const waeNuclei = syllables.filter(syllable => syllable.vowel === "ㅙ").length;
    const weNuclei = syllables.filter(syllable => syllable.vowel === "ㅞ").length;
    const oeNuclei = syllables.filter(syllable => syllable.vowel === "ㅚ").length;
    const roundedFrontMidPatterns = tokens.reduce((count, token, index) =>
      count + (baseOf(token) === "w" && ["e","ɛ"].includes(baseOf(tokens[index + 1] ?? "")) ? 1 : 0), 0);
    if (waeNuclei > 0 && weNuclei === 0 && oeNuclei === 0
        && roundedFrontMidPatterns === waeNuclei) {
      for (let i = 0; i + 1 < tokens.length; i += 1) {
        if (baseOf(tokens[i]) === "w" && baseOf(tokens[i + 1]) === "e") {
          tokens[i + 1] = replaceBaseToken(tokens[i + 1], "ɛ");
          families.add("seoul_wae_vowel_symbol_crosswalk");
        }
      }
    }
  }

  // The same Hangul ㅟ nucleus can be represented as [y], [wi], [ɥi] or [ø].
  // Collapse only when the word's ㅟ count exactly matches the IPA pattern count.
  const wiCount = includeResearchOnly ? syllables.filter(syllable => syllable.vowel === "ㅟ").length : 0;
  const oeCount = includeResearchOnly ? syllables.filter(syllable => syllable.vowel === "ㅚ").length : 0;
  // [ø] is also described as a ㅟ realization. When ㅚ is absent it can be
  // safely mapped to [y]; in a word containing both ㅟ and ㅚ, [ø] is
  // ambiguous and is not used to license either class.
  const ambiguousRoundedMonophthong = wiCount > 0 && oeCount > 0;
  const wiPatterns = tokens.reduce((count, token, index) =>
    count + (token === "y" || (baseOf(token) === "ø" && !ambiguousRoundedMonophthong)
      || ((token === "w" || token === "ɥ") && tokens[index + 1] === "i") ? 1 : 0), 0);
  if (includeResearchOnly && wiCount > 0 && wiPatterns === wiCount) {
    for (let i = 0; i < tokens.length; i += 1) {
      if (baseOf(tokens[i]) === "ø" && !ambiguousRoundedMonophthong) {
        tokens[i] = "y";
        families.add("front_rounded_vowel_glide_variation");
      } else if (tokens[i] === "w" || tokens[i] === "ɥ") {
        if (tokens[i + 1] === "i") {
          spliceTokens(i, 2, "y");
          families.add("front_rounded_vowel_glide_variation");
        }
      }
    }
  }

  // Hangul ㅚ has source-attested monophthongal [ø] and diphthongal
  // [we] realizations. Collapse only when every ㅚ nucleus has one IPA pattern.
  const oePatterns = tokens.reduce((count, token, index) =>
    count + ((baseOf(token) === "ø" && !ambiguousRoundedMonophthong)
      || (token === "w" && baseOf(tokens[index + 1] ?? "") === "e") ? 1 : 0), 0);
  if (includeResearchOnly && !kspanModern && oeCount > 0 && oePatterns === oeCount) {
    for (let i = 0; i < tokens.length; i += 1) {
      if (tokens[i] === "w" && baseOf(tokens[i + 1] ?? "") === "e") {
        spliceTokens(i, 2, "ø");
        families.add("front_mid_rounded_vowel_monophthong_diphthong_variation");
      }
    }
  }

  // K-SPAN Modern is a distinct contemporary-Seoul reference convention:
  // the source paper explicitly merges /e~ɛ/, /je~jɛ/, /we~wɛ/ and /ø~wɛ/,
  // and neutralizes vowel length. Conservative K-SPAN preserves these contrasts.
  if (includeResearchOnly && kspanModern && syllables.length) {
    const simpleFrontMidNuclei = syllables.filter(syllable => ["ㅔ","ㅐ"].includes(syllable.vowel)).length;
    const simpleFrontMidPatterns = tokens.filter((token, index) =>
      ["e","ɛ"].includes(token) && !["j","w"].includes(tokens[index - 1])
    ).length;
    if (simpleFrontMidNuclei > 0 && simpleFrontMidPatterns === simpleFrontMidNuclei) {
      for (let i = 0; i < tokens.length; i += 1) {
        if (tokens[i] === "e") {
          tokens[i] = "ɛ";
          families.add("kspan_modern_mid_front_vowel_merger");
        }
      }
    }

    const palatalFrontMidNuclei = syllables.filter(syllable => ["ㅖ","ㅒ"].includes(syllable.vowel)).length;
    const palatalFrontMidPatterns = tokens.reduce((count, token, index) =>
      count + (token === "j" && ["e","ɛ"].includes(tokens[index + 1]) ? 1 : 0), 0);
    if (palatalFrontMidNuclei > 0 && palatalFrontMidPatterns === palatalFrontMidNuclei) {
      for (let i = 0; i + 1 < tokens.length; i += 1) {
        if (tokens[i] === "j" && tokens[i + 1] === "e") {
          tokens[i + 1] = "ɛ";
          families.add("kspan_modern_palatal_mid_front_vowel_merger");
        }
      }
    }

    const roundedMidNuclei = syllables.filter(syllable => ["ㅚ","ㅙ","ㅞ"].includes(syllable.vowel)).length;
    const roundedMidPatterns = tokens.reduce((count, token, index) =>
      count + (token === "ø" || (token === "w" && ["e","ɛ"].includes(tokens[index + 1])) ? 1 : 0), 0);
    const roundedMonophthongPatterns = tokens.filter(token => token === "ø").length;
    // [ø] is licensed only by ㅚ, never by ㅙ/ㅞ; mixed ㅟ+ㅚ remains
    // ambiguous because the same [ø] notation can represent either source.
    if (roundedMidNuclei > 0 && roundedMidPatterns === roundedMidNuclei
        && roundedMonophthongPatterns <= oeCount && !ambiguousRoundedMonophthong) {
      for (let i = 0; i < tokens.length; i += 1) {
        if (tokens[i] === "ø") {
          spliceTokens(i, 1, "w", "ɛ");
          i += 1;
          families.add("kspan_modern_rounded_mid_vowel_neutralization");
        } else if (tokens[i] === "w" && tokens[i + 1] === "e") {
          tokens[i + 1] = "ɛ";
          families.add("kspan_modern_rounded_mid_vowel_neutralization");
        }
      }
    }
  }

  // K-SPAN Modern removes phonemic vowel length; Conservative retains it.
  if (includeResearchOnly && kspanModern) {
    for (let i = 0; i < tokens.length; i += 1) {
      if (isVowel(tokens[i]) && tokens[i].includes("ː")) {
        tokens[i] = tokens[i].replaceAll("ː", "");
        families.add("kspan_modern_vowel_length_neutralization");
      }
    }
  }

  const hVariants = includeResearchOnly && phonemic && syllables.length
    ? expectedHAllophones(syllables) : null;
  if (includeResearchOnly) {
    applyCodaObstruentNasalization(tokens, codaObstruentNasalContext, families);
    applyLiquidAssimilation(tokens, liquidAssimilationContext, families, spliceTokens);
    applyPostCodaFortition(tokens, postCodaFortitionContext, families);
  }
  const hLikeCount = tokens.filter(token => H_LIKE_TOKENS.has(token)).length;
  const hasSingleHContext = hVariants && hLikeCount === 1;

  for (let i = 0; i < tokens.length; i += 1) {
    let token = tokens[i];
    const base = baseOf(token);

    if (normalizeType1 && narrowEngine && ["p", "t", "k"].includes(base)
        && token.includes("\u031a") && isCoda(tokens, i)) {
      const withoutRelease = token.replaceAll("\u031a", "");
      if (withoutRelease === base || withoutRelease === `${base}ʰ`
          || withoutRelease === `${base}͈` || withoutRelease === `${base}ʰ͈`) {
        token = withoutRelease;
        families.add("unreleased_coda_stop");
      }
    }

    // Seoul SLR113 is phonemic: obstruents neutralize in coda position to
    // [p̚], [t̚] or [k̚]. K-SPAN is surface-phonetic and keeps these contrasts.
    if (includeResearchOnly && phonemic && isCoda(tokens, i)) {
      const coronalCoda = ["s", "ɕ", "h"].includes(base)
        || token.startsWith("tɕ") || token.startsWith("dʑ");
      // Coda neutralization also removes fortisness in this position; onset
      // fortisness remains contrastive and is never touched by this branch.
      const withoutRelease = token.replaceAll("\u031a", "");
      const withoutFortis = withoutRelease.replaceAll("͈", "");
      const allowedCodaShape = withoutFortis === base || withoutFortis === `${base}ʰ`
        || ["s","sʰ","ɕ","ɕʰ","h","tɕ","tɕʰ","dʑ","dʑʰ"].includes(withoutFortis);
      if (allowedCodaShape && (["p", "t", "k"].includes(base) || coronalCoda)) {
        const neutral = coronalCoda ? "t" : base;
        if (token !== neutral) families.add("seoul_coda_obstruent_neutralization");
        token = neutral;
      }
    }

    // Preserve /n/ vs [ɲ] as a real segmental distinction. Coda nasal
    // palatalization before affricates remains a research hypothesis and is
    // not an accepted reference-aware scoring equivalence.

    if (includeResearchOnly && hasRetroflexContext && retroflexTokenCount === 1 && token === "ɭ" && isCoda(tokens, i)
        && tokens[i - 1] && isVowel(tokens[i - 1]) && tokens[i + 1]
        && !isVowel(tokens[i + 1])) {
      token = "l";
      families.add("coda_lateral_retroflexion");
    }

    if (includeResearchOnly && hasGeminateLateralContext && geminateLateralTokenCount === 1 && token === "ʎ"
        && baseOf(tokens[i - 1] ?? "") === "l" && isVowel(tokens[i + 1] ?? "")) {
      token = "l";
      families.add("geminate_lateral_palatalization");
    }

    const laxSibilantOnset = isVowel(tokens[i + 1] ?? "")
      || ["j","w","ɥ"].includes(baseOf(tokens[i + 1] ?? ""));
    if (includeResearchOnly && hasSingleLaxSibilant && sibilantTokenCount === 1 && laxSibilantOnset) {
      if (hasSibilantPalatalContext && token === "ɕʰ") {
        token = "sʰ";
        families.add("lax_sibilant_palatalization");
      } else if (hasSibilantPalatalContext && token === "ɕ") {
        token = "s";
        families.add("lax_sibilant_palatalization");
      }
    }
    // Type 1 notation tolerance: this is Narrow-only and applies only to the
    // documented Seoul phonemic /s/ transcription convention. It is not a
    // contextual palatalization rule and must remain active outside research mode.
    if (normalizeType1 && narrowEngine && phonemic && sibilantTokenCount === 1 && token === "sʰ"
        && hasSibilantAspirationContext && laxSibilantOnset) {
      token = "s";
      families.add("lax_sibilant_aspiration_notation");
    }

    if (hasSingleHContext && hVariants.has(token)) {
      const previousSyllable = syllables.findIndex(syllable => syllable.onset === "ㅎ");
      const postSonorant = previousSyllable > 0
        && SONORANT_CODAS.has(syllables[previousSyllable - 1]?.coda);
      token = "h";
      families.add(postSonorant ? "seoul_postsonorant_h_variation" : "seoul_h_vowel_conditioned_allophony");
    }

    const previous = tokens[i - 1];
    const next = tokens[i + 1];
    const betweenVoiced = previous && next && isVoicedNeighbour(previous) && isVoicedNeighbour(next);

    if (includeResearchOnly && base === "ɾ" && hasCodaLBeforeH && previous && isVowel(previous)
        && next && H_LIKE_TOKENS.has(next) && isCoda(tokens, i)) {
      token = "l";
      families.add("coda_lateral_pre_h_tap_variation");
    } else if (includeResearchOnly && base === "ɾ" && previous && next && isVowel(previous) && isVowel(next)) {
      token = "l";
      families.add("intervocalic_liquid_allophony");
    } else if (includeResearchOnly && betweenVoiced && token.startsWith("dʑ") && (phonemic
        || (kspanSurfaceProfile && syllables.length > 0
          && syllables.filter(syllable => syllable.onset === "ㅈ").length === 1
          && tokens.filter(candidate => candidate.startsWith("dʑ")).length === 1
          && hasKspanIntervocalicLenisOnset(syllables, "ㅈ")))) {
      // K-SPAN is surface-phonetic: the lenis ㅈ affricate may be [dʑ]
      // between voiced segments. Require one unambiguous Hangul ㅈ and one
      // IPA candidate so a word-level context cannot license another segment.
      token = "tɕ";
      families.add(phonemic
        ? "intervocalic_lenis_affricate_voicing"
        : "kspan_predictable_lenis_affricate_voicing");
    } else if (includeResearchOnly && betweenVoiced && (phonemic || (kspanSurfaceProfile && syllables.length > 0
        && base === "ɡ" && hasKspanIntervocalicLenisOnset(syllables, "ㄱ"))) && base === "ɡ") {
      token = "k";
      families.add(phonemic ? "intervocalic_lenis_stop_voicing" : "kspan_predictable_lenis_stop_voicing");
    } else if (includeResearchOnly && betweenVoiced && (phonemic || (kspanSurfaceProfile && syllables.length > 0
        && base === "d" && hasKspanIntervocalicLenisOnset(syllables, "ㄷ"))) && base === "d") {
      token = "t";
      families.add(phonemic ? "intervocalic_lenis_stop_voicing" : "kspan_predictable_lenis_stop_voicing");
    } else if (includeResearchOnly && betweenVoiced && (phonemic || (kspanSurfaceProfile && syllables.length > 0
        && base === "b" && hasKspanIntervocalicLenisOnset(syllables, "ㅂ"))) && base === "b") {
      token = "p";
      families.add(phonemic ? "intervocalic_lenis_stop_voicing" : "kspan_predictable_lenis_stop_voicing");
    }

    if (phonemic && base === "ɨ") {
      token = "ɯ";
      families.add("phonemic_vowel_symbol_crosswalk");
    }

    normalized.push(token);
  }

  const serialized = [];
  if (dotBoundaries.length) {
    const dotsAt = new Map();
    for (const boundary of dotBoundaries) dotsAt.set(boundary, (dotsAt.get(boundary) ?? 0) + 1);
    for (let index = 0; index <= normalized.length; index += 1) {
      const dotCount = dotsAt.get(index) ?? 0;
      if (dotCount) serialized.push(".".repeat(dotCount));
      if (index < normalized.length) serialized.push(normalized[index]);
    }
  } else {
    serialized.push(...normalized);
  }
  return {
    normalized: serialized.join("").normalize("NFC"),
    accepted_families: [...families].sort()
  };
}

export function scoreReferenceAwarePair(prediction, goldRaw, profileId, editDistance, context = null, engineId = null, options = {}) {
  if (typeof editDistance !== "function") throw new TypeError("editDistance function is required");
  const ownEngine = engineId === "clippyfirst_native" || engineId === "clippyfirst_narrow_v36";
  const removePredictionDots = ownEngine;
  // The profile-aware path is an additional accepted route, never a replacement
  // for strict identity. Prediction-only notation handling (notably tie bars)
  // can otherwise make a strict match disappear when the gold keeps its marks.
  const predicted = normalizeReferenceAwareIpa(prediction, profileId, context, {
    ...options, removeDots: removePredictionDots, removeTieBar: true, engineId,
    normalizeType1: true, normalizePredictionQualityDiacritics: true
  });
  const goldVariants = String(goldRaw ?? "").split(",").map(raw => {
    const normalized = normalizeReferenceAwareIpa(raw, profileId, context, {
      ...options, removeDots: false, removeTieBar: false, engineId, normalizeType1: false,
      normalizePredictionQualityDiacritics: false
    });
    const strict = tokenizeReferenceAwareIpa(raw, { removeDots: false }).join("").normalize("NFC");
    return { raw, normalized, strict, reference_length: [...strict].length };
  }).filter(item => item.normalized.normalized && item.strict);

  if (!goldVariants.length) throw new TypeError("no usable IPA reference");
  const strictPrediction = tokenizeReferenceAwareIpa(prediction, {
    removeDots: removePredictionDots
  }).join("").normalize("NFC");

  const candidates = goldVariants.map(reference => ({
    ...reference,
    normalized_distance: editDistance(predicted.normalized, reference.normalized.normalized),
    strict_distance: editDistance(strictPrediction, reference.strict)
  }));
  const strictBest = [...candidates].sort((a, b) =>
    a.strict_distance - b.strict_distance || a.reference_length - b.reference_length
  )[0];
  const primaryReference = candidates[0];
  const sourceReferenceAlternativeExact = primaryReference.strict_distance !== 0
    && candidates.slice(1).some(candidate =>
      candidate.strict_distance === 0 || candidate.normalized_distance === 0
    );
  const normalizedBest = [...candidates].sort((a, b) =>
    a.normalized_distance - b.normalized_distance || a.reference_length - b.reference_length
  )[0];
  // Prefer strict identity on ties. This guarantees that accepted-alternative
  // Exact/CER cannot regress against the immutable-gold strict comparison.
  const useNormalized = normalizedBest.normalized_distance < strictBest.strict_distance;
  const best = useNormalized ? normalizedBest : strictBest;
  // Legacy strict Exact remains tied to the primary source form only.
  // Secondary source-listed forms contribute to Alternative-aware Exact,
  // but are reported separately rather than silently redefining strict Exact.
  const strictExact = primaryReference.strict_distance === 0;
  const exact = strictBest.strict_distance === 0 || normalizedBest.normalized_distance === 0;
  const enrichmentFamilies = !strictExact && !sourceReferenceAlternativeExact
    && normalizedBest.normalized.accepted_families.length === 0
    ? [...predicted.accepted_families] : [];
  const referenceDetailFamilies = !strictExact && !sourceReferenceAlternativeExact
    && predicted.accepted_families.length === 0
    ? [...normalizedBest.normalized.accepted_families] : [];

  return {
    exact,
    strict_exact: strictExact,
    source_reference_alternative_exact: sourceReferenceAlternativeExact,
    distance: useNormalized ? normalizedBest.normalized_distance : strictBest.strict_distance,
    reference_length: best.reference_length,
    accepted_families: useNormalized ? [...new Set([
      ...predicted.accepted_families,
      ...normalizedBest.normalized.accepted_families
    ])].sort() : [],
    prediction_enrichment_families: enrichmentFamilies.sort(),
    reference_more_detailed_families: referenceDetailFamilies.sort()
  };
}

export function aggregateReferenceAware(records, profileId, editDistance, options = {}) {
  const scored = records.filter(record => typeof record.predicted === "string" && typeof record.gold === "string");
  let exact = 0;
  let distance = 0;
  let referenceLength = 0;
  let accepted = 0;
  let strictExact = 0;
  let sourceReferenceAlternativeExact = 0;
  let phoneticAlternativeExact = 0;
  let predictionEnrichment = 0;
  let referenceMoreDetailed = 0;
  const families = {};
  const enrichmentFamilies = {};
  const referenceDetailFamilies = {};
  for (const record of scored) {
    const result = scoreReferenceAwarePair(record.predicted, record.gold, profileId, editDistance, record.token ?? record.context ?? null, record.engine ?? null, options);
    if (result.exact) exact += 1;
    if (result.strict_exact) strictExact += 1;
    if (result.source_reference_alternative_exact) sourceReferenceAlternativeExact += 1;
    if (result.exact && !result.strict_exact && !result.source_reference_alternative_exact) phoneticAlternativeExact += 1;
    const newlyAccepted = result.exact && !result.strict_exact;
    if (newlyAccepted) {
      accepted += 1;
      for (const family of result.accepted_families) {
        families[family] = (families[family] ?? 0) + 1;
      }
    }
    if (result.exact && result.prediction_enrichment_families.length) {
      predictionEnrichment += 1;
      for (const family of result.prediction_enrichment_families) {
        enrichmentFamilies[family] = (enrichmentFamilies[family] ?? 0) + 1;
      }
    }
    if (result.exact && result.reference_more_detailed_families.length) {
      referenceMoreDetailed += 1;
      for (const family of result.reference_more_detailed_families) {
        referenceDetailFamilies[family] = (referenceDetailFamilies[family] ?? 0) + 1;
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
    strict_exact_matches: strictExact,
    source_reference_alternative_exact_matches: sourceReferenceAlternativeExact,
    source_reference_alternative_exact_rate: scored.length ? sourceReferenceAlternativeExact / scored.length : null,
    accepted_alternative_exact_matches: exact - strictExact,
    phonetic_alternative_exact_matches: phoneticAlternativeExact,
    prediction_enrichment_exact_matches: predictionEnrichment,
    prediction_enrichment_rate: scored.length ? predictionEnrichment / scored.length : null,
    prediction_enrichment_families: Object.fromEntries(Object.entries(enrichmentFamilies).sort(([a], [b]) => a.localeCompare(b))),
    reference_more_detailed_exact_matches: referenceMoreDetailed,
    reference_more_detailed_families: Object.fromEntries(Object.entries(referenceDetailFamilies).sort(([a], [b]) => a.localeCompare(b))),
    additional_matches_vs_strict: accepted,
    accepted_alternative_families: Object.fromEntries(Object.entries(families).sort(([a], [b]) => a.localeCompare(b))),
    exact_matches_from_accepted_alternatives: accepted,
    interpretation: "primary-output accepted-alternative Exact/CER; exact matches are classified as strict, equivalent-variant, or prediction-enrichment; enrichment is a subset of accepted Exact, not an extra score"
  };
}
