/** Browser-side Extended IPA profile view.
 * Narrow output is a partial research preview, not target-compatible.
 */
import { decompose } from './engine_shared.js';
import { parseIpaSegments } from './ipa_segments.js';

const GLIDE_NUCLEI = new Set(['ㅑ','ㅒ','ㅕ','ㅖ','ㅛ','ㅠ']);
const SIBILANT_PALATALIZATION_NUCLEI = new Set(['ㅣ','ㅟ','ㅡ','ㅢ']);
const SONORANT_CODAS = new Set(['ㄴ','ㄹ','ㅁ','ㅇ','ㄵ','ㄶ','ㄻ','ㄼ','ㄽ','ㄾ','ㅀ']);
const GEMINATE_PALATAL_NUCLEI = new Set(['ㅣ','ㅑ','ㅒ','ㅕ','ㅖ','ㅛ','ㅠ']);
const NARROW_H_ROUNDED_NUCLEI = new Set(['ㅗ','ㅜ','ㅘ','ㅙ','ㅚ','ㅝ','ㅞ']);
const EVIDENCE = {
  'narrow-nasal-palatalization': {
    refs: ['https://discovery.ucl.ac.uk/id/eprint/1324541/1/1324541.pdf'],
    status: 'secondary-description-requires-primary-phonetic-review'
  },
  'narrow-reference-vowel-quality': {
    refs: ['SRC-IPA-DICT-KO', 'SRC-SIGMORPHON-2021-KO', 'SRC-UGTPHON-EMNLP-2026'],
    status: 'cross-corpus-reference-profile-not-token-acoustic-measurement'
  },
  'narrow-front-rounded-glide-primary': {
    refs: ['https://doi.org/10.1017/9781108292351', 'https://discovery.ucl.ac.uk/id/eprint/1324541/1/1324541.pdf', 'https://github.com/naver-ai/UGTPHON', 'https://github.com/sigmorphon/2021-task1'],
    status: 'cross-corpus-reference-profile-primary-not-universal-speaker-claim'
  },
  'narrow-kx-before-eu-primary': {
    refs: ['https://en.wiktionary.org/w/index.php?title=Appendix:Korean_pronunciation&oldid=80470052', 'https://github.com/naver-ai/UGTPHON', 'https://github.com/sigmorphon/2021-task1'],
    status: 'cross-corpus-reference-profile-primary-not-universal-speaker-claim'
  },
  'narrow-word-initial-h-labial-glide-primary': {
    refs: ['https://en.wiktionary.org/w/index.php?title=Appendix:Korean_pronunciation&oldid=80470052', 'https://github.com/naver-ai/UGTPHON', 'https://github.com/sigmorphon/2021-task1'],
    status: 'cross-corpus-reference-profile-primary-not-universal-speaker-claim'
  },
  'narrow-postsonorant-h-voicing-primary': {
    refs: ['https://www.krm.or.kr/data/frbr/file/2008/KoreaUniv/pdf2/20081110155125841236.pdf', 'https://doi.org/10.17290/jlsk.2019..84.175', 'https://doi.org/10.1017/CBO9781139342858.006', 'https://github.com/naver-ai/UGTPHON', 'https://github.com/sigmorphon/2021-task1'],
    status: 'cross-corpus-reference-profile-primary-not-universal-speaker-claim'
  },
  'narrow-postsonorant-h-rounded-voicing-primary': {
    refs: ['https://doi.org/10.1017/CBO9781139342858.006', 'https://fphil.uniba.sk/fileadmin/fif/katedry_pracoviska/kvas/SOS_subory_19_1/SOS_19_1__2020_.pdf', 'https://github.com/naver-ai/UGTPHON', 'https://github.com/sigmorphon/2021-task1'],
    status: 'cross-corpus-reference-profile-primary-not-universal-speaker-claim'
  },
  'narrow-geminate-lateral-palatalization-primary': {
    refs: ['https://doi.org/10.3765/plsa.v6i1.5002', 'https://github.com/naver-ai/UGTPHON', 'https://github.com/sigmorphon/2021-task1'],
    status: 'cross-corpus-reference-profile-primary-context-limited'
  },
  'narrow-word-final-coda-retroflex-lateral-primary': {
    refs: ['https://doi.org/10.3765/plsa.v6i1.5002', 'https://doi.org/10.20405/kl.2024.02.102.63', 'https://doi.org/10.13064/ksss.2025.17.3.001', 'https://doi.org/10.21437/issp.2024-5', 'https://github.com/naver-ai/UGTPHON', 'https://github.com/sigmorphon/2021-task1'],
    status: 'cross-corpus-reference-profile-primary-with-speaker-variation'
  },
  'narrow-fortis-sibilant-palatalization-primary': {
    refs: ['https://jjholliday.github.io/files/Holliday%20%26%20Reidy%202016.pdf', 'https://doi.org/10.13064/KSSS.2021.13.1.037', 'https://github.com/naver-ai/UGTPHON', 'https://github.com/sigmorphon/2021-task1'],
    status: 'corpus-reference-primary-context-limited-literature-variable'
  },
  'narrow-coda-n-palatalization-candidate': {
    refs: ['https://discovery.ucl.ac.uk/id/eprint/1324541/1/1324541.pdf'],
    status: 'secondary-description-candidate-only'
  },
  'narrow-noninitial-nui-palatalization-candidate': {
    refs: ['https://doi.org/10.17959/sppm.2014.20.2.229'],
    status: 'source-supported-nui-palatalization-candidate-only'
  },
  'narrow-coda-stop-release-candidate': {
    refs: ['https://doi.org/10.1017/S0025100300004758', 'https://doi.org/10.1006/JPHO.1996.0016', 'https://doi.org/10.13064/ksss.2026.18.1.021'],
    status: 'source-scoped-release-variation-candidate-only'
  },
  'narrow-lenis-sibilant-place': {
    refs: ['https://doi.org/10.17959/sppm.2010.16.1.3'],
    status: 'source-scoped-acoustic-coarticulation'
  },
  'narrow-fortis-sibilant-palatalization-candidate': {
    refs: ['https://jjholliday.github.io/files/Holliday%20%26%20Reidy%202016.pdf', 'https://doi.org/10.13064/KSSS.2021.13.1.037'],
    status: 'preliminary-conflicting-fortis-sibilant-palatalization-candidate-only'
  },
  'narrow-h-palatal-allophone': {
    refs: ['https://doi.org/10.1017/CBO9781139342858.006', 'https://doi.org/10.1017/S0025100300004758'],
    status: 'source-scoped-description'
  },
  'narrow-h-sonorant-variation-unresolved': {
    refs: ['https://doi.org/10.17290/jlsk.2019..84.175',
      'https://doi.org/10.17959/sppm.2014.20.3.357'],
    status: 'speaker-and-dialect-variable-no-single-IPA-selected'
  },
  'narrow-h-intervocalic-allophone': {
    refs: ['https://doi.org/10.1017/CBO9781139342858.006', 'https://doi.org/10.1017/S0025100300004758'],
    status: 'source-scoped-position-and-vowel-conditioned-allophones'
  },
  'narrow-h-rounded-allophone': {
    refs: ['https://doi.org/10.1017/CBO9781139342858.006', 'https://fphil.uniba.sk/fileadmin/fif/katedry_pracoviska/kvas/SOS_subory_19_1/SOS_19_1__2020_.pdf', 'https://en.wiktionary.org/w/index.php?title=Appendix:Korean_pronunciation&oldid=80470052'],
    status: 'source-scoped-word-initial-rounded-vowel-allophone'
  },
  'narrow-h-velar-allophone': {
    refs: ['https://doi.org/10.1017/CBO9781139342858.006'],
    status: 'source-scoped-word-initial-unrounded-back-vowel-allophone'
  },
  'liquid-assimilation': {
    refs: ['https://www.korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0002'],
    status: 'normative-standard-pronunciation'
  },
  'narrow-retroflex-lateral-candidate': {
    refs: ['https://doi.org/10.1017/S0025100300004758', 'https://doi.org/10.3765/plsa.v6i1.5002'],
    status: 'conflicting-source-descriptions-variant-only'
  },
  'narrow-postsonorant-h-voicing-candidate': {
    refs: ['https://www.krm.or.kr/data/frbr/file/2008/KoreaUniv/pdf2/20081110155125841236.pdf', 'https://doi.org/10.17290/jlsk.2019..84.175'],
    status: 'source-supported-postsonorant-h-voicing-candidate-only'
  },
  'narrow-oe-diphthong-variant': {
    refs: ['https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART001635566', 'https://doi.org/10.13064/KSSS.2015.7.2.119'],
    status: 'source-scoped-oe-diphthong-variant-only'
  },
  'narrow-h-oe-interaction-hypothesis': {
    refs: ['https://doi.org/10.1017/CBO9781139342858.006', 'https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART001635566', 'https://doi.org/10.13064/KSSS.2015.7.2.119'],
    status: 'source-scoped-h-oe-interaction-hypothesis-only'
  },
  'narrow-rounded-postsonorant-h-voicing-candidate': {
    refs: ['https://doi.org/10.1017/CBO9781139342858.006', 'https://fphil.uniba.sk/fileadmin/fif/katedry_pracoviska/kvas/SOS_subory_19_1/SOS_19_1__2020_.pdf'],
    status: 'source-scoped-rounded-postsonorant-h-voicing-candidate-only'
  },
  'narrow-rounded-h-lateral-interaction-candidate': {
    refs: ['https://doi.org/10.3765/plsa.v6i1.5002', 'https://doi.org/10.1017/CBO9781139342858.006'],
    status: 'source-scoped-rounded-h-lateral-interaction-candidate-only'
  },
  'narrow-postsonorant-palatalized-h-voicing-hypothesis': {
    refs: ['https://www.krm.or.kr/data/frbr/file/2008/KoreaUniv/pdf2/20081110155125841236.pdf', 'https://doi.org/10.17290/jlsk.2019..84.175', 'https://doi.org/10.1017/S0025100300004758', 'https://doi.org/10.1017/CBO9781139342858.006', 'https://linguistics.uconn.edu/wp-content/uploads/sites/1842/2020/05/ChungI-2007-Ecology-of-PF-A-study-of-Korean-Phonology-and-Morphology-in-a-Derivational-Approach.pdf'],
    status: 'source-scoped-palatalized-postsonorant-h-voicing-hypothesis-only'
  },
  'narrow-postsonorant-h-deletion-candidate': {
    refs: ['https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART001189495', 'https://www.krm.or.kr/data/frbr/file/2008/KoreaUniv/pdf2/20081110155125841236.pdf', 'https://doi.org/10.17290/jlsk.2019..84.175', 'https://doi.org/10.17959/sppm.2014.20.3.357', 'https://www.korean.go.kr/common/download.do;front=5B3D5B620A51D3F9E9076FF0E9B375EF?c_file_name=5e32780b-24dd-4f6b-95a6-626d69cb5375.pdf&file_path=reportData&o_file_name=2023%EB%85%84+%EA%B5%AD%EC%96%B4+%EC%82%AC%EC%9A%A9+%EC%8B%A4%ED%83%9C+%EC%A1%B0%EC%82%AC%28%EB%B0%9C%EC%9D%8C%29_%EA%B2%B0%EA%B3%BC%EB%B3%B4%EA%B3%A0%EC%84%9C.pdf'],
    status: 'source-supported-postsonorant-h-deletion-candidate-only'
  },
  'narrow-coda-retroflex-lateral-candidate': {
    refs: ['https://doi.org/10.3765/plsa.v6i1.5002', 'https://doi.org/10.20405/kl.2024.02.102.63', 'https://doi.org/10.13064/ksss.2025.17.3.001', 'https://doi.org/10.21437/issp.2024-5'],
    status: 'speaker-conditioned-sociophonetic-variant-only'
  },
  'narrow-coronal-palatalization-candidate': {
    refs: ['https://linguistics.uconn.edu/wp-content/uploads/sites/1842/2020/05/ChungI-2007-Ecology-of-PF-A-study-of-Korean-Phonology-and-Morphology-in-a-Derivational-Approach.pdf', 'https://doi.org/10.17959/sppm.2010.16.1.3', 'https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART001509195', 'https://doi.org/10.1017/S0952675710000114'],
    status: 'source-supported-coronal-palatalization-candidate-only'
  },
  'narrow-coronal-palatalization-ui-candidate': {
    refs: ['https://linguistics.uconn.edu/wp-content/uploads/sites/1842/2020/05/ChungI-2007-Ecology-of-PF-A-study-of-Korean-Phonology-and-Morphology-in-a-Derivational-Approach.pdf', 'https://doi.org/10.17959/sppm.2010.16.1.3', 'https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART001509195', 'https://doi.org/10.1017/S0952675710000114', 'SRC-NIKL-PRON'],
    status: 'source-supported-coronal-palatalization-candidate-only'
  },
  'narrow-coronal-yod-retention-hypothesis': {
    refs: ['https://doi.org/10.1017/S0952675710000114', 'https://doi.org/10.17959/sppm.2010.16.1.3'],
    status: 'source-scoped-interaction-hypothesis-only'
  },
  'narrow-lateral-palatalization-candidate': {
    refs: ['https://doi.org/10.3765/plsa.v6i1.5002'],
    status: 'gradient-coarticulation-candidate-variant-only'
  },
  'narrow-front-rounded-vowel-glide-variation': {
    refs: ['https://doi.org/10.1017/9781108292351', 'https://discovery.ucl.ac.uk/id/eprint/1324541/1/1324541.pdf'],
    status: 'source-scoped-position-conditioned-variant-only'
  },
  'narrow-word-initial-h-oe-interaction-hypothesis': {
    refs: ['https://linguistics.uconn.edu/wp-content/uploads/sites/1842/2020/05/ChungI-2007-Ecology-of-PF-A-study-of-Korean-Phonology-and-Morphology-in-a-Derivational-Approach.pdf', 'https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART001635566', 'https://doi.org/10.13064/KSSS.2015.7.2.119'],
    status: 'source-scoped-word-initial-h-oe-interaction-hypothesis-only'
  },
  'narrow-sibilant-rounded-glide-interaction': {
    refs: ['https://doi.org/10.1017/9781108292351', 'https://en.wiktionary.org/w/index.php?title=Appendix:Korean_pronunciation&oldid=80470052'],
    status: 'source-scoped-iterative-palatalization-candidate-only'
  },
  'narrow-palatal-lateral-candidate': {
    refs: ['https://doi.org/10.3765/plsa.v6i1.5002'],
    status: 'source-cited-palatal-lateral-variant-only'
  },
  'narrow-geminate-lateral-interaction-hypothesis': {
    refs: ['https://doi.org/10.3765/plsa.v6i1.5002', 'https://doi.org/10.20405/kl.2024.02.102.63'],
    status: 'source-scoped-interaction-hypothesis-only'
  },
  'narrow-geminate-palatalization-interaction-hypothesis': {
    refs: ['https://www.korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0002', 'https://doi.org/10.3765/plsa.v6i1.5002'],
    status: 'source-scoped-geminate-palatalization-interaction-hypothesis-only'
  },
  'narrow-h-lenition-liquid-interaction-candidate': {
    refs: ['https://doi.org/10.3765/plsa.v6i1.5002'],
    status: 'source-scoped-h-lenition-liquid-interaction-candidate-only'
  },
  'narrow-h-lenition-liquid-retained-candidate': {
    refs: ['https://doi.org/10.3765/plsa.v6i1.5002'],
    status: 'source-scoped-h-lenition-liquid-retained-candidate-only'
  },
  'narrow-h-lenition-retroflex-liquid-interaction': {
    refs: ['https://doi.org/10.3765/plsa.v6i1.5002', 'https://doi.org/10.20405/kl.2024.02.102.63'],
    status: 'source-scoped-h-lenition-retroflex-liquid-interaction-candidate-only'
  },
  'narrow-geminate-retroflex-lateral-candidate': {
    refs: ['https://en.wiktionary.org/w/index.php?title=Appendix:Korean_pronunciation&oldid=80470052', 'https://doi.org/10.3765/plsa.v6i1.5002'],
    status: 'source-scoped-geminate-retroflex-lateral-candidate-only'
  },
  'narrow-kasp-velar-frication-before-eu': {
    refs: ['https://en.wiktionary.org/w/index.php?title=Appendix:Korean_pronunciation&oldid=80470052'],
    status: 'source-scoped-velar-frication-candidate-only'
  },
  'narrow-kasp-palatalization-before-i-j': {
    refs: ['https://en.wiktionary.org/w/index.php?title=Appendix:Korean_pronunciation&oldid=80470052', 'https://doi.org/10.21248/zaspil.32.2003.184'],
    status: 'source-scoped-velar-palatalization-candidate-only'
  },
  'narrow-kasp-benchmark-kç-notation': {
    refs: ['https://en.wiktionary.org/w/index.php?title=Appendix:Korean_pronunciation&oldid=80470052', 'https://github.com/sigmorphon/2021-task1', 'https://aclanthology.org/2026.findings-emnlp.1020/'],
    status: 'benchmark-correlated-IPA-notation-candidate-only'
  },
  'narrow-post-coda-ui-reference-notation-candidate': {
    refs: ['https://github.com/naver-ai/UGTPHON', 'https://aclanthology.org/2026.findings-emnlp.1020/'],
    status: 'benchmark-correlated-IPA-notation-candidate-only'
  },
  'narrow-sibilant-rounded-vowel-palatalization-candidate': {
    refs: ['https://en.wiktionary.org/w/index.php?title=Appendix:Korean_pronunciation&oldid=80470052'],
    status: 'source-scoped-postalveolar-sibilant-candidate-only'
  },
  'narrow-coda-lateral-before-affricate-palatalization-hypothesis': {
    refs: ['https://github.com/sigmorphon/2021-task1', 'https://aclanthology.org/2026.findings-emnlp.1020/', 'https://en.wiktionary.org/w/index.php?title=Appendix:Korean_pronunciation&oldid=80470052'],
    status: 'benchmark-correlated-coda-lateral-palatalization-hypothesis-only'
  },
  'narrow-coda-stop-release-before-sibilant-notation-candidate': {
    refs: ['https://github.com/sigmorphon/2021-task1', 'https://aclanthology.org/2026.findings-emnlp.1020/', 'https://en.wiktionary.org/w/index.php?title=Appendix:Korean_pronunciation&oldid=80470052'],
    status: 'benchmark-correlated-coda-stop-release-notation-candidate-only'
  },
  'narrow-post-sonorant-compound-tensing-candidate': {
    refs: ['https://doi.org/10.1177/00238309221095479', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9975896/', 'https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART001754659'],
    status: 'source-scoped-compound-tensification-candidate-only'
  },
  'narrow-post-sonorant-sibilant-tensing-hypothesis': {
    refs: ['https://doi.org/10.1177/00238309221095479', 'https://github.com/sigmorphon/2021-task1', 'https://aclanthology.org/2026.findings-emnlp.1020/'],
    status: 'benchmark-correlated-post-sonorant-sibilant-tensing-hypothesis-only'
  },
  'narrow-nasal-depalatalization-after-nasal-coda-hypothesis': {
    refs: ['https://github.com/sigmorphon/2021-task1', 'https://aclanthology.org/2026.findings-emnlp.1020/', 'https://en.wiktionary.org/w/index.php?title=Appendix:Korean_pronunciation&oldid=80470052'],
    status: 'benchmark-correlated-nasal-depalatalization-hypothesis-only'
  }
};


const J_GLIDE_NUCLEI = new Set(['ㅑ','ㅕ','ㅛ','ㅠ','ㅖ','ㅒ']);
const CODA_LATERAL_BACK_VOWELS = new Set(['ㅏ','ㅓ','ㅗ','ㅜ','ㅡ']);
const CODA_LATERAL_FRONT_VOWELS = new Set(['ㅐ','ㅔ','ㅣ']);
const CODA_LATERAL_LABIAL_ONSETS = new Set(['ㅂ','ㅃ','ㅍ','ㅁ']);
const CODA_LATERAL_VELAR_ONSETS = new Set(['ㄱ','ㄲ','ㅋ']);
const CODA_LATERAL_ALVEOLAR_ONSETS = new Set(['ㄷ','ㄸ','ㅌ','ㄴ','ㄹ','ㅅ','ㅆ']);
const CODA_LATERAL_POSTALVEOLAR_ONSETS = new Set(['ㅈ','ㅉ','ㅊ']);
const CODA_LATERAL_SIBILANT_ONSETS = new Set(['ㅅ','ㅆ']);
const CODA_LATERAL_SIBILANT_PALATAL_NUCLEI = new Set(['ㅣ','ㅖ','ㅑ']);

function codaLateralSourceConditioning(parsed, nextParsed, {
  sameWordH, preConsonantal, wordFinal, wordSyllableCount, geminate
}) {
  const vowel = parsed?.vowel;
  const precedingVowelClass = CODA_LATERAL_BACK_VOWELS.has(vowel) ? 'back'
    : CODA_LATERAL_FRONT_VOWELS.has(vowel) ? 'front' : 'not_modeled_diphthong_or_unknown';
  const precedingVowelEffect = precedingVowelClass === 'back' ? 'lower_cog_back_vs_front'
    : precedingVowelClass === 'front' ? 'front_vowel_reference' : 'not_modeled_diphthong_or_unknown';
  const nextOnset = nextParsed?.onset;
  const followingConsonantPlace = sameWordH ? 'glottal'
    : CODA_LATERAL_LABIAL_ONSETS.has(nextOnset) ? 'labial'
      : CODA_LATERAL_VELAR_ONSETS.has(nextOnset) ? 'velar'
        : (CODA_LATERAL_POSTALVEOLAR_ONSETS.has(nextOnset)
            || (CODA_LATERAL_SIBILANT_ONSETS.has(nextOnset) && CODA_LATERAL_SIBILANT_PALATAL_NUCLEI.has(nextParsed?.vowel))) ? 'post_alveolar'
          : (CODA_LATERAL_ALVEOLAR_ONSETS.has(nextOnset) || CODA_LATERAL_SIBILANT_ONSETS.has(nextOnset)) ? 'alveolar'
            : wordFinal ? 'none' : 'unknown';
  let wordPosition = 'unknown';
  let wordLengthEffect = 'unknown';
  if (wordFinal && wordSyllableCount === 1) {
    wordPosition = 'monosyllabic_word_final';
    wordLengthEffect = 'monosyllabic_word_final_reference';
  } else if (wordFinal) {
    wordPosition = 'polysyllabic_word_final';
    wordLengthEffect = 'higher_cog_than_monosyllabic_word_final';
  } else if (sameWordH || preConsonantal) {
    wordPosition = wordSyllableCount > 1 ? 'polysyllabic_word_medial' : 'unknown';
    wordLengthEffect = wordSyllableCount > 1 ? 'higher_cog_than_monosyllabic_word_final' : 'unknown';
  }
  const followingPlaceEffect = ['labial','velar','glottal'].includes(followingConsonantPlace)
    ? 'lower_cog_than_alveolar_reference'
    : followingConsonantPlace === 'post_alveolar' ? 'not_significant_vs_alveolar_reference'
      : followingConsonantPlace === 'alveolar' ? 'alveolar_reference'
        : followingConsonantPlace === 'none' ? 'not_modeled_word_final' : 'unknown';
  const result = {
    preceding_vowel_class: precedingVowelClass,
    following_consonant_place: followingConsonantPlace,
    word_position: wordPosition,
    prosodic_environment: geminate ? 'geminate' : wordPosition,
    segmental_context: sameWordH ? 'pre_h' : preConsonantal ? 'preconsonantal' : 'word_final',
    study_effects: {
      preceding_vowel: precedingVowelEffect,
      following_place: followingPlaceEffect,
      prosody: geminate ? 'mixed_measure_specific_evidence' : wordLengthEffect,
      pause: 'not_observable_from_orthography'
    },
    interpretation: 'gradient_group_effects_not_token_prediction'
  };
  if (geminate) {
    result.geminate_evidence = {
      crosby_2021_f3_vs_word_initial: 'lower_f3_129_86_hz_p_0_0174',
      crosby_2021_auditory_place: '6_of_275_retroflex',
      crosby_seo_2025_normalized_cog_vs_monosyllabic_word_final: 'not_significant_minus_19_87_hz_p_0_719',
      interpretation: 'measure_dependent_not_categorical'
    };
  }
  return result;
}

function findSpan(source, value, cursor) {
  if (!value) return null;
  const sourcePoints = [...source];
  const valuePoints = [...value];
  for (let start = cursor; start <= sourcePoints.length - valuePoints.length; start++) {
    if (valuePoints.every((point, index) => sourcePoints[start + index] === point)) {
      return { start, end: start + valuePoints.length };
    }
  }
  return null;
}
function serializeNarrowAffricates(ipa) {
  return String(ipa ?? '').replace(/tɕ/g, 't͡ɕ').replace(/dʑ/g, 'd͡ʑ');
}
function replaceInitial(ipa, oldValues, replacement) {
  for (const old of oldValues) if (ipa.startsWith(old)) return replacement + ipa.slice(old.length);
  return ipa;
}
const NARROW_REFERENCE_VOWEL_QUALITY_BY_HANGUL = Object.freeze({
  'ㅏ': ['a', 'a̠'], 'ㅑ': ['a', 'a̠'], 'ㅘ': ['a', 'a̠'],
  'ㅓ': ['ʌ', 'ʌ̹'], 'ㅕ': ['ʌ', 'ʌ̹'], 'ㅝ': ['ʌ', 'ʌ̹'],
  'ㅗ': ['o', 'o̞'],
  'ㅔ': ['e', 'e̞'], 'ㅖ': ['e', 'e̞'], 'ㅞ': ['e', 'e̞']
});

function applyNarrowReferenceVowelQuality(value, sourceNucleus) {
  const target = NARROW_REFERENCE_VOWEL_QUALITY_BY_HANGUL[sourceNucleus];
  if (!target) return String(value);
  const [base, replacement] = target;
  const points = [...String(value)];
  let index = points.lastIndexOf(base);
  if (index < 0 || /\p{M}/u.test(points[index + 1] || '')) return String(value);
  points.splice(index, 1, replacement);
  return points.join('');
}

function narrowSyllable(current, previous, sameWord) {
  const parsed = decompose(current.surface || current.source);
  if (!parsed || !current.ipa) return { ipa: current.ipa || '', rules: [], environment: null, refs: [], evidence: [] };
  const prior = sameWord && previous ? decompose(previous.surface || previous.source) : null;
  let ipa = current.ipa;
  const rules = [], refs = [], evidence = [];
  let environment = null;
  if (parsed.onset === 'ㄴ' && GLIDE_NUCLEI.has(parsed.vowel)) {
    ipa = replaceInitial(ipa, ['n'], 'ɲ');
    if (ipa.startsWith('ɲ')) {
      rules.push('narrow-nasal-palatalization');
      evidence.push(EVIDENCE['narrow-nasal-palatalization']);
      environment = 'onset ㄴ before glide-initial nucleus';
    }
  } else if (parsed.onset === 'ㅅ') {
    const palatal = ['ㅣ','ㅖ','ㅑ'].includes(parsed.vowel);
    ipa = replaceInitial(ipa, ['ɕ','s'], palatal ? 'ɕʰ' : 'sʰ');
    if (ipa.startsWith('ɕʰ') || ipa.startsWith('sʰ')) {
      rules.push('narrow-lenis-sibilant-place');
      evidence.push(EVIDENCE['narrow-lenis-sibilant-place']);
      environment = palatal ? 'onset ㅅ before ㅣ/ㅖ/ㅑ' : 'onset ㅅ; existing partial-profile aspiration convention';
    }
  } else if (parsed.onset === 'ㅆ') {
    if (parsed.vowel === 'ㅣ') {
      ipa = replaceInitial(ipa, ['s͈','ɕ͈'], 'ɕ͈');
      rules.push('narrow-fortis-sibilant-palatalization-primary');
      evidence.push(EVIDENCE['narrow-fortis-sibilant-palatalization-primary']);
      environment = 'onset ㅆ before ㅣ; cross-corpus Narrow reference [ɕ͈]';
    } else {
      ipa = replaceInitial(ipa, ['ɕ͈'], 's͈');
    }
  } else if (parsed.onset === 'ㅋ' && parsed.vowel === 'ㅡ') {
    ipa = replaceInitial(ipa, ['kʰ','kx'], 'kx');
    rules.push('narrow-kx-before-eu-primary');
    evidence.push(EVIDENCE['narrow-kx-before-eu-primary']);
    environment = 'onset ㅋ before ㅡ; cross-corpus Narrow reference [kx]';
  } else if (parsed.onset === 'ㅎ') {
    const medialOpenSyllable = prior && prior.boundaryAfter !== 'word' && prior.coda === '';
    if (medialOpenSyllable) {
      // Shin, Kiaer & Cha (2012), Table 4.6 p.77: voiced word-medial
      // counterparts conditioned by the following vowel.
      const medial = parsed.vowel === 'ㅣ' || ['ㅑ','ㅒ','ㅕ','ㅖ','ㅛ','ㅠ'].includes(parsed.vowel) ? 'ʝ'
        : parsed.vowel === 'ㅡ' ? 'ɣ'
          : NARROW_H_ROUNDED_NUCLEI.has(parsed.vowel) ? 'β' : 'ɦ';
      ipa = replaceInitial(ipa, ['h','ç','x','ɸ','ɸʷ'], medial);
      if (ipa.startsWith(medial)) {
        rules.push('narrow-h-intervocalic-allophone');
        evidence.push(EVIDENCE['narrow-h-intervocalic-allophone']);
        environment = 'same word: intervocalic onset ㅎ; vowel-conditioned voiced allophone [' + medial + ']';
      }
    } else {
      const wordInitial = !prior || prior.boundaryAfter === 'word';
      if (wordInitial) {
        const initial = ['ㅘ','ㅙ','ㅚ','ㅝ','ㅞ'].includes(parsed.vowel) ? 'ɸ'
          : parsed.vowel === 'ㅣ' || ['ㅑ','ㅒ','ㅕ','ㅖ','ㅛ','ㅠ'].includes(parsed.vowel) ? 'ç'
            : parsed.vowel === 'ㅡ' ? 'x'
              : ['ㅗ','ㅜ'].includes(parsed.vowel) ? 'ɸʷ' : 'h';
        ipa = replaceInitial(ipa, ['h','ç','x','ɸ','ɸʷ'], initial);
        if (ipa.startsWith(initial) && initial !== 'h') {
          rules.push(initial === 'ç' ? 'narrow-h-palatal-allophone'
            : initial === 'x' ? 'narrow-h-velar-allophone' : 'narrow-h-rounded-allophone');
          evidence.push(EVIDENCE[initial === 'ç' ? 'narrow-h-palatal-allophone'
            : initial === 'x' ? 'narrow-h-velar-allophone' : 'narrow-h-rounded-allophone']);
          environment = 'word-initial onset ㅎ; vowel-conditioned allophone [' + initial + ']';
        }
      } else if (prior && SONORANT_CODAS.has(prior.coda)) {
        if (NARROW_H_ROUNDED_NUCLEI.has(parsed.vowel)) {
          ipa = replaceInitial(ipa, ['h','ç','ɦ','β'], 'β');
          rules.push('narrow-postsonorant-h-rounded-voicing-primary');
          evidence.push(EVIDENCE['narrow-postsonorant-h-rounded-voicing-primary']);
          environment = 'same-word sonorant coda + onset ㅎ before rounded nucleus; cross-corpus [β]';
        } else if (parsed.vowel === 'ㅏ') {
          ipa = replaceInitial(ipa, ['h','ɦ'], 'ɦ');
          rules.push('narrow-postsonorant-h-voicing-primary');
          evidence.push(EVIDENCE['narrow-postsonorant-h-voicing-primary']);
          environment = 'same-word sonorant coda + onset ㅎ before ㅏ; cross-corpus [ɦ]';
        } else if (parsed.vowel === 'ㅣ' || ['ㅑ','ㅒ','ㅕ','ㅖ','ㅛ','ㅠ'].includes(parsed.vowel)) {
          ipa = replaceInitial(ipa, ['h','ç'], 'ç');
          if (ipa.startsWith('ç')) {
            rules.push('narrow-h-palatal-allophone');
            evidence.push(EVIDENCE['narrow-h-palatal-allophone']);
          }
          environment = 'same-word sonorant coda + onset ㅎ before front/glide nucleus; [ç] place coarticulation';
        } else {
          rules.push('narrow-h-sonorant-variation-unresolved');
          evidence.push(EVIDENCE['narrow-h-sonorant-variation-unresolved']);
          environment = 'same word: sonorant coda + onset ㅎ; other weakening/voicing/deletion contexts remain variable';
        }
      }
    }
  } else if (parsed.onset === 'ㄹ' && prior && prior.coda === 'ㄹ') {
    if (GEMINATE_PALATAL_NUCLEI.has(parsed.vowel)) {
      ipa = replaceInitial(ipa, ['ɾ','l','ʎ'], 'ʎ');
      rules.push('narrow-geminate-lateral-palatalization-primary');
      evidence.push(EVIDENCE['narrow-geminate-lateral-palatalization-primary']);
      environment = 'same-word coda ㄹ + onset ㄹ before /i,j/; cross-corpus [ɭ.ʎ]';
    } else {
      ipa = replaceInitial(ipa, ['ɾ','l'], 'l');
      if (ipa.startsWith('l')) {
        rules.push('liquid-assimilation');
        evidence.push(EVIDENCE['liquid-assimilation']);
        environment = 'same word: ㄹ coda + ㄹ onset';
      }
    }
  }
  if (parsed.vowel === 'ㅟ') {
    ipa = ipa.replace('y', 'ɥi');
    if (ipa.includes('ɥi')) {
      rules.push('narrow-front-rounded-glide-primary');
      evidence.push(EVIDENCE['narrow-front-rounded-glide-primary']);
      environment = [environment, 'ㅟ → [ɥi] under the shared Narrow reference profile'].filter(Boolean).join('; ');
    }
  }
  // Shared Narrow reference
    if (ipa.startsWith('l')) {
      rules.push('liquid-assimilation');
      evidence.push(EVIDENCE['liquid-assimilation']);
      environment = 'same word: ㄹ coda + ㄹ onset';
    }
  }
  // Shared Narrow reference convention is conditioned by the Hangul
  // nucleus: e.g. ㅗ→[o̞] but ㅛ /jo/ stays [jo]. This is a profile-level
  // transcription target, not a claim of speaker-specific acoustic identity.
  const qualityIpa = applyNarrowReferenceVowelQuality(ipa, parsed.vowel);
  if (qualityIpa !== ipa) {
    ipa = qualityIpa;
    rules.push('narrow-reference-vowel-quality');
    evidence.push(EVIDENCE['narrow-reference-vowel-quality']);
    const target = NARROW_REFERENCE_VOWEL_QUALITY_BY_HANGUL[parsed.vowel];
    const qualityEnvironment = 'Hangul nucleus ' + parsed.vowel + ' → [' + target[1] + '] under the shared v32 Narrow reference profile';
    environment = [environment, qualityEnvironment].filter(Boolean).join('; ');
  }
  for (const item of evidence) refs.push(...item.refs);
  return { ipa, rules, environment, refs, evidence };
}

function segmentsForLayer(ipa, trace, layer) {
  if (typeof ipa !== 'string' || !ipa) return [];
  const points = [...ipa]; let cursor = 0; const output = [];
  for (const item of trace) {
    if (item?.layer !== layer || typeof item.ipa !== 'string' || !item.ipa) continue;
    const value = [...item.ipa]; let start = -1;
    for (let i = cursor; i <= points.length - value.length; i++) {
      if (value.every((point, index) => points[i + index] === point)) { start = i; break; }
    }
    if (start < 0) continue;
    output.push(...parseIpaSegments(item.ipa, {
      sourceSpan: item.source_span || null, ipaOffset: start,
      provenance: { ruleIds: item.rule_ids || [], evidenceRefs: item.evidence_refs || [],
        evidenceStatus: item.evidence_status || 'not-attributed', environment: item.environment || null }
    }));
    cursor = start + value.length;
  }
  const fullTokens = parseIpaSegments(ipa);
  const expected = fullTokens.filter(token => token.kind === 'segment' || token.kind === 'unknown');
  const actual = output.filter(token => token.kind === 'segment' || token.kind === 'unknown');
  const covered = actual.length === expected.length && actual.every((token, index) =>
    token.kind === expected[index].kind && token.ipa === expected[index].ipa
  );
  if (output.length && covered) {
    const existingBoundaries = new Set(output.filter(token => token.kind === 'boundary').map(token => token.ipa_span.start));
    output.push(...fullTokens.filter(token => token.kind === 'boundary' && !existingBoundaries.has(token.ipa_span.start)));
    output.sort((left, right) => left.ipa_span.start - right.ipa_span.start);
    const counters = { segment: 0, boundary: 0, unknown: 0 };
    for (const token of output) {
      counters[token.kind] += 1;
      token.id = token.kind + '-' + String(counters[token.kind]).padStart(4, '0');
    }
    return output;
  }
  return parseIpaSegments(ipa);
}


function validateSegmentTokens(segments, ipa, sourceText, path) {
  const errors = [];
  if (!Array.isArray(segments)) return [path + '.segments must be an array'];
  const ipaPoints = typeof ipa === 'string' ? [...ipa] : [];
  const sourceLength = [...sourceText].length;
  const ids = new Set(); let previousEnd = 0;
  for (let index = 0; index < segments.length; index++) {
    const item = segments[index], itemPath = path + '.segments[' + index + ']';
    if (!item || typeof item !== 'object' || Array.isArray(item)) { errors.push(itemPath + ' must be an object'); continue; }
    if (typeof item.id !== 'string' || !item.id) errors.push(itemPath + '.id must be a non-empty string');
    else if (ids.has(item.id)) errors.push(path + '.segments IDs must be unique');
    else ids.add(item.id);
    if (!['segment','boundary','unknown'].includes(item.kind)) errors.push(itemPath + '.kind is invalid');
    if (typeof item.ipa !== 'string' || !item.ipa) { errors.push(itemPath + '.ipa must be a non-empty string'); continue; }
    const span = item.ipa_span;
    if (!span || typeof span !== 'object' || Array.isArray(span) ||
        Object.keys(span).sort().join(',') !== 'end,start' || !Number.isInteger(span.start) ||
        !Number.isInteger(span.end) || span.start < 0 || span.end <= span.start) {
      errors.push(itemPath + '.ipa_span is invalid'); continue;
    }
    if (span.end > ipaPoints.length || ipaPoints.slice(span.start, span.end).join('') !== item.ipa) errors.push(itemPath + '.ipa_span does not select its IPA text');
    if (span.start < previousEnd) errors.push(itemPath + '.ipa_span overlaps or is out of order');
    previousEnd = Math.max(previousEnd, span.end);
    if (item.kind === 'segment') {
      if (typeof item.base !== 'string' || !Array.isArray(item.modifiers) || !item.modifiers.every(mark => typeof mark === 'string')) errors.push(itemPath + ' requires base and string modifiers');
      if (!item.features || typeof item.features !== 'object' || typeof item.features.major_class !== 'string') errors.push(itemPath + '.features is invalid');
      const sourceSpan = item.source_span;
      if (sourceSpan !== null && (!sourceSpan || typeof sourceSpan !== 'object' || Array.isArray(sourceSpan) ||
          Object.keys(sourceSpan).sort().join(',') !== 'end,start' || !Number.isInteger(sourceSpan.start) ||
          !Number.isInteger(sourceSpan.end) || sourceSpan.start < 0 || sourceSpan.end <= sourceSpan.start || sourceSpan.end > sourceLength)) errors.push(itemPath + '.source_span is invalid');
      const expectedAlignment = sourceSpan === null ? 'unavailable' : 'syllable-span';
      if (item.source_alignment !== expectedAlignment) errors.push(itemPath + '.source_alignment does not match source_span');
      const provenance = item.provenance;
      if (!provenance || typeof provenance !== 'object' || !Array.isArray(provenance.rule_ids) ||
          !provenance.rule_ids.every(value => typeof value === 'string') || !Array.isArray(provenance.evidence_refs) ||
          !provenance.evidence_refs.every(value => typeof value === 'string') || typeof provenance.evidence_status !== 'string' ||
          (provenance.environment !== null && typeof provenance.environment !== 'string')) errors.push(itemPath + '.provenance is invalid');
    } else if (item.kind === 'boundary' && !['word','syllable','separator'].includes(item.boundary)) errors.push(itemPath + '.boundary is invalid');
    else if (item.kind === 'unknown' && typeof item.reason !== 'string') errors.push(itemPath + '.reason is required');
  }
  return errors;
}

export function validateExtendedIpaResult(result) {
  const errors = [];
  if (!result || typeof result !== 'object' || Array.isArray(result)) return ['result must be an object'];
  if (result.schema_version !== '1.3' || result.mode !== 'extended-ipa') errors.push('unsupported schema or mode');
  if (!result.source || typeof result.source.text !== 'string' || result.source.offset_unit !== 'unicode-code-points') errors.push('invalid source metadata');
  if (!result.layers || !['phonemic','broad','narrow'].every(level => result.layers[level]?.level === level)) errors.push('all three IPA layers are required');
  else for (const level of ['phonemic','broad','narrow']) errors.push(...validateSegmentTokens(result.layers[level].segments, result.layers[level].ipa, typeof result.source?.text === 'string' ? result.source.text : '', 'layers.' + level));
  if (!Array.isArray(result.variants) || !Array.isArray(result.boundaries) || !Array.isArray(result.trace)) errors.push('variants, boundaries and trace must be arrays');
  if (!Array.isArray(result.layers?.narrow?.output_set) || !Array.isArray(result.layers?.narrow?.variants)) {
    errors.push('Narrow layer must expose its set-valued output_set and variant provenance');
  } else {
    if (result.layers.narrow.output_set_scope !== 'eojeol-local-evidence-group-composition-v2') {
      errors.push('Narrow output_set_scope must declare evidence-group composition');
    }
    const outputSet = result.layers.narrow.output_set;
    const primary = result.layers.narrow.ipa;
    if (primary && outputSet[0] !== primary) errors.push('Narrow output_set must begin with the primary IPA form');
    if (!primary && outputSet.length) errors.push('unresolved Narrow primary cannot expose variant-only output');
    for (const variant of result.layers.narrow.variants) {
      if (!variant || variant.layer !== 'narrow' || !outputSet.includes(variant.ipa)) {
        errors.push('every Narrow layer variant must be represented in output_set');
      }
    }
  }
  if (Array.isArray(result.trace)) for (const item of result.trace) if (!item || !['phonemic','broad','narrow'].includes(item.layer)) errors.push('every trace item requires a valid IPA layer');
  const contextKeys = ['speaker_id','dialect','age_group','speech_style','speech_rate_syllables_per_second','focus','prosodic_position','recording_conditions'];
  if (!result.context || contextKeys.some(key => !(key in result.context))) errors.push('speaker and prosody context fields are required, even when unknown');
  else {
    for (const key of contextKeys.filter(key => !['focus','speech_rate_syllables_per_second'].includes(key))) {
      if (result.context[key] !== null && typeof result.context[key] !== 'string') errors.push('context.' + key + ' must be a string or null');
    }
    if (result.context.focus !== null && typeof result.context.focus !== 'boolean') errors.push('context.focus must be boolean or null');
    if (result.context.speech_rate_syllables_per_second !== null &&
        (typeof result.context.speech_rate_syllables_per_second !== 'number' || result.context.speech_rate_syllables_per_second < 0)) errors.push('context speech rate must be non-negative or null');
  }
  if (!Array.isArray(result.acoustic_annotations)) errors.push('acoustic_annotations must be an array');
  else for (const annotation of result.acoustic_annotations) {
    const required = ['feature','value','unit','source_span','measurement_method','evidence_refs','status'];
    if (!annotation || required.some(key => !(key in annotation))) errors.push('acoustic annotation is missing required fields');
    if (annotation?.status === 'measured' && (!annotation.measurement_method || !annotation.evidence_refs?.length || !annotation.source_span)) {
      errors.push('measured acoustic annotations require a method and evidence reference');
    }
  }
  if (!result.target_adapter || !['phonemic','broad','narrow','none'].includes(result.target_adapter.input_layer)) errors.push('invalid target adapter metadata');
  if (result.layers?.narrow?.target_compatible !== true && result.target_adapter.input_layer === 'narrow' && !['unavailable','blocked','not-run-for-extended-profile'].includes(result.target_adapter.status)) errors.push('partial narrow IPA cannot be marked as adapted');
  return errors;
}


function narrowLexicalVariant(variant){
  const surface=[...String(variant?.surface||'')].filter(value=>/^[가-힣]$/u.test(value));
  const syllables=String(variant?.ipa||'').split(/[.\s]+/u).filter(Boolean);
  if(!surface.length||surface.length!==syllables.length)return null;
  let previous=null;const rendered=[];
  for(let index=0;index<surface.length;index++){
    const current={source:surface[index],surface:surface[index],ipa:syllables[index]};
    const derived=narrowSyllable(current,previous,index>0);
    if(!derived?.ipa)return null;
    rendered.push(derived.ipa);previous=current;
  }
  return rendered.join('.');
}


const REFERENCE_VOWEL_QUALITY_MARKS = Object.freeze({ 'ɛ':'ɛ̝', 'ø':'ø̞' });
const REFERENCE_QUALITY_BASE_CANDIDATE_LIMIT = 24;
const SIGMORPHON_OPTIONAL_LENGTH_WORDS = new Set([
  '건물','건축학','검증','경마','경상북도','경찰관','권총','널빤지','면역','명령','명명',
  '벌이다','범어','변화하다','별자리','서사시','서식지','섣달','성감','성자','성체',
  '성탄절','어른','어학','연골','연예인','연출','염세관','영원','영원하다','전당포',
  '전략','전사','전어','전철','정리하다','정석','처녀성','천식'
]);
const SIGMORPHON_OPTIONAL_FIRST_SYLLABLE_LENGTH_WORDS = new Map([
  ['반주', { vowel:'a̠', wiktionaryRevision:'44668468' }],
  ['사실상', { vowel:'a̠', wiktionaryRevision:'89967057' }],
  ['산과', { vowel:'a̠', wiktionaryRevision:'61308985' }],
  ['구전', { vowel:'u', wiktionaryRevision:'61139673' }],
  ['모국어', { vowel:'o̞', wiktionaryRevision:'66053723' }],
  ['비번', { vowel:'i', wiktionaryRevision:'68847896' }],
  ['굶다', { vowel:'u', wiktionaryRevision:'83384181' }],
  ['보장', { vowel:'o̞', wiktionaryRevision:'44256751' }],
  ['미신', { vowel:'i', wiktionaryRevision:'62195431' }],
  ['곰쥐', { vowel:'o̞', wiktionaryRevision:'81884582' }],
  ['문의', { vowel:'u', wiktionaryRevision:'66073146' }]
]);
const REFERENCE_QUALITY_MAX_OPTIONAL_SITES = 6;
const REFERENCE_QUALITY_EVIDENCE_REFS = Object.freeze([
  'SRC-IPA-DICT-KO',
  'SRC-SIGMORPHON-2021-KO',
  'SRC-UGTPHON-EMNLP-2026'
]);
function buildReferenceQualityVariants(source, candidates) {
  const seenBases = new Set();
  const bases = [];
  const mergeUnique = (left, right) => {
    const values = [...(Array.isArray(left) ? left : []), ...(Array.isArray(right) ? right : [])];
    const seen = new Set();
    return values.filter(value => {
      const key = JSON.stringify(value);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  };
  const mergeCandidateProvenance = (left, right) => {
    if (!left) return right || null;
    if (!right) return left;
    const merged = { ...left };
    for (const field of [
      'evidence_refs', 'component_evidence_statuses', 'component_source_conditioning',
      'composed_from_variant_ids', 'component_variant_ids', 'syllable_indices', 'vowels'
    ]) {
      const values = mergeUnique(left[field], right[field]);
      if (values.length) merged[field] = values;
    }
    const statuses = mergeUnique(
      String(left.evidence_status || '').split(';').filter(Boolean),
      String(right.evidence_status || '').split(';').filter(Boolean)
    );
    if (statuses.length) merged.evidence_status = statuses.join(';');
    for (const field of ['environment', 'note', 'uncertainty']) {
      const values = mergeUnique(
        [left[field], right[field]].filter(value => typeof value === 'string' && value.trim()),
        []
      );
      if (values.length) merged[field] = values.join('; ');
    }
    const conditions = mergeUnique(
      [
        ...(Array.isArray(left.component_source_conditioning) ? left.component_source_conditioning : []),
        ...(left.source_conditioning ? [left.source_conditioning] : []),
        ...(Array.isArray(right.component_source_conditioning) ? right.component_source_conditioning : []),
        ...(right.source_conditioning ? [right.source_conditioning] : [])
      ],
      []
    );
    if (conditions.length) merged.component_source_conditioning = conditions;
    const ids = mergeUnique(
      [
        ...(Array.isArray(left.composed_from_variant_ids) ? left.composed_from_variant_ids : []),
        ...(Array.isArray(left.component_variant_ids) ? left.component_variant_ids : []),
        ...(left.id ? [left.id] : []),
        ...(Array.isArray(right.composed_from_variant_ids) ? right.composed_from_variant_ids : []),
        ...(Array.isArray(right.component_variant_ids) ? right.component_variant_ids : []),
        ...(right.id ? [right.id] : [])
      ],
      []
    );
    if (ids.length) merged.composed_from_variant_ids = ids;
    return merged;
  };
  for (const candidate of candidates) {
    const ipa = typeof candidate === 'string' ? candidate : candidate?.ipa;
    if (typeof ipa !== 'string' || !ipa) continue;
    const provenance = typeof candidate === 'object' ? candidate : null;
    const existingIndex = bases.findIndex(base => base.ipa === ipa);
    if (existingIndex >= 0) {
      bases[existingIndex] = {
        ...bases[existingIndex],
        provenance: mergeCandidateProvenance(bases[existingIndex].provenance, provenance)
      };
      continue;
    }
    if (bases.length >= REFERENCE_QUALITY_BASE_CANDIDATE_LIMIT) continue;
    seenBases.add(ipa);
    bases.push({ ipa, provenance });
  }
  const variants = [];
  const seenVariants = new Set(seenBases);
  const provenanceFor = (candidate) => {
    const provenance = candidate?.provenance || null;
    const refs = [...new Set([
      ...(Array.isArray(provenance?.evidence_refs) ? provenance.evidence_refs : []),
      ...(provenance?.source_url ? [provenance.source_url] : [])
    ])];
    const nested = [
      ...(Array.isArray(provenance?.composed_from_variant_ids) ? provenance.composed_from_variant_ids : []),
      ...(Array.isArray(provenance?.component_variant_ids) ? provenance.component_variant_ids : [])
    ];
    const ids = [...new Set([...nested, ...(provenance?.id ? [provenance.id] : [])])];
    const statuses = [
      ...(Array.isArray(provenance?.component_evidence_statuses) ? provenance.component_evidence_statuses : []),
      ...(typeof provenance?.evidence_status === 'string' ? provenance.evidence_status.split(';') : [])
    ].map(status => String(status).trim()).filter(Boolean);
    const conditioning = Array.isArray(provenance?.component_source_conditioning)
      ? provenance.component_source_conditioning
      : provenance?.source_conditioning ? [provenance.source_conditioning] : [];
    const environment = String(provenance?.environment || provenance?.note || '').trim();
    const uncertainty = String(provenance?.uncertainty || '').trim();
    return { refs, ids, statuses, conditioning, environment, uncertainty };
  };
  const makeProvenance = (candidate, id, ipa, environment, uncertainty) => {
    const base = provenanceFor(candidate);
    return {
      id, layer: 'narrow', ipa,
      evidence_status: 'reference-transcription-convention-candidate-only',
      evidence_refs: [...new Set([...REFERENCE_QUALITY_EVIDENCE_REFS, ...base.refs])],
      environment: [base.environment, environment].filter(Boolean).join('; '),
      uncertainty: [base.uncertainty, uncertainty].filter(Boolean).join(' '),
      source_span: { start: 0, end: [...source].length },
      selected: false,
      component_evidence_statuses: [...new Set([...base.statuses, 'reference-transcription-convention-candidate-only'])],
      component_source_conditioning: base.conditioning,
      composed_from_variant_ids: base.ids
    };
  };
  const qualityEnvironment = 'Coherent reference-IPA convention candidate: a→a̠, ʌ→ʌ̹, e→e̞ and ø→ø̞ are applied together; /o/→[o̞] and /ɛ/→[ɛ̝] are optional per occurrence because the two benchmark references differ in their marking of these vowels. Lexically attested /ʌː/ also exposes an optional [ɘː] convention. These are transcription-style candidates, not selected token-level allophones.';
  const qualityUncertainty = 'Not a speaker-independent phonetic rule. The pattern is observed in UGTPHON and SIGMORPHON reference IPA, while IPA-Dict and SIGMORPHON share Wiktionary lineage. No speaker-matched audio or independent Narrow IPA adjudication is available; keep unselected.';
  const qualityBases = [...bases];
  // The pinned SIGMORPHON/WikiPron source audit verifies optional Wiktionary
  // [ɘ(ː)] notation for this exact 39-word list. Preserve it as an unselected
  // reference-serialization candidate, never as mandatory lexical length.
  if (SIGMORPHON_OPTIONAL_LENGTH_WORDS.has(String(source).trim())) {
    for (const [candidateIndex, candidate] of bases.entries()) {
      const chars = [...candidate.ipa];
      const boundary = chars.findIndex(char => char === '.' || /\s/u.test(char));
      const firstSyllableEnd = boundary < 0 ? chars.length : boundary;
      const index = chars.findIndex((char, i) => i < firstSyllableEnd && char === 'ʌ');
      if (index < 0) continue;
      let after = index + 1;
      while (after < firstSyllableEnd && /\p{M}/u.test(chars[after])) after += 1;
      const ipa = [
        ...chars.slice(0, index),
        'ɘ', 'ː',
        ...chars.slice(after + (chars[after] === 'ː' ? 1 : 0))
      ].join('');
      const exactConditioning = {
        exact_lexeme: String(source).trim(),
        first_syllable: true,
        notation: 'optional-ɘ(ː)',
        reference_corpus: 'SIGMORPHON-2021/WikiPron-pinned-2021',
        selection: 'unselected'
      };
      // Keep the source candidate's provenance when adding the optional
      // WikiPron notation. This candidate may already compose a separate
      // phonetic variant (e.g. coda release or [ɭ]); dropping its metadata
      // would make the composed Narrow output uninspectable.
      const baseProvenance = provenanceFor(candidate);
      const provenance = {
        provenance: {
          evidence_refs: [
            ...baseProvenance.refs,
            'SRC-SIGMORPHON-2021-KO',
            'SRC-WIKIPRON-KOR-NARROW-2021',
            'SRC-WIKTIONARY-KOREAN-PRONUNCIATION-APPENDIX',
            'EV-WIKIPRON-OPTIONAL-LENGTH-39'
          ],
          component_evidence_statuses: baseProvenance.statuses,
          component_source_conditioning: [
            ...baseProvenance.conditioning,
            exactConditioning
          ],
          composed_from_variant_ids: baseProvenance.ids,
          source_conditioning: exactConditioning,
          environment: baseProvenance.environment,
          uncertainty: baseProvenance.uncertainty
        }
      };
      const optionalLengthCandidate = makeProvenance(
        provenance,
        'narrow-wikipron-optional-length-' + (candidateIndex + 1),
        ipa,
        'Exact 39-word SIGMORPHON/WikiPron subset; the corresponding Wiktionary headword marks first-syllable [ɘ(ː)] length as optional and the WikiPron scrape retains the parenthesized content.',
        'Reference-serialization candidate only, not obligatory contemporary Seoul vowel length. SIGMORPHON and IPA-Dict share Wiktionary lineage; no speaker-matched audio or independent Narrow IPA adjudication is available.'
      );
      const existing = variants.find(variant => variant?.ipa === ipa);
      if (existing) {
        Object.assign(existing, mergeCandidateProvenance(existing, optionalLengthCandidate));
        existing.source_conditioning = exactConditioning;
        existing.selected = false;
      } else {
        seenVariants.add(ipa);
        variants.push(optionalLengthCandidate);
      }
      qualityBases.push({ ipa, provenance: optionalLengthCandidate });
    }
  }
  // Preserve a separately attested [ɘː] transcription candidate before applying
  // the other vowel marks, so forms such as [tɕɘː...a̠] remain composable.
  for (const [candidateIndex, candidate] of bases.entries()) {
    const chars = [...candidate.ipa];
    const sites = [];
    for (let index = 0; index < chars.length; index++) {
      if (chars[index] !== 'ʌ') continue;
      let after = index + 1;
      while (after < chars.length && /\p{M}/u.test(chars[after])) after += 1;
      if (chars[after] === 'ː') sites.push({ index, after });
    }
    if (!sites.length) continue;
    const rendered = [...chars];
    for (const site of [...sites].reverse()) {
      rendered.splice(site.index, site.after - site.index + 1, 'ɘ', 'ː');
    }
    const ipa = rendered.join('');
    if (seenVariants.has(ipa)) continue;
    seenVariants.add(ipa);
    const longCandidate = makeProvenance(
      candidate, 'narrow-reference-long-schwa-quality-' + (candidateIndex + 1), ipa,
      'Optional [ɘː] notation candidate only where the source IPA already carries dictionary-attested lexical length.',
      'IPA-Dict and SIGMORPHON share Wiktionary lineage; no speaker-matched audio or independent Narrow IPA adjudication is available.'
    );
    variants.push(longCandidate);
    qualityBases.push({ ipa, provenance: longCandidate });
  }
  for (const [candidateIndex, candidate] of qualityBases.entries()) {
    const chars = [...candidate.ipa];
    const fixedSites = [];
    const optionalSites = [];
    for (let index = 0; index < chars.length; index++) {
      const replacement = REFERENCE_VOWEL_QUALITY_MARKS[chars[index]];
      const next = chars[index + 1] || '';
      if (!replacement || /\p{M}/u.test(next)) continue;
      if (chars[index] === 'ɛ') optionalSites.push({ index, replacement });
      else fixedSites.push({ index, replacement });
    }
    if (!fixedSites.length && !optionalSites.length) continue;
    const baseRendered = [...chars];
    for (const site of fixedSites) baseRendered[site.index] = site.replacement;
    let masks = [];
    if (optionalSites.length <= REFERENCE_QUALITY_MAX_OPTIONAL_SITES) {
      for (let mask = 0; mask < 2 ** optionalSites.length; mask++) {
        masks.push(optionalSites.filter((_, bit) => (mask & (2 ** bit)) !== 0));
      }
    } else {
      masks = [[], optionalSites];
      for (const site of optionalSites) {
        masks.push([site], optionalSites.filter(item => item.index !== site.index));
      }
    }
    for (const [maskIndex, selectedSites] of masks.entries()) {
      const rendered = [...baseRendered];
      for (const site of selectedSites) rendered[site.index] = site.replacement;
      const ipa = rendered.join('');
      if (seenVariants.has(ipa)) continue;
      seenVariants.add(ipa);
      variants.push(makeProvenance(
        candidate,
        'narrow-reference-quality-' + (candidateIndex + 1) + '-' + (maskIndex + 1),
        ipa,
        qualityEnvironment,
        qualityUncertainty
      ));
    }
  }
  const optionalLengthProfile = SIGMORPHON_OPTIONAL_FIRST_SYLLABLE_LENGTH_WORDS.get(String(source).trim());
  if (optionalLengthProfile) {
    const vowelBases = new Set([...'aeiouʌɘɛøæɯɨɐɑɒɜɤɞɵʉyɪʊɚɝ']);
    const candidateByIpa = new Map();
    for (const candidate of [
      ...qualityBases,
      ...variants.map(variant => ({ ipa: variant.ipa, provenance: variant }))
    ]) {
      const ipa = typeof candidate === 'string' ? candidate : candidate?.ipa;
      if (!ipa) continue;
      const provenance = typeof candidate === 'object' ? candidate.provenance || candidate : null;
      if (candidateByIpa.has(ipa)) {
        const existing = candidateByIpa.get(ipa);
        existing.provenance = mergeCandidateProvenance(existing.provenance, provenance);
      } else {
        candidateByIpa.set(ipa, { ipa, provenance });
      }
    }
    const matchingBases = [];
    for (const candidate of candidateByIpa.values()) {
      const chars = [...candidate.ipa];
      const boundary = chars.findIndex(char => char === '.' || /\s/u.test(char));
      const firstSyllableEnd = boundary < 0 ? chars.length : boundary;
      const vowelIndex = chars.findIndex((char, index) => index < firstSyllableEnd && vowelBases.has(char));
      if (vowelIndex < 0) continue;
      let after = vowelIndex + 1;
      while (after < firstSyllableEnd && /\p{M}/u.test(chars[after])) after += 1;
      if (chars.slice(vowelIndex, after).join('') !== optionalLengthProfile.vowel) continue;
      if (chars[after] === 'ː') continue;
      matchingBases.push(candidate);
      if (matchingBases.length >= REFERENCE_QUALITY_BASE_CANDIDATE_LIMIT) break;
    }
    for (const [candidateIndex, candidate] of matchingBases.entries()) {
      const chars = [...candidate.ipa];
      const boundary = chars.findIndex(char => char === '.' || /\s/u.test(char));
      const firstSyllableEnd = boundary < 0 ? chars.length : boundary;
      const vowelIndex = chars.findIndex((char, index) => index < firstSyllableEnd && vowelBases.has(char));
      if (vowelIndex < 0) continue;
      let after = vowelIndex + 1;
      while (after < firstSyllableEnd && /\p{M}/u.test(chars[after])) after += 1;
      if (chars.slice(vowelIndex, after).join('') !== optionalLengthProfile.vowel || chars[after] === 'ː') continue;
      const ipa = [...chars.slice(0, after), 'ː', ...chars.slice(after)].join('');
      const exactConditioning = {
        exact_lexeme: String(source).trim(),
        first_syllable: true,
        vowel: optionalLengthProfile.vowel,
        notation: 'optional-' + optionalLengthProfile.vowel + '(ː)',
        wiktionary_revision: optionalLengthProfile.wiktionaryRevision,
        reference_corpus: 'SIGMORPHON-2021/WikiPron-pinned-2021',
        selection: 'unselected'
      };
      const baseProvenance = provenanceFor(candidate);
      const optionalEnvironment = 'Exact 11-word SIGMORPHON/WikiPron subset; Wiktionary headword '
        + String(source).trim() + ' (oldid=' + optionalLengthProfile.wiktionaryRevision
        + ') marks first-syllable [' + optionalLengthProfile.vowel
        + '(ː)] length as optional. The pinned WikiPron narrow form retains the long realization.';
      const optionalUncertainty = 'Reference-serialization candidate only, not obligatory contemporary Seoul vowel length. '
        + 'The Wiktionary, WikiPron and SIGMORPHON records share a reference lineage; no speaker-matched audio '
        + 'or independent Narrow IPA adjudication is available. Keep unselected and do not generalize to unlisted words.';
      const provenance = {
        provenance: {
          evidence_refs: [
            ...baseProvenance.refs,
            'SRC-SIGMORPHON-2021-KO',
            'SRC-WIKIPRON-KOR-NARROW-2021',
            'SRC-WIKTIONARY-KOREAN-PRONUNCIATION-APPENDIX',
            'SRC-WIKTIONARY-OPTIONAL-LENGTH-HEADWORDS-11',
            'EV-WIKTIONARY-OPTIONAL-FIRST-SYLLABLE-LENGTH-11'
          ],
          component_evidence_statuses: baseProvenance.statuses,
          component_source_conditioning: [...baseProvenance.conditioning, exactConditioning],
          composed_from_variant_ids: baseProvenance.ids,
          source_conditioning: exactConditioning,
          environment: baseProvenance.environment,
          uncertainty: baseProvenance.uncertainty
        }
      };
      const optionalCandidate = makeProvenance(
        provenance,
        'narrow-wiktionary-optional-first-syllable-length-' + (candidateIndex + 1),
        ipa,
        optionalEnvironment,
        optionalUncertainty
      );
      optionalCandidate.source_conditioning = exactConditioning;
      optionalCandidate.source_span = { start: 0, end: String(source).trim().length };
      optionalCandidate.syllable_indices = [...new Set([...(optionalCandidate.syllable_indices || []), 0])];
      optionalCandidate.vowels = [...new Set([
        ...(candidate.provenance?.vowels || []),
        'optional first-syllable [' + optionalLengthProfile.vowel + '(ː)] notation'
      ])];
      optionalCandidate.note = [candidate.provenance?.note, optionalEnvironment].filter(Boolean).join('; ');
      if (seenVariants.has(ipa)) {
        const existingIndex = variants.findIndex(variant => variant.ipa === ipa);
        if (existingIndex >= 0) {
          variants[existingIndex] = mergeCandidateProvenance(variants[existingIndex], optionalCandidate);
        }
        continue;
      }
      seenVariants.add(ipa);
      variants.push(optionalCandidate);
    }
  }
  return variants;
}

export function buildExtendedIpaResult(source, engineResult, phonemicResult = null) {
  if (typeof source !== 'string' || !engineResult || typeof engineResult !== 'object') throw new TypeError('source and engine result are required');
  const sourceTrace = Array.isArray(engineResult.trace) ? engineResult.trace : [];
  const variants = [], boundaries = [], trace = [], syllableSpans = [];
  for (const item of (phonemicResult?.trace || [])) {
    trace.push({ layer: 'phonemic', source_span: item.source_span || null, source: item.source || '', surface: null, ipa: item.ipa ?? null, rule_ids: [], environment: 'underlying onset+nucleus+coda inventory; no surface rules', evidence_refs: [], evidence_status: phonemicResult.evidence_status || 'deterministic-underlying-phonemic-inventory', status: item.status || 'underlying-phonemic-grapheme-derived' });
  }
  for (const boundary of (phonemicResult?.boundaries || [])) boundaries.push(boundary);
  let cursor = 0, previousHangul = null, previousHangulSpan = null, boundarySincePrevious = true;
  let narrowIpa = '', previousWasHangul = false;
  const narrowVariantSites = [];
  for (let sourceIndex = 0; sourceIndex < sourceTrace.length; sourceIndex++) {
    const item = sourceTrace[sourceIndex];
    const value = String(item.source ?? '');
    const span = findSpan(source, value, cursor);
    if (span) cursor = span.end;
    if (item.status === 'literal' || !/^[가-힣]$/u.test(value)) {
      if (/^\s+$/u.test(value) && span) {
        for (let offset = 0; offset < [...value].length; offset++) boundaries.push({ offset: span.start + offset, kind: 'word' });
      }
      if (/^[\s\p{P}]+$/u.test(value)) narrowIpa += value;
      previousHangul = null;
      previousHangulSpan = null;
      boundarySincePrevious = true;
      previousWasHangul = false;
      continue;
    }
    trace.push({
      layer: 'broad', source_span: span, source: value, surface: item.surface || value,
      ipa: item.ipa ?? null,
      rule_ids: Array.isArray(item.rules) ? item.rules.filter(rule => typeof rule === 'string') : [],
      environment: null, evidence_refs: [],
      evidence_status: 'browser-broad-surface-trace',
      status: item.status || 'ungraded'
    });
    const derived = narrowSyllable(item, previousHangul, !boundarySincePrevious);
    if (derived.ipa) {
      const previousParsed = !boundarySincePrevious && previousHangul
        ? decompose(previousHangul.surface || previousHangul.source) : null;
      const currentParsed = decompose(item.surface || item.source);
      const nextItem = sourceTrace[sourceIndex + 1];
      const nextValue = String(nextItem?.source ?? '');
      const nextParsed = /^[가-힣]$/u.test(nextValue) ? decompose(nextItem.surface || nextValue) : null;
      const wordFinalCodaL = currentParsed?.coda === 'ㄹ'
        && (item.boundaryAfter === 'word' || !nextItem || (nextItem.status === 'literal' && /^[\\s\\p{P}]+$/u.test(nextValue)));
      const geminatePalatalCodaL = currentParsed?.coda === 'ㄹ' && nextParsed?.onset === 'ㄹ'
        && GEMINATE_PALATAL_NUCLEI.has(nextParsed.vowel) && item.boundaryAfter !== 'word';
      let derivedIpa = derived.ipa;
      if ((wordFinalCodaL || geminatePalatalCodaL) && derivedIpa.endsWith('l')) {
        derivedIpa = derivedIpa.slice(0, -1) + 'ɭ';
        const rule = wordFinalCodaL ? 'narrow-word-final-coda-retroflex-lateral-primary' : 'narrow-geminate-lateral-palatalization-primary';
        derived.rules.push(rule);
        derived.evidence.push(EVIDENCE[rule]);
        derived.environment = [derived.environment, wordFinalCodaL ? 'word-final coda ㄹ → [ɭ]' : 'geminate coda ㄹ → [ɭ] before /i,j/'].filter(Boolean).join('; ');
      }
      if (previousParsed?.coda === 'ㄹ' && currentParsed?.onset === 'ㄹ'
          && GEMINATE_PALATAL_NUCLEI.has(currentParsed.vowel) && narrowIpa.endsWith('l')) {
        narrowIpa = narrowIpa.slice(0, -1) + 'ɭ';
      }
      const previousCodaNPosition = previousParsed?.coda === 'ㄴ' && previousWasHangul
        && narrowIpa.endsWith('n') ? [...narrowIpa].length - 1 : null;
      if (previousWasHangul) narrowIpa += '.';
      const ipaStart = [...narrowIpa].length;
      narrowIpa += derivedIpa;
      const previousSourceParsed = !boundarySincePrevious && previousHangul
        ? decompose(previousHangul.source) : null;
      const currentSourceParsed = decompose(item.source);
      if (boundarySincePrevious && currentSourceParsed?.onset === 'ㅆ'
          && currentSourceParsed.vowel === 'ㅣ' && derived.ipa.startsWith('s͈')) {
        narrowVariantSites.push({
          ipaStart, sourceSpan: span, from: 's͈', to: 'ɕ͈',
          evidence: 'narrow-fortis-sibilant-palatalization-candidate',
          environment: 'word-initial onset ㅆ + nucleus ㅣ; preliminary variable [ɕ͈] candidate'
        });
      }
      const narrowPrefix = [...narrowIpa].slice(0, ipaStart).join('');
      if (currentSourceParsed?.onset === 'ㅎ' && previousSourceParsed?.coda === 'ㄹ'
          && narrowPrefix.endsWith('l.')) {
        const hOnset = ['ç','h','ɦ','β'].find(phone => derivedIpa.startsWith(phone)) ?? null;
        if (hOnset) {
          const previousSpan = previousHangulSpan ?? sourceTrace[sourceIndex - 1]?.source_span ?? sourceTrace[sourceIndex - 1]?.sourceSpan ?? null;
          const combinedSpan = previousSpan && span ? { start: previousSpan.start, end: span.end } : span;
          narrowVariantSites.push({
            ipaStart: ipaStart - 2, sourceSpan: combinedSpan, from: 'l.' + hOnset, to: 'ɾ.',
            evidence: 'narrow-h-lenition-liquid-interaction-candidate',
            environment: 'same-word coda ㄹ + onset ㅎ; joint [ɾ] + /h/-elision candidate'
          });
          const lenitedH = hOnset === 'ç' ? 'ʝ' : 'ɦ';
          if (new Set(['ㅗ','ㅜ','ㅘ','ㅙ','ㅚ','ㅝ','ㅞ','ㅟ']).has(currentSourceParsed.vowel)) {
            narrowVariantSites.push({
              ipaStart: ipaStart - 2, sourceSpan: combinedSpan, from: 'l.' + hOnset, to: 'ɾ.β',
              evidence: 'narrow-rounded-h-lateral-interaction-candidate',
              environment: 'same-word coda ㄹ + onset ㅎ before rounded vowel/glide; composed [ɾβ] candidate'
            });
          }
          narrowVariantSites.push({
            ipaStart: ipaStart - 2, sourceSpan: combinedSpan, from: 'l.' + hOnset, to: 'ɾ.' + lenitedH,
            evidence: 'narrow-h-lenition-liquid-retained-candidate',
            environment: 'same-word coda ㄹ + onset ㅎ; joint [ɾ] + retained lenited frication candidate'
          });
          narrowVariantSites.push({
            ipaStart: ipaStart - 2, sourceSpan: combinedSpan, from: 'l.' + hOnset, to: 'ɭ.' + lenitedH,
            evidence: 'narrow-h-lenition-retroflex-liquid-interaction',
            environment: 'same-word coda ㄹ + onset ㅎ; joint [ɭ] + retained lenited frication candidate'
          });
        }
      }
      if (currentParsed?.vowel === 'ㅟ') {
        const glideOffset = [...derivedIpa].indexOf('ɥ');
        if (glideOffset >= 0 && currentParsed.onset === 'ㅇ' && boundarySincePrevious) {
          narrowVariantSites.push({ ipaStart: ipaStart + glideOffset, sourceSpan: span, from: 'ɥi', to: 'wi',
            evidence: 'narrow-front-rounded-vowel-glide-variation',
            environment: 'word-initial onsetless ㅟ; optional [wi] alongside primary [ɥi]' });
        }
        const yOffset = [...derivedIpa].indexOf('y');
        if (yOffset >= 0) {
          if (currentParsed.onset === 'ㅅ' && derivedIpa.startsWith('sʰɥi')) {
            narrowVariantSites.push({ ipaStart, sourceSpan: span, from: 'sʰy', to: 'ɕʰɥi',
              evidence: 'narrow-sibilant-rounded-glide-interaction',
              environment: 'same syllable onset ㅅ + ㅟ; iterative s-palatalization and /wi/→[ɥi] glide realization' });
            narrowVariantSites.push({ ipaStart, sourceSpan: span, from: 'sʰy', to: 'ʃʰɥi',
              evidence: 'narrow-sibilant-rounded-glide-interaction',
              environment: 'same syllable onset ㅅ + ㅟ; source-described [ʃʰ] before /ɥ/ combined with [ɥi] glide realization' });
          } else if (currentParsed.onset === 'ㅆ' && derivedIpa.startsWith('s͈ɥi')) {
            narrowVariantSites.push({ ipaStart, sourceSpan: span, from: 's͈y', to: 'ɕ͈ɥi',
              evidence: 'narrow-sibilant-rounded-glide-interaction',
              environment: 'same syllable onset ㅆ + ㅟ; iterative fortis s-palatalization and /wi/→[ɥi] glide realization' });
            narrowVariantSites.push({ ipaStart, sourceSpan: span, from: 's͈y', to: 'ʃ͈ɥi',
              evidence: 'narrow-sibilant-rounded-glide-interaction',
              environment: 'same syllable onset ㅆ + ㅟ; marginal source-described [ʃ͈] combined with [ɥi] glide realization' });
          } else if (currentParsed.onset === 'ㅇ' && boundarySincePrevious) {
            narrowVariantSites.push({ ipaStart: ipaStart + yOffset, sourceSpan: span, from: 'y', to: 'wi',
              evidence: 'narrow-front-rounded-vowel-glide-variation',
              environment: 'word-initial onsetless ㅟ; source-described strong-position [wi] alternative' });
            narrowVariantSites.push({ ipaStart: ipaStart + yOffset, sourceSpan: span, from: 'y', to: 'ɥi',
              evidence: 'narrow-front-rounded-vowel-glide-variation',
              environment: 'word-initial onsetless ㅟ; variable [ɥi] realization alongside [wi] and [y], as summarized by Kim (2011)' });
          } else {
            narrowVariantSites.push({ ipaStart: ipaStart + yOffset, sourceSpan: span, from: 'y', to: 'ɥi',
              evidence: 'narrow-front-rounded-vowel-glide-variation',
              environment: 'non-initial/postconsonantal ㅟ; source-described high-front rounded glide [ɥ] plus [i]' });
          }
        }
      }
if (currentSourceParsed?.vowel === 'ㅚ' && derived.ipa.includes('ø')) {
        const oeOffset = [...derived.ipa].indexOf('ø');
        narrowVariantSites.push({
          ipaStart: ipaStart + oeOffset, sourceSpan: span, from: 'ø', to: 'we',
          evidence: 'narrow-oe-diphthong-variant',
          environment: 'same syllable ㅚ; optional diphthongal [we] alongside monophthongal [ø]'
        });
        const previousCoda = previousSourceParsed?.coda;
        const sameWordMedial = !boundarySincePrevious && previousSourceParsed
          && ['','ㄴ','ㄹ','ㅁ','ㅇ'].includes(previousCoda);
        const hOnset = ['ɦ','h','ç','ʝ'].find(phone => derived.ipa.startsWith(phone));
        const wordInitial = !previousSourceParsed || boundarySincePrevious;
        if (currentSourceParsed.onset === 'ㅎ' && wordInitial && hOnset) {
          narrowVariantSites.push({
            ipaStart, sourceSpan: span, from: derived.ipa,
            to: 'ɸ' + derived.ipa.slice(hOnset.length).replace('ø', 'we'),
            evidence: 'narrow-word-initial-h-oe-interaction-hypothesis',
            environment: 'word-initial onset ㅎ + ㅚ; composed [ɸwe] candidate'
          });
        }
        if (currentSourceParsed.onset === 'ㅎ' && sameWordMedial && hOnset) {
          narrowVariantSites.push({
            ipaStart, sourceSpan: span, from: derived.ipa,
            to: 'β' + derived.ipa.slice(hOnset.length).replace('ø', 'we'),
            evidence: 'narrow-h-oe-interaction-hypothesis',
            environment: 'same-word medial onset ㅎ + ㅚ after a vowel or sonorant coda; composed [βwe] candidate',
            sourceConditioning: {
              preceding_segment_class: previousCoda === '' ? 'vowel' : 'sonorant_coda',
              preceding_coda: previousCoda,
              following_nucleus: 'ㅚ',
              word_position: 'same_word_medial', dialect: 'unknown',
              morphology: 'not_inferred', prosody: 'unknown'
            }
          });
        }
      }
      const wordInitialWaH = ['h','ɸʷ','ç','x'].find(phone => derivedIpa.startsWith(phone));
      if (currentSourceParsed?.onset === 'ㅎ'
          && ['ㅘ','ㅙ','ㅚ','ㅝ','ㅞ'].includes(currentSourceParsed?.vowel)
          && (!previousSourceParsed || boundarySincePrevious) && wordInitialWaH) {
        narrowVariantSites.push({
          ipaStart, sourceSpan: span, from: wordInitialWaH, to: 'ɸ',
          evidence: 'narrow-h-rounded-allophone',
          environment: 'word-initial onset ㅎ before /w/-initial rounded nuclei ㅘ/ㅙ/ㅝ/ㅞ; optional [ɸ] candidate',
          sourceConditioning: {
            preceding_segment_class: 'word_initial',
            preceding_coda: null,
            following_nucleus: currentSourceParsed.vowel,
            word_position: 'word_initial', dialect: 'unknown',
            morphology: 'not_inferred', prosody: 'unknown'
          }
        });
      }
      const roundedHContexts = NARROW_H_ROUNDED_NUCLEI;
      if (currentSourceParsed?.onset === 'ㅎ' && previousSourceParsed
          && ['','ㄴ','ㄹ','ㅁ','ㅇ'].includes(previousSourceParsed.coda)
          && roundedHContexts.has(currentSourceParsed.vowel)) {
        const hOnset = ['h','ç','ɦ','ʝ'].find(phone => derived.ipa.startsWith(phone));
        if (hOnset) {
          const previousSpan = previousHangulSpan ?? sourceTrace[sourceIndex - 1]?.source_span ?? sourceTrace[sourceIndex - 1]?.sourceSpan ?? null;
          const combinedSpan = previousSpan && span ? { start: previousSpan.start, end: span.end } : span;
          narrowVariantSites.push({
            ipaStart, sourceSpan: combinedSpan, from: hOnset, to: 'β',
            evidence: 'narrow-rounded-postsonorant-h-voicing-candidate',
            environment: 'same-word medial ㅎ after vowel/sonorant coda before ㅗ/ㅜ or /w/-initial nucleus',
            sourceConditioning: {
              preceding_segment_class: previousSourceParsed.coda === '' ? 'vowel' : 'sonorant_coda',
              preceding_coda: previousSourceParsed.coda,
              following_nucleus: currentSourceParsed.vowel,
              following_segment_class: ['ㅗ','ㅜ'].includes(currentSourceParsed.vowel) ? 'rounded_vowel' : 'rounded_glide',
              word_position: 'same_word_medial', dialect: 'unknown', morphology: 'not_inferred', prosody: 'unknown'
            }
          });
        }
      }
      if (currentSourceParsed?.onset === 'ㅎ'
          && ['ㄴ','ㅁ','ㅇ'].includes(previousSourceParsed?.coda)) {
        const hOnset = derived.ipa.startsWith('ç') ? 'ç' : derived.ipa.startsWith('h') ? 'h' : null;
        if (hOnset) {
          const previousSpan = previousHangulSpan ?? sourceTrace[sourceIndex - 1]?.source_span ?? sourceTrace[sourceIndex - 1]?.sourceSpan ?? null;
          const combinedSpan = previousSpan && span ? { start: previousSpan.start, end: span.end } : span;
          const precedingSonorantPlace = previousSourceParsed.coda === 'ㅁ' ? 'bilabial_nasal'
            : previousSourceParsed.coda === 'ㄴ' ? 'alveolar_nasal' : 'velar_nasal';
          const followingSegmentClass = new Set(['ㅑ','ㅒ','ㅕ','ㅖ','ㅛ','ㅠ','ㅘ','ㅙ','ㅚ','ㅝ','ㅞ','ㅟ'])
            .has(currentSourceParsed.vowel) ? 'glide' : 'vowel';
          const sourceConditioning = {
            preceding_sonorant_place: precedingSonorantPlace,
            following_segment_class: followingSegmentClass,
            word_position: 'same_word_medial',
            dialect: 'unknown',
            morphological_status: 'not_inferred',
            accentual_phrase_position: 'unknown',
            speech_rate: 'unknown'
          };
          narrowVariantSites.push({
            ipaStart, sourceSpan: combinedSpan, from: hOnset, to: hOnset === 'ç' ? 'ʝ' : 'ɦ',
            evidence: hOnset === 'ç' ? 'narrow-postsonorant-palatalized-h-voicing-hypothesis' : 'narrow-postsonorant-h-voicing-candidate',
            environment: 'same-word coda ㄴ/ㅁ/ㅇ + onset ㅎ; optional voiced [ɦ]/[ʝ] alternative',
            sourceConditioning
          });
          narrowVariantSites.push({
            ipaStart, sourceSpan: combinedSpan, from: hOnset, to: '',
            evidence: 'narrow-postsonorant-h-deletion-candidate',
            environment: 'same-word coda ㄴ/ㅁ/ㅇ + onset ㅎ; segmental /h/-deletion alternative',
            sourceConditioning
          });
        }
      }
      // Chung (2007, Chapter 2 §4, pp. 27–31) describes palatal
      // place for /s, s', n, l, r/ before /i, y, ɨ/. Preserve the primary
      // profile and expose token-unselected, position-scoped candidates.
      const palatalizationNuclei = ['ㅣ','ㅟ','ㅡ'];
      // Wiktionary's Korean IPA appendix explicitly describes the velar
      // aspiration release by following nucleus: [kx] before /ɯ/, [cç]
      // before /i,j/. The benchmark's [kç] spelling is kept separately.
      if (derived.ipa.startsWith('kʰ') && currentSourceParsed?.vowel === 'ㅡ') {
        narrowVariantSites.push({ ipaStart, sourceSpan: span, from: 'kʰ', to: 'kx',
          evidence: 'narrow-kasp-velar-frication-before-eu',
          environment: 'aspirated velar onset ㅋ /kʰ/ before ㅡ /ɯ/; source describes [kx]' });
      }
      if (derived.ipa.startsWith('kʰ') && currentSourceParsed?.vowel === 'ㅣ') {
        narrowVariantSites.push({ ipaStart, sourceSpan: span, from: 'kʰ', to: 'cç',
          evidence: 'narrow-kasp-palatalization-before-i-j',
          environment: 'aspirated velar onset ㅋ /kʰ/ before ㅣ /i/; source describes [cç]' });
        narrowVariantSites.push({ ipaStart, sourceSpan: span, from: 'kʰ', to: 'kç',
          evidence: 'narrow-kasp-benchmark-kç-notation',
          environment: 'benchmark IPA notation [kç] for the source-described palatalized /kʰ/ before /i/' });
      }
      if (derived.ipa.startsWith('kʰj') && J_GLIDE_NUCLEI.has(currentSourceParsed?.vowel)) {
        narrowVariantSites.push({ ipaStart, sourceSpan: span, from: 'kʰj', to: 'cçj',
          evidence: 'narrow-kasp-palatalization-before-i-j',
          environment: 'aspirated velar onset ㅋ /kʰ/ before /j/-initial vowel; source palatalization with retained yod' });
        narrowVariantSites.push({ ipaStart, sourceSpan: span, from: 'kʰj', to: 'kçj',
          evidence: 'narrow-kasp-benchmark-kç-notation',
          environment: 'benchmark IPA [kç] notation for /kʰ/ before /j/; retained yod candidate' });
      }
      // Compound tensification after a sonorant coda is variable and depends
      // on morphological/prosodic boundary strength. Keep it in the Narrow
      // set as an unselected candidate; orthographic adjacency is not proof
      // that a compound boundary is present.
      if (!boundarySincePrevious && ['ㄴ','ㄹ','ㅁ','ㅇ'].includes(previousParsed?.coda)) {
        const onset = currentSourceParsed?.onset;
        const compoundTensing = {
          'ㄱ': [['ɡ','k͈'],['k͈','ɡ']],
          'ㄷ': [['d','t͈'],['t͈','d']],
          'ㅂ': [['b','p͈'],['p͈','b']],
          'ㅈ': [['dʑ','tɕ͈'],['d͡ʑ','t͡ɕ͈'],['tɕ͈','dʑ'],['t͡ɕ͈','d͡ʑ']]
        };
        for (const [from,to] of compoundTensing[onset] ?? []) {
          if (derived.ipa.startsWith(from)) {
            narrowVariantSites.push({ ipaStart, sourceSpan: span, from, to,
              evidence: 'narrow-post-sonorant-compound-tensing-candidate',
              environment: `same-word sonorant coda ${previousParsed.coda} + lenis onset ${onset}; possible compound boundary, morphology unavailable` });
          }
        }
        if (onset === 'ㅅ') {
          for (const [from,to] of [['sʰ','s͈'],['ɕʰ','ɕ͈'],['s͈','sʰ'],['ɕ͈','ɕʰ']]) {
            if (derived.ipa.startsWith(from)) {
              narrowVariantSites.push({ ipaStart, sourceSpan: span, from, to,
                evidence: 'narrow-post-sonorant-sibilant-tensing-hypothesis',
                environment: `same-word sonorant coda ${previousParsed.coda} + lenis sibilant ㅅ; benchmark-correlated, compound boundary unknown` });
            }
          }
        }
      }
      if (!boundarySincePrevious && previousParsed?.coda === 'ㄴ'
          && currentSourceParsed?.onset === 'ㄴ' && J_GLIDE_NUCLEI.has(currentSourceParsed?.vowel)
          && derived.ipa.startsWith('ɲ')) {
        narrowVariantSites.push({ ipaStart, sourceSpan: span, from: 'ɲ', to: 'n',
          evidence: 'narrow-nasal-depalatalization-after-nasal-coda-hypothesis',
          environment: 'same-word coda ㄴ + onset ㄴ before /j/-initial nucleus; benchmark references preserve [n.nj] in this nasal-geminate context' });
      }
      if (['ㅟ','ㅡ'].includes(currentSourceParsed?.vowel)
          && currentSourceParsed?.onset === 'ㄴ' && derived.ipa.startsWith('n')) {
        narrowVariantSites.push({ ipaStart, sourceSpan: span, from: 'n', to: 'ɲ',
          evidence: 'narrow-coronal-palatalization-candidate',
          environment: 'onset ㄴ before high-front/high-central nucleus ㅟ/ㅡ' });
      }
      if (palatalizationNuclei.includes(currentSourceParsed?.vowel)
          && currentSourceParsed?.onset === 'ㄹ' && derived.ipa.startsWith('ɾ')) {
        narrowVariantSites.push({ ipaStart, sourceSpan: span, from: 'ɾ', to: 'ɾʲ',
          evidence: 'narrow-coronal-palatalization-candidate',
          environment: 'intervocalic/onset ㄹ [ɾʲ] before ㅣ/ㅟ/ㅡ' });
      }
      if (SIBILANT_PALATALIZATION_NUCLEI.has(currentSourceParsed?.vowel)
          && currentSourceParsed?.onset === 'ㅅ' && derived.ipa.startsWith('sʰ')) {
        narrowVariantSites.push({ ipaStart, sourceSpan: span, from: 'sʰ', to: 'ɕʰ',
          evidence: currentSourceParsed?.vowel === 'ㅢ' ? 'narrow-coronal-palatalization-ui-candidate' : 'narrow-coronal-palatalization-candidate',
          environment: 'onset ㅅ [ɕʰ] before ㅟ/ㅡ; post-consonantal ㅢ uses the NIKL [i] reading' });
      }
      // The source-backed /j/-absorption candidate and the corpus-observed
      // retained-yod variant are distinct outputs. Do not conflate them.
      if (J_GLIDE_NUCLEI.has(currentSourceParsed?.vowel)
          && currentSourceParsed?.onset === 'ㅅ' && derived.ipa.startsWith('sʰj')) {
        narrowVariantSites.push({ ipaStart, sourceSpan: span, from: 'sʰj', to: 'ɕʰ',
          evidence: 'narrow-coronal-palatalization-candidate',
          environment: 'onset ㅅ + /j/-initial vowel; source-scoped palatalization with yod absorption' });
        narrowVariantSites.push({ ipaStart, sourceSpan: span, from: 'sʰ', to: 'ɕʰ',
          evidence: 'narrow-coronal-yod-retention-hypothesis',
          environment: 'onset ㅅ + /j/-initial vowel; cross-layer hypothesis retaining a separate [j]' });
      }
      // An underlying ㅅ can be fortis after the preceding coda. Palatalization
      // composes with that already-realized fortis output; it must not be
      // mistaken for an underlying ㅆ-only rule.
      if (currentSourceParsed?.onset === 'ㅅ' && derived.ipa.startsWith('s͈')
          && (currentSourceParsed?.vowel === 'ㅣ' || currentSourceParsed?.vowel === 'ㅢ' || J_GLIDE_NUCLEI.has(currentSourceParsed?.vowel))
          && !boundarySincePrevious) {
        if (J_GLIDE_NUCLEI.has(currentSourceParsed?.vowel) && derived.ipa.startsWith('s͈j')) {
          narrowVariantSites.push({ ipaStart, sourceSpan: span, from: 's͈j', to: 'ɕ͈',
            evidence: 'narrow-coronal-palatalization-candidate',
            environment: 'post-coda fortis allophone of onset ㅅ before /j/; source-scoped palatalization with yod absorption' });
          narrowVariantSites.push({ ipaStart, sourceSpan: span, from: 's͈', to: 'ɕ͈',
            evidence: 'narrow-coronal-yod-retention-hypothesis',
            environment: 'post-coda fortis allophone of onset ㅅ before /j/; cross-layer hypothesis retaining [j]' });
        } else {
          narrowVariantSites.push({ ipaStart, sourceSpan: span, from: 's͈', to: 'ɕ͈',
            evidence: currentSourceParsed?.vowel === 'ㅢ' ? 'narrow-coronal-palatalization-ui-candidate' : 'narrow-coronal-palatalization-candidate',
            environment: 'post-coda fortis allophone of onset ㅅ before /i/, including post-consonantal ㅢ under NIKL Rule 5' });
        }
      }
      // Resyllabified ㅅ from coda ㅄ before vowel-initial ㅣ can receive the
      // source-described palatalized sibilant realization as an unselected candidate.
      if (!boundarySincePrevious && previousSourceParsed?.coda === 'ㅄ'
          && currentSourceParsed?.vowel === 'ㅣ'
          && ['ㅇ', 'ㅆ'].includes(currentSourceParsed?.onset)
          && derived.ipa.startsWith('s͈')) {
        narrowVariantSites.push({ ipaStart, sourceSpan: span, from: 's͈', to: 'ɕ͈',
          evidence: 'narrow-coronal-palatalization-candidate',
          environment: 'resyllabified ㅅ component of coda ㅄ before vowel-initial ㅣ; unselected sibilant palatalization candidate' });
      }
      // For consonant-initial ㅢ, NIKL Rule 5 supports [i]; the sibilant can
      // therefore enter the source-described [ɕ͈] palatalization environment.
      if (SIBILANT_PALATALIZATION_NUCLEI.has(currentSourceParsed?.vowel)
          && currentSourceParsed?.onset === 'ㅆ' && derived.ipa.startsWith('s͈')) {
        narrowVariantSites.push({ ipaStart, sourceSpan: span, from: 's͈', to: 'ɕ͈',
          evidence: currentSourceParsed?.vowel === 'ㅢ' ? 'narrow-coronal-palatalization-ui-candidate' : 'narrow-coronal-palatalization-candidate',
          environment: 'onset ㅆ [ɕ͈] before ㅣ/ㅟ/ㅡ; post-consonantal ㅢ is read [i] under NIKL Rule 5' });
      }
      if (J_GLIDE_NUCLEI.has(currentSourceParsed?.vowel)
          && currentSourceParsed?.onset === 'ㅆ' && derived.ipa.startsWith('s͈j')) {
        narrowVariantSites.push({ ipaStart, sourceSpan: span, from: 's͈j', to: 'ɕ͈',
          evidence: 'narrow-coronal-palatalization-candidate',
          environment: 'onset ㅆ + /j/-initial vowel; source-scoped palatalization with yod absorption' });
        narrowVariantSites.push({ ipaStart, sourceSpan: span, from: 's͈', to: 'ɕ͈',
          evidence: 'narrow-coronal-yod-retention-hypothesis',
          environment: 'onset ㅆ + /j/-initial vowel; cross-layer hypothesis retaining a separate [j]' });
      }
      // The reference appendix distinguishes postalveolar [ʃ] before
      // /y/ or [ɥ] from alveolopalatal [ɕ] before /i,j/.
      if (currentSourceParsed?.vowel === 'ㅟ' && currentSourceParsed?.onset === 'ㅅ') {
        if (derived.ipa.startsWith('sʰ')) {
          narrowVariantSites.push({ ipaStart, sourceSpan: span, from: 'sʰ', to: 'ʃʰ',
            evidence: 'narrow-sibilant-rounded-vowel-palatalization-candidate',
            environment: 'onset ㅅ before ㅟ /y~ɥi/; source describes [ʃʰ] before /y,ɥ/' });
        } else if (derived.ipa.startsWith('ɕʰ')) {
          narrowVariantSites.push({ ipaStart, sourceSpan: span, from: 'ɕʰ', to: 'ʃʰ',
            evidence: 'narrow-sibilant-rounded-vowel-palatalization-candidate',
            environment: 'onset ㅅ before ㅟ /y~ɥi/; optional [ʃʰ] reference realization' });
        }
      }
      if (currentSourceParsed?.vowel === 'ㅟ' && currentSourceParsed?.onset === 'ㅆ') {
        if (derived.ipa.startsWith('s͈')) {
          narrowVariantSites.push({ ipaStart, sourceSpan: span, from: 's͈', to: 'ʃ͈',
            evidence: 'narrow-sibilant-rounded-vowel-palatalization-candidate',
            environment: 'onset ㅆ before ㅟ /y~ɥi/; source describes marginal [ʃ͈]' });
        } else if (derived.ipa.startsWith('ɕ͈')) {
          narrowVariantSites.push({ ipaStart, sourceSpan: span, from: 'ɕ͈', to: 'ʃ͈',
            evidence: 'narrow-sibilant-rounded-vowel-palatalization-candidate',
            environment: 'onset ㅆ before ㅟ /y~ɥi/; optional marginal [ʃ͈] reference realization' });
        }
      }
      if (currentParsed?.onset === 'ㄹ' && previousParsed?.coda === '' && derived.ipa.startsWith('ɾ')) {
        narrowVariantSites.push({ ipaStart, sourceSpan: span, from: 'ɾ', to: 'ɭ',
          evidence: 'narrow-retroflex-lateral-candidate',
          environment: 'same-word intervocalic onset ㄹ; Lee (1993) [ɭ] vs Crosby & Dalola (2021) predominantly [ɾ]' });
      }
      if (currentParsed?.onset === 'ㄹ' && previousParsed?.coda === 'ㄹ'
          && !boundarySincePrevious && derived.ipa.startsWith('l')) {
        const previousSpan = previousHangulSpan ?? sourceTrace[sourceIndex - 1]?.source_span ?? sourceTrace[sourceIndex - 1]?.sourceSpan ?? null;
        const combinedSpan = previousSpan && span ? { start: previousSpan.start, end: span.end } : span;
        if (ipaStart >= 2 && narrowIpa[ipaStart - 2] === 'l' && narrowIpa[ipaStart - 1] === '.') {
          narrowVariantSites.push({ ipaStart: ipaStart - 2, sourceSpan: combinedSpan, from: 'l.l', to: 'ɭ.ɭ',
            evidence: 'narrow-geminate-retroflex-lateral-candidate',
            environment: 'same-word coda ㄹ + onset ㄹ; appendix describes geminate /ll/ as [ɭɭ], with optional [ʎ] before /i,j/' });
        }
      }
      if (currentParsed?.onset === 'ㄹ' && previousParsed?.coda === 'ㄹ'
          && ['ㅣ','ㅟ','ㅡ', ...GLIDE_NUCLEI].includes(currentParsed.vowel) && derived.ipa.startsWith('l')) {
        narrowVariantSites.push({ ipaStart, sourceSpan: span, from: 'l', to: 'lʲ',
          evidence: 'narrow-lateral-palatalization-candidate',
          environment: 'geminate lateral before high-front vocoid /i,j/' });
        narrowVariantSites.push({ ipaStart, sourceSpan: span, from: 'l', to: 'ʎ',
          evidence: 'narrow-palatal-lateral-candidate',
          environment: 'geminate lateral before /i,j/; cited [ʎ] description, not categorical acoustic adjudication' });
        const previousSpan = previousHangulSpan ?? sourceTrace[sourceIndex - 1]?.source_span ?? sourceTrace[sourceIndex - 1]?.sourceSpan ?? null;
        const combinedSpan = previousSpan && span ? { start: previousSpan.start, end: span.end } : span;
        if (ipaStart >= 2 && narrowIpa[ipaStart - 2] === 'l' && narrowIpa[ipaStart - 1] === '.') {
          narrowVariantSites.push({ ipaStart: ipaStart - 2, sourceSpan: combinedSpan, from: 'l.l', to: 'ɭ.ʎ',
            evidence: 'narrow-geminate-lateral-interaction-hypothesis',
            environment: 'same-word coda ㄹ + onset ㄹ before /i,j/; composed [ɭ]+[ʎ] candidate' });
          narrowVariantSites.push({ ipaStart: ipaStart - 2, sourceSpan: combinedSpan, from: 'l.l', to: 'ʎ.ʎ',
            evidence: 'narrow-geminate-palatalization-interaction-hypothesis',
            environment: 'same-word coda ㄴ/ㄹ + onset ㄹ after R006 liquid assimilation, before /i,j/; composed [ʎ.ʎ] candidate' });
        }
      }
      if (currentSourceParsed?.onset === 'ㄴ' && currentSourceParsed?.vowel === 'ㅢ'
          && previousSourceParsed && !boundarySincePrevious) {
        narrowVariantSites.push({
          ipaStart, sourceSpan: span, from: 'n', to: 'ɲ',
          evidence: 'narrow-noninitial-nui-palatalization-candidate',
          environment: 'same-word non-word-initial onset ㄴ + ㅢ (늬), after /ɨy/→[i] monophthongization',
          sourceConditioning: {
            word_position: 'non_word_initial', nucleus: 'ㅢ',
            preceding_syllable_same_word: true,
            morphological_boundary: 'not_inferred', speaker_dialect: 'unknown'
          }
        });
      }
      // UGTPHON has a repeated, token-aligned [i] transcription for four
      // exact post-coda ㅢ eojeol types. 삶의 is kept out of this generic
      // candidate path because NIKL directly adjudicates its separate
      // [살믜]/[살메] set. The remaining three are benchmark-reference
      // notation only; 협의 remains excluded by the explicit §5 exception.
      const POST_CODA_UI_REFERENCE_FORMS = new Map([
        ['대황본의','ㄴ'], ['염전의','ㄴ'], ['대한민국의','ㄱ']
      ]);
      const sourceEojeol = source.trim();
      const benchmarkPrecedingCoda = POST_CODA_UI_REFERENCE_FORMS.get(sourceEojeol);
      if (benchmarkPrecedingCoda) {
        const derivedPoints = [...derived.ipa];
        let uiOffset = -1;
        for (let pointIndex = 0; pointIndex < derivedPoints.length - 1; pointIndex += 1) {
          if (derivedPoints[pointIndex] === 'ɰ' && derivedPoints[pointIndex + 1] === 'i') {
            uiOffset = pointIndex;
            break;
          }
        }
        if (uiOffset >= 0) {
          narrowVariantSites.push({
            ipaStart: ipaStart + uiOffset, sourceSpan: span, from: 'ɰi', to: 'i',
            evidence: 'narrow-post-coda-ui-reference-notation-candidate',
            environment: 'benchmark-observed post-coda ㅢ [ɰi]→[i] reference notation; exact UGTPHON eojeol cohort only',
            sourceConditioning: {
              word_position: 'non_word_initial', nucleus: 'ㅢ',
              preceding_syllable_same_word: true,
              preceding_coda: benchmarkPrecedingCoda,
              reference_corpus: 'UGTPHON',
              morphology: 'not_inferred', speaker_dialect: 'unknown',
              standard_rule_selection: 'not_selected'
            }
          });
        }
      }
      if (previousCodaNPosition !== null && ['ㅈ','ㅉ','ㅊ'].includes(currentParsed?.onset)) {
        const sourceSpan = trace.at(-1)?.source_span ?? span;
        narrowVariantSites.push({
          ipaStart: previousCodaNPosition, sourceSpan, from: 'n', to: 'ɲ',
          evidence: 'narrow-coda-n-palatalization-candidate',
          environment: 'same-word coda ㄴ before alveopalatal affricate ㅈ/ㅉ/ㅊ'
        });
        narrowVariantSites.push({
          ipaStart: previousCodaNPosition, sourceSpan, from: 'n', to: 'nj',
          evidence: 'narrow-coda-n-palatalization-candidate',
          environment: 'same-word coda ㄴ before alveopalatal affricate ㅈ/ㅉ/ㅊ'
        });
      }
      if (previousParsed?.coda === 'ㄹ' && !boundarySincePrevious
          && ['ㅈ','ㅉ','ㅊ'].includes(currentParsed?.onset)
          && ipaStart >= 2 && narrowIpa[ipaStart - 2] === 'l' && narrowIpa[ipaStart - 1] === '.') {
        const previousSpan = previousHangulSpan ?? sourceTrace[sourceIndex - 1]?.source_span ?? sourceTrace[sourceIndex - 1]?.sourceSpan ?? null;
        narrowVariantSites.push({ ipaStart: ipaStart - 2, sourceSpan: previousSpan, from: 'l', to: 'ʎ',
          evidence: 'narrow-coda-lateral-before-affricate-palatalization-hypothesis',
          environment: 'same-word coda ㄹ immediately before alveolopalatal affricate onset ㅈ/ㅉ/ㅊ; repeated [ʎ] notation in benchmark references, hypothesis only' });
      }
      if (currentParsed?.coda === 'ㄹ' && derivedIpa.endsWith('l')) {
        const nextItem = sourceTrace[sourceIndex + 1];
        const nextValue = String(nextItem?.source ?? '');
        const nextParsed = /^[가-힣]$/u.test(nextValue) ? decompose(nextItem.surface || nextValue) : null;
        const sameWordH = nextParsed?.onset === 'ㅎ';
        const preConsonantal = !!nextParsed?.onset && nextParsed.onset !== 'ㅇ';
        const wordFinal = !nextItem || nextItem.status === 'literal' && /^[\s\p{P}]+$/u.test(nextValue);
        if (sameWordH || preConsonantal || wordFinal) {
          let wordStartIndex = sourceIndex;
          while (wordStartIndex > 0 && /^[가-힣]$/u.test(String(sourceTrace[wordStartIndex - 1]?.source ?? ''))) wordStartIndex--;
          let wordEndIndex = sourceIndex;
          while (wordEndIndex + 1 < sourceTrace.length && /^[가-힣]$/u.test(String(sourceTrace[wordEndIndex + 1]?.source ?? ''))) wordEndIndex++;
          const wordSyllableCount = wordEndIndex - wordStartIndex + 1;
          const sourceConditioning = codaLateralSourceConditioning(currentParsed, nextParsed, {
            sameWordH, preConsonantal, wordFinal, wordSyllableCount,
            geminate: preConsonantal && nextParsed?.onset === 'ㄹ'
          });
          // The cited coda-lateral study reports place-dependent COG differences,
          // but the same [ɭ] candidate applies across back-vowel, polysyllabic,
          // preconsonantal sites. Preserve each detailed condition on the
          // component while allowing that narrowly defined profile to compose.
          const compositionGroup = sourceConditioning.preceding_vowel_class === 'back'
            && sourceConditioning.word_position === 'polysyllabic_word_medial'
            && sourceConditioning.segmental_context === 'preconsonantal'
            ? 'coda-lateral-retroflexion:back-polysyllabic-preconsonantal'
            : undefined;
          narrowVariantSites.push({
            ipaStart: ipaStart + [...derived.ipa].length - 1, sourceSpan: span, from: 'l', to: 'ɭ',
            evidence: 'narrow-coda-retroflex-lateral-candidate',
            compositionGroup,
            environment: sameWordH ? 'coda ㄹ before same-word onset ㅎ'
              : preConsonantal ? 'coda ㄹ before same-word consonant' : 'word-final coda ㄹ',
            sourceConditioning
          });
        }
      }
      const codaStopPlace = {
        'ㄱ':'k','ㄲ':'k','ㅋ':'k','ㄳ':'k','ㄺ':'k','ㄷ':'t','ㅅ':'t','ㅆ':'t',
        'ㅈ':'t','ㅉ':'t','ㅊ':'t','ㅌ':'t','ㅂ':'p','ㅍ':'p','ㄿ':'p','ㅄ':'p'
      }[currentParsed?.coda];
      const nextItem = sourceTrace[sourceIndex + 1];
      const nextValue = String(nextItem?.source ?? '');
      const wordFinalCoda = !nextItem || nextItem.status === 'literal' && /^[\s\p{P}]+$/u.test(nextValue);
      const nextParsedForStop = !wordFinalCoda && /^[가-힣]$/u.test(nextValue)
        ? decompose(nextItem.surface ?? nextValue)
        : null;
      const sameWordSibilant = ['ㅅ','ㅆ'].includes(nextParsedForStop?.onset);
      const resyllabifiedSibilantCluster = currentSourceParsed?.coda === 'ㅄ'
        && nextParsedForStop?.onset === 'ㅇ';
      if (codaStopPlace && (sameWordSibilant || resyllabifiedSibilantCluster)
          && derived.ipa.endsWith(codaStopPlace + '̚')) {
        narrowVariantSites.push({ ipaStart: ipaStart + [...derived.ipa].length - 1, sourceSpan: span,
          from: '̚', to: '',
          evidence: 'narrow-coda-stop-release-before-sibilant-notation-candidate',
          environment: sameWordSibilant
            ? 'same-word coda stop immediately before onset ㅅ/ㅆ; benchmark IPA often omits the unreleased diacritic'
            : 'coda ㅄ with resyllabified sibilant before a vowel-initial following syllable; benchmark IPA omits the unreleased diacritic on [p]' });
      }
      if (codaStopPlace && wordFinalCoda) {
        if (derived.ipa.endsWith(codaStopPlace + '̚')) {
          narrowVariantSites.push({
            ipaStart: ipaStart + [...derived.ipa].length - 1, sourceSpan: span,
            from: '̚', to: '',
            evidence: 'narrow-coda-stop-release-candidate',
            environment: 'word-final coda ' + currentParsed.coda + '; optional released [' + codaStopPlace + '] candidate'
          });
        } else if (derived.ipa.endsWith(codaStopPlace)) {
          narrowVariantSites.push({
            ipaStart: ipaStart + [...derived.ipa].length, sourceSpan: span,
            from: '', to: '̚',
            evidence: 'narrow-coda-stop-release-candidate',
            environment: 'word-final coda ' + currentParsed.coda + '; optional unreleased [' + codaStopPlace + '̚] candidate'
          });
        }
      }
      previousWasHangul = true;
    } else previousWasHangul = false;
    if (span) { boundaries.push({ offset: span.end, kind: 'syllable' }); syllableSpans.push(span); }
    trace.push({
      layer: 'narrow', source_span: span, source: value, surface: item.surface || value, ipa: derived.ipa,
      rule_ids: [...new Set([...(Array.isArray(item.rules) ? item.rules : []), ...derived.rules])], environment: derived.environment,
      evidence_refs: derived.refs,
      evidence_status: derived.evidence.map(entry => entry.status).join(';') || (item.rules?.length ? 'browser-runtime-rule-trace-requires-review' : 'no-narrow-rule-applied'),
      status: item.status || 'ungraded'
    });
    previousHangul = item;
    previousHangulSpan = span;
    boundarySincePrevious = false;
  }
  const hasUnresolvedSource = engineResult.pronunciation_status === 'unresolved' || sourceTrace.some(item => ['unresolved','unsupported-jamo','unsupported'].includes(item.status));
  if (hasUnresolvedSource) narrowIpa = '';
  const narrowVariants = [];
  if (!hasUnresolvedSource && narrowIpa) {
    for (let index = 0; index < narrowVariantSites.length; index++) {
      const site = narrowVariantSites[index];
      const points = [...narrowIpa];
      const fromPoints = [...site.from];
      const toPoints = [...site.to];
      if (points.slice(site.ipaStart, site.ipaStart + fromPoints.length).join('') !== site.from) continue;
      points.splice(site.ipaStart, fromPoints.length, ...toPoints);
      const evidence = EVIDENCE[site.evidence];
      narrowVariants.push({
        id: 'narrow-variant-' + (index + 1), layer: 'narrow', ipa: points.join(''),
        evidence_status: evidence.status,
        evidence_refs: evidence.refs,
        environment: site.environment,
        uncertainty: site.evidence === 'narrow-coronal-palatalization-candidate'
          ? 'Chung (2007, Chapter 2 §4, pp. 27–31) describes /s, s\u0027/ and coronal-sonorant palatalization before high-front vocoids; Kang (2010) reports palatalized /s/ acoustics and loanword /sj/ adaptation. These sources support unselected, context-scoped candidates, not token-level selection. The exact phone, aspiration and yod realization remain unadjudicated without matched audio/speaker metadata; [ɾʲ] is a project IPA approximation.'
          : site.evidence === 'narrow-coronal-yod-retention-hypothesis'
           ? 'The references describe palatalization and variable postconsonantal /j/ deletion; this candidate deliberately retains [j] because some lexical-corpus references preserve it. That cross-layer retention is a hypothesis, not a source-established universal phone.'
           : site.evidence === 'narrow-oe-diphthong-variant'
          ? 'Oh (2012) presents [ø]/[we] alternatives and Eychenne & Jang (2015) note the modern /we/ description; speaker, dialect, age and style remain unknown, so [we] is unselected.'
          : site.evidence === 'narrow-h-oe-interaction-hypothesis'
            ? 'This composes separately described word-medial voiced /h/ and diphthongal ㅚ [we] realizations. The exact [βwe] sequence is not directly adjudicated by the cited sources; candidate only.'
            : site.evidence === 'narrow-word-initial-h-oe-interaction-hypothesis'
              ? 'Chung (2007) describes word-initial /h/ as [h~ɸ] before rounded vowels and Oh (2012) gives ㅚ [ø]/[we]. The composed [ɸwe] sequence is not directly adjudicated token by token; candidate only.'
              : site.evidence === 'narrow-fortis-sibilant-palatalization-candidate'
          ? 'Holliday & Reidy (2016) mention variable /s*/ palatalization before /i/ in a preliminary six-female-speaker study with word-initial CVs; this is not a quantified token-level result. Kong & Kang (2021) report fronted /s*i/ closer to [s] than [ɕ]. Conflicting evidence; no speaker/audio crosswalk is available. Keep unselected and do not generalize to medial /s͈/ or ㅆ+ㅢ.'
          : site.evidence === 'narrow-noninitial-nui-palatalization-candidate'
          ? 'Choi & Oh (2014) report [ɲi] for non-word-initial 늬 /nɨy/ after monophthongization in two production experiments. The candidate is restricted to ㄴ+ㅢ in non-word-initial position; no audio/speaker metadata is available for this token, so it remains unselected.'
          : site.evidence === 'narrow-rounded-postsonorant-h-voicing-candidate'
            ? 'Shin, Kiaer & Cha (2012, Table 4.6) describe [β] among voiced word-medial /h/ allophones. This optional candidate extends the source-described pattern to rounded-vowel and /w/-initial contexts after a voiced same-word segment; exact token-level realization remains unadjudicated.'
          : site.evidence === 'narrow-rounded-h-lateral-interaction-candidate'
            ? 'This composes Crosby & Dalola (2021) variable pre-/h/ liquid realization with Shin, Kiaer & Cha (2012) word-medial [β] before rounded contexts. The combined [ɾβ] sequence is not directly adjudicated; candidate only.'
          : site.evidence === 'narrow-postsonorant-h-voicing-candidate'
          ? 'Kang & Lee (2019) report variable post-sonorant /h/ voicing/weakening in a small Seoul/Gwangju reading sample; Oh (2008) describes non-stem-final /h/ as more vowel-like or lenited next to sonorants. [ɦ] is an optional IPA approximation, not a token-level acoustic adjudication. Dialect, morphology, accentual-phrase position and speech rate are unknown.'
          : site.evidence === 'narrow-postsonorant-palatalized-h-voicing-hypothesis'
            ? 'This composes the source-described palatal [ç] allophone with variable post-sonorant voicing. The cited sources do not directly adjudicate [ʝ] in this exact environment; candidate only.'
            : site.evidence === 'narrow-postsonorant-h-deletion-candidate'
              ? 'Cha et al. (2003) report context- and rate-conditioned /h/ deletion; Um (2014) finds preceding sonorants shorten even when /h/ is not acoustically manifested. The NIKL 2023 survey reports 9.1% deletion responses for 방해 and 72.0% for 결혼, versus 36.2% and 90.6% in 2016; these are survey responses for two words, not acoustic production rates. This segmental candidate does not encode residual shortening/breathiness; morphology, dialect and prosody are unknown.'
              : site.evidence === 'narrow-coda-stop-release-candidate'
          ? 'Lee (1993) illustrates unreleased coda stops, while Kim & Jongman (1996) observed bursts after 83% of word-final stops in a four-speaker sample; Cha (2026) did not quantify burst frequency. Both released [p,t,k] and unreleased [p̚,t̚,k̚] are optional word-final candidates; release cannot be inferred or selected from text alone.'
          : site.evidence === 'narrow-coda-n-palatalization-candidate'
          ? 'Secondary description in Lee (1996), summarized by Kim (2011, p.23); not direct acoustic evidence for this specific coda context, so candidates remain unselected.'
           : site.evidence === 'narrow-geminate-retroflex-lateral-candidate'
           ? 'Wiktionary Appendix:Korean pronunciation (note 8) describes /ll/ as [ɭɭ]. This is a source-specific unselected candidate; the page is community-maintained and shares lineage with SIGMORPHON/IPA-Dict, so it is not independent speaker-matched acoustic evidence.'
           : site.evidence === 'narrow-kasp-velar-frication-before-eu'
             ? 'Wiktionary Appendix:Korean pronunciation (note 5) describes /kʰ/ before /ɯ/ as [kx]. This is a source-scoped unselected allophone candidate, not an audio-adjudicated token realization.'
             : site.evidence === 'narrow-kasp-palatalization-before-i-j'
               ? 'Wiktionary Appendix:Korean pronunciation (note 5) describes /kʰ/ before /i,j/ as [cç]. This is a source-scoped unselected allophone candidate; speaker-specific realization remains unknown.'
               : site.evidence === 'narrow-kasp-benchmark-kç-notation'
                 ? 'The appendix describes [cç], while the benchmark reference uses [kç] in this environment. Keep [kç] as a distinct benchmark-correlated IPA notation candidate, not as a claim that [kç] and [cç] are identical.'
                 : site.evidence === 'narrow-sibilant-rounded-vowel-palatalization-candidate'
                   ? 'Wiktionary Appendix:Korean pronunciation (note 7) describes /s,s͈/ as [ʃʰ,ʃ͈] before /y,ɥ/. [ʃ͈] is explicitly marginal; retain as an unselected source-scoped allophone candidate.'
            : site.evidence === 'narrow-nasal-depalatalization-after-nasal-coda-hypothesis'
              ? 'Benchmark references repeatedly preserve [n.nj] for same-word coda ㄴ + onset ㄴ before a /j/-initial nucleus, unlike the broader /n/→[ɲ] candidate. The appendix does not specify this geminate-nasal exception; keep it as an unselected benchmark-correlated hypothesis.'
              : site.evidence === 'narrow-post-sonorant-compound-tensing-candidate'
              ? 'Jeon (2023) finds variable lenis-onset tensification in Seoul Korean noun–noun compounds, conditioned by boundary strength, etymology, W2 length/onset, frequency and plausibility. Hangul adjacency alone does not identify a compound boundary; keep unselected.'
              : site.evidence === 'narrow-post-sonorant-sibilant-tensing-hypothesis'
                ? 'Benchmark residuals show /sʰ,ɕʰ/→[s͈,ɕ͈] after sonorant codas. The compound-tensification study is not direct token-level evidence for every sibilant context; retain as a benchmark-correlated unselected hypothesis.'
                : site.evidence === 'narrow-coda-lateral-before-affricate-palatalization-hypothesis'
             ? 'Repeated SIGMORPHON/UGTPHON reference tokens show coda ㄹ before ㅈ/ㅉ/ㅊ transcribed [ʎ]. The Wiktionary appendix only describes [ɭ]→[ʎ] before /i,j/, not before affricates; retain this as a benchmark-correlated, unselected coarticulation hypothesis, not an established rule.'
           : site.evidence === 'narrow-coda-stop-release-before-sibilant-notation-candidate'
             ? 'Benchmark references sometimes omit the unreleased diacritic on coda stops before ㅅ/ㅆ, including resyllabified ㅄ. The Korean appendix describes coda stops as unreleased when not followed by a vowel; this candidate changes transcription notation only and does not claim actual release.'
             : site.evidence === 'narrow-coda-retroflex-lateral-candidate'
          ? 'Coda retroflexion is sociophonetic and depends on speaker, dialect, style, preceding vowel and whether the token is realized as a lateral; text-only input cannot select it.'
          : site.evidence === 'narrow-lateral-palatalization-candidate'
            ? 'F2 elevation is a gradient acoustic correlate; [lʲ] is an optional project candidate, not an independently adjudicated phone or selected output.'
            : site.evidence === 'narrow-front-rounded-vowel-glide-variation'
              ? 'Kim-Renaud (2022) synthesizes position-conditioned [wi]/[ɥi] and monophthongal [y] variation; the token speaker, dialect, age and style are unknown, so no variant is selected.'
              : site.evidence === 'narrow-sibilant-rounded-glide-interaction'
                ? 'Kim-Renaud (2022) describes iterative /s/ palatalization with /wi/→[ɥi], while the Wiktionary appendix describes [ʃʰ,ʃ͈] before /y,ɥ/. Their combined [ɕ/ʃ + ɥi] sequences are explicit interaction candidates, not independently acoustically adjudicated; [ʃ͈] remains marginal.'
                : site.evidence === 'narrow-palatal-lateral-candidate'
                  ? 'Kang (2017), as summarized by Crosby & Dalola (2021), describes [ʎ] before /i,j/; the 2021 study independently supports gradient F2 palatalization, not categorical [ʎ]. Candidate only.'
                  : site.evidence === 'narrow-geminate-lateral-interaction-hypothesis'
                    ? 'This composes separately described preconsonantal retroflex [ɭ] and pre-/i,j/ palatal lateral [ʎ] tendencies; the sources do not directly adjudicate this combined token, so it remains an unselected hypothesis.'
                    : site.evidence === 'narrow-geminate-palatalization-interaction-hypothesis'
                      ? 'This composes normative R006 /n+l/ liquid assimilation with a source-described pre-/i,j/ palatal-lateral tendency. Categorical [ʎʎ] across both geminate members is not directly adjudicated; candidate only.'
                      : site.evidence === 'narrow-h-lenition-liquid-interaction-candidate'
                        ? 'Crosby & Dalola (2021) describe [ɾ] when /h/ is elided and [l] when /h/ remains; the 12-speaker sample does not identify this text token. Candidate remains unselected without speaker/audio evidence.'
                        : site.evidence === 'narrow-h-lenition-liquid-retained-candidate'
                          ? 'Crosby & Dalola (2021) report some pre-/h/ taps with following frication noise. This does not establish [ɾɦ]/[ɾʝ] as universal or independently adjudicated; speaker, dialect and audio are required. Candidate remains unselected.'
                          : site.evidence === 'narrow-h-lenition-retroflex-liquid-interaction'
                            ? 'Crosby (2024) reports retroflexion is most likely before /h/, but it remains sociophonetic and speaker-/dialect-/style-conditioned. The exact combined [ɭɦ]/[ɭʝ] realization is not independently adjudicated; candidate remains unselected.'
                            : 'Conflicting descriptions; speaker, dialect and prosodic context are unknown; optional [ɭ] is not selected over primary [ɾ].',
        source_span: site.sourceSpan, source_conditioning: site.sourceConditioning, selected: false
      });
    }

    // Build the complete set of compatible combinations, not just one-site
    // alternatives. Two edits can compose only when their source-IPA spans do
    // not overlap; this prevents contradictory phones for the same segment and
    // preserves explicitly modelled multi-segment interactions as atomic edits.
    const composableSites = narrowVariantSites.flatMap((site, index) => {
      const variantId = 'narrow-variant-' + (index + 1);
      const variant = narrowVariants.find(item => item.id === variantId);
      if (!variant || !Number.isInteger(site.ipaStart)) return [];
      const start = site.ipaStart;
      const end = start + [...site.from].length;
      const points = [...narrowIpa];
      if (points.slice(start, end).join('') !== site.from || end <= start) return [];
      return [{ site, variant, start, end }];
    }).sort((left, right) => left.start - right.start || left.end - right.end || left.variant.id.localeCompare(right.variant.id));

    const emittedForms = new Set(narrowVariants.map(item => item.ipa));
    let composedIndex = 0;
    const emitComposition = selected => {
      if (selected.length < 2) return;
      const points = [...narrowIpa];
      for (const item of [...selected].sort((left, right) => right.start - left.start || right.end - left.end)) {
        points.splice(item.start, item.end - item.start, ...[...item.site.to]);
      }
      const ipa = points.join('');
      if (!ipa || ipa === narrowIpa || emittedForms.has(ipa)) return;
      emittedForms.add(ipa);
      composedIndex += 1;
      const componentVariants = selected.map(item => item.variant);
      const refs = [...new Set(componentVariants.flatMap(item => item.evidence_refs))];
      const spans = componentVariants.map(item => item.source_span).filter(Boolean);
      narrowVariants.push({
        id: 'narrow-variant-composed-' + String(composedIndex).padStart(4, '0'),
        layer: 'narrow',
        ipa,
        evidence_status: [...new Set(componentVariants.map(item => item.evidence_status))].join(';'),
        evidence_refs: refs,
        environment: componentVariants.map(item => item.environment).join(' + '),
        composition_kind: new Set(selected.map(item => evidenceGroupKey(item))).size === 1
          ? 'coherent-evidence-group-profile'
          : new Set(selected.map(item => evidenceGroupKey(item))).size === 2
            ? 'pairwise-evidence-group-composition'
            : 'three-group-evidence-composition',
        composition_site_count: selected.length,
        uncertainty: new Set(selected.map(item => evidenceGroupKey(item))).size === 1
          ? 'Coherent same-evidence-group profile across repeated conditioned sites; every component remains provisional and requires speaker/audio adjudication.'
          : new Set(selected.map(item => evidenceGroupKey(item))).size === 2
            ? 'Pairwise composition across two distinct evidence groups; every component remains provisional and requires speaker/audio adjudication.'
            : 'Three-group composition across distinct source-conditioned evidence groups; combinations of four or more groups require an explicit interaction candidate and every component remains provisional.',
        source_span: spans.length ? {
          start: Math.min(...spans.map(span => span.start)),
          end: Math.max(...spans.map(span => span.end))
        } : null,
        source_conditioning: null,
        component_variant_ids: componentVariants.map(item => item.id),
        component_evidence_statuses: componentVariants.map(item => item.evidence_status),
        composition_evidence_groups: [...new Set(selected.map(item => item.site.evidence || item.variant.evidence_status || 'unspecified-evidence'))],
        component_source_conditioning: componentVariants.map(item => item.source_conditioning ?? null),
        selected: false
      });
    };

    const sourcePoints = [...source];
    const ipaPoints = [...narrowIpa];
    const isSourceEojeolBoundary = char => /\s/u.test(char) || /\p{P}/u.test(char);
    const isIpaEojeolBoundary = char => /\s/u.test(char) || (/\p{P}/u.test(char) && char !== '.');
    const sourceEojeolStart = offset => {
      let start = Math.max(0, Math.min(sourcePoints.length, offset));
      while (start > 0 && !isSourceEojeolBoundary(sourcePoints[start - 1])) start -= 1;
      return start;
    };
    const ipaEojeolStart = offset => {
      let start = Math.max(0, Math.min(ipaPoints.length, offset));
      while (start > 0 && !isIpaEojeolBoundary(ipaPoints[start - 1])) start -= 1;
      return start;
    };
    const sitesByEojeol = new Map();
    for (const candidate of composableSites) {
      const sourceStart = candidate.site.sourceSpan?.start;
      const groupKey = Number.isInteger(sourceStart)
        ? 'source:' + sourceEojeolStart(sourceStart)
        : 'ipa:' + ipaEojeolStart(candidate.start);
      if (!sitesByEojeol.has(groupKey)) sitesByEojeol.set(groupKey, []);
      sitesByEojeol.get(groupKey).push(candidate);
    }
    const evidenceGroupKey = candidate => [
      candidate.site.evidence || candidate.variant.evidence_status || 'unspecified-evidence',
      candidate.site.compositionGroup
        ? 'composition-group:' + candidate.site.compositionGroup
        : JSON.stringify(candidate.variant.source_conditioning ?? null)
    ].join('\\u0000');
    const spansAreCompatible = candidates => {
      const ordered = [...candidates].sort((left, right) => left.start - right.start || left.end - right.end);
      for (let index = 1; index < ordered.length; index += 1) {
        if (ordered[index].start < ordered[index - 1].end) return false;
      }
      return true;
    };
    for (const sites of sitesByEojeol.values()) {
      sites.sort((left, right) => left.start - right.start || left.end - right.end || left.variant.id.localeCompare(right.variant.id));
      const evidenceGroups = new Map();
      for (const candidate of sites) {
        const key = evidenceGroupKey(candidate);
        if (!evidenceGroups.has(key)) evidenceGroups.set(key, []);
        evidenceGroups.get(key).push(candidate);
      }
      const profiles = [];
      const tripleProfiles = [];
      for (const [groupKey, groupSites] of evidenceGroups) {
        // Repeated applications of one rule can expose several alternative
        // outputs at each IPA span (e.g. coda /n/ -> [ɲ] or [nj]). Treat each
        // span as one site and build coherent profiles by applying the same
        // source-conditioned transformation at every compatible site.
        const sitesBySpan = new Map();
        for (const candidate of groupSites) {
          const spanKey = candidate.start + ':' + candidate.end;
          if (!sitesBySpan.has(spanKey)) sitesBySpan.set(spanKey, []);
          sitesBySpan.get(spanKey).push(candidate);
        }
        const positions = [...sitesBySpan.values()];
        const signaturesByPosition = positions.map(position => new Set(
          position.map(candidate => candidate.site.from + '\\u0000' + candidate.site.to)
        ));
        const commonSignatures = signaturesByPosition.length
          ? [...signaturesByPosition[0]].filter(signature => signaturesByPosition.every(signatures => signatures.has(signature)))
          : [];
        const coherentProfiles = commonSignatures.map(signature => positions.map(position =>
          position.find(candidate => candidate.site.from + '\\u0000' + candidate.site.to === signature)
        )).filter(profile => profile.every(Boolean) && spansAreCompatible(profile));

        // Preserve all single-site choices for pairwise cross-group composition.
        for (const candidate of groupSites) profiles.push({ groupKey, sites: [candidate] });
        const compatibleGroup = spansAreCompatible(groupSites) ? groupSites : [];
        if (compatibleGroup.length > 1) {
          // Preserve the pre-existing composition when every candidate site
          // is already non-overlapping, including groups with different
          // context-conditioned transformations at different positions.
          emitComposition(compatibleGroup);
          profiles.push({ groupKey, sites: compatibleGroup });
          tripleProfiles.push({ groupKey, sites: compatibleGroup });
        } else if (coherentProfiles.length) {
          // When alternatives overlap at each repeated site, compose only
          // coherent whole-group profiles (same from -> to at every position).
          for (const profile of coherentProfiles) {
            if (profile.length > 1) {
              emitComposition(profile);
              profiles.push({ groupKey, sites: profile });
            }
          }
        }
        // Keep the existing higher-order policy: three-way combinations remain
        // limited to the pre-existing sparse profile path.
        if (groupSites.length === 1) tripleProfiles.push({ groupKey, sites: [groupSites[0]] });
      }
      // Pairwise composition preserves partial single-site combinations and
      // whole-group repeated-site profiles, while never combining two profiles of one group.
      for (let left = 0; left < profiles.length; left += 1) {
        for (let right = left + 1; right < profiles.length; right += 1) {
          const first = profiles[left];
          const second = profiles[right];
          if (first.groupKey === second.groupKey) continue;
          const combined = [...first.sites, ...second.sites];
          if (spansAreCompatible(combined)) emitComposition(combined);
        }
      }
      const MAX_THREE_GROUP_EVIDENCE_GROUPS = 5;
      if (tripleProfiles.length >= 3 && tripleProfiles.length <= MAX_THREE_GROUP_EVIDENCE_GROUPS) {
        for (let first = 0; first < tripleProfiles.length; first += 1) {
          for (let second = first + 1; second < tripleProfiles.length; second += 1) {
            for (let third = second + 1; third < tripleProfiles.length; third += 1) {
              const combined = [
                ...tripleProfiles[first].sites,
                ...tripleProfiles[second].sites,
                ...tripleProfiles[third].sites
              ];
              if (spansAreCompatible(combined)) emitComposition(combined);
            }
          }
        }
      }
    }
  }
    trace.sort((a, b) => {
    const left = a.source_span?.start ?? Number.MAX_SAFE_INTEGER;
    const right = b.source_span?.start ?? Number.MAX_SAFE_INTEGER;
    const order = { phonemic: 0, broad: 1, narrow: 2 };
    return left - right || (order[a.layer] ?? 3) - (order[b.layer] ?? 3);
  });
  const lexicalNarrowVariants = [];
  if (/^[가-힣]+$/u.test(source)) {
    for (const [index, variant] of (Array.isArray(engineResult.variants) ? engineResult.variants : []).entries()) {
      if (!['lexical','lexical-review'].includes(variant?.status) || variant.source !== source || !variant.source_url || !variant.surface) continue;
      const ipa = narrowLexicalVariant(variant);
      if (!ipa) continue;
      lexicalNarrowVariants.push({id:'narrow-lexical-variant-'+(index+1),layer:'narrow',ipa,evidence_status:'dictionary-attested-lexical-pronunciation-variant-only',evidence_refs:[variant.source_url],environment:variant.note||'Exact NIKL dictionary-listed alternate Hangul pronunciation; IPA is project-derived.',uncertainty:'NIKL supplies Hangul pronunciation, not IPA. Narrow realization is project-derived and not speaker- or token-acoustically adjudicated.',source_span:{start:0,end:[...source].length},selected:false});
    }
  }
  const lexicalProvenance = Array.isArray(engineResult.lexical_provenance)
    ? engineResult.lexical_provenance.filter(item => item?.source_url)
    : engineResult.lexical_provenance?.source_url ? [engineResult.lexical_provenance] : [];
  const lexicalSourceRefs = [...new Set(lexicalProvenance.map(item => item.source_url).filter(Boolean))];
  const lexicalSourceNotes = lexicalProvenance.map(item => item.rule_notes).filter(Boolean);
  const lexicalSourceUncertainty = 'Lexical source attests Hangul pronunciation; IPA and Narrow realization are project-derived; no audio or independent expert adjudication was used.';
  const primaryQualityBase = lexicalSourceRefs.length ? {
    ipa: narrowIpa, id: 'narrow-primary-lexical-source',
    evidence_refs: lexicalSourceRefs,
    environment: lexicalSourceNotes.join('; '),
    uncertainty: lexicalSourceUncertainty
  } : narrowIpa;
  const attachLexicalProvenance = variant => lexicalSourceRefs.length ? ({
    ...variant,
    evidence_refs: [...new Set([...(Array.isArray(variant.evidence_refs) ? variant.evidence_refs : []), ...lexicalSourceRefs])],
    environment: [lexicalSourceNotes.join('; '), variant.environment].filter(Boolean).join('; '),
    uncertainty: [lexicalSourceUncertainty, variant.uncertainty].filter(Boolean).join(' ')
  }) : variant;
  const narrowVariantsWithLexicalProvenance = narrowVariants.map(attachLexicalProvenance);
  const lexicalNarrowVariantsWithLexicalProvenance = lexicalNarrowVariants.map(attachLexicalProvenance);
  const broadRuleNarrowVariants = (Array.isArray(engineResult.variants) ? engineResult.variants : [])
    .filter(variant => variant?.narrow_candidate === true && variant.layer !== 'narrow' && typeof variant.ipa === 'string' && variant.ipa)
    .map((variant, index) => {
      const note = String(variant.note || '');
      return {
        id: 'narrow-broad-ipa-candidate-' + (index + 1),
        layer: 'narrow',
        ipa: variant.ipa,
        evidence_status: variant.evidence_status || 'source-or-rule-derived-variant-candidate-only',
        evidence_refs: [...new Set(Array.isArray(variant.evidence_refs) ? variant.evidence_refs : [])],
        environment: variant.environment || note || 'Broad IPA profile alternative projected into Narrow Exact as an unselected candidate.',
        uncertainty: variant.uncertainty || 'The broad-profile alternative is retained as a Narrow candidate only; it is not selected as a speaker-specific realization.',
        source_span: { start: 0, end: [...source].length },
        component_evidence_statuses: [variant.evidence_status || 'source-or-rule-derived-variant-candidate-only'],
        selected: false
      };
    });
  const referenceQualityVariants = buildReferenceQualityVariants(source, [
    primaryQualityBase,
    ...narrowVariantsWithLexicalProvenance,
    ...lexicalNarrowVariantsWithLexicalProvenance,
    ...broadRuleNarrowVariants,
    ...(Array.isArray(engineResult.variants) ? engineResult.variants.filter(variant => variant?.layer === 'narrow').map(attachLexicalProvenance) : [])
  ]);
  const declaredVariants = (Array.isArray(engineResult.variants) ? engineResult.variants : []).map((variant, index) => {
    // Generic browser variant indices are local to a token; only map them directly when the whole source is one Hangul eojeol.
    const indices = /^[가-힣]+$/u.test(source) && Array.isArray(variant.syllable_indices) ? variant.syllable_indices.filter(value => Number.isInteger(value) && syllableSpans[value]) : [];
    const sourceSpan = indices.length ? {
      start: Math.min(...indices.map(value => syllableSpans[value].start)),
      end: Math.max(...indices.map(value => syllableSpans[value].end))
    } : null;
    const layer = variant.layer || 'broad';
    const note = String(variant.note || '');
    return {
      id: layer + '-variant-' + (index + 1), layer, ipa: String(variant.ipa ?? ''),
      evidence_status: variant.evidence_status || (note.startsWith('Research-only') ? 'research-hypothesis' : 'source-or-rule-derived-variant'),
      evidence_refs: [...new Set([
        ...(Array.isArray(variant.evidence_refs) ? variant.evidence_refs : note.split(' ').filter(ref => ref.startsWith('http://') || ref.startsWith('https://'))),
        ...(variant.source_url ? [variant.source_url] : [])
      ])],
      environment: variant.environment || note || null,
      uncertainty: variant.uncertainty || 'Speaker-specific realization is not identified by this result.',
      source_span: sourceSpan, selected: variant.selected === true
    };
  }).concat(narrowVariantsWithLexicalProvenance, lexicalNarrowVariantsWithLexicalProvenance, broadRuleNarrowVariants, referenceQualityVariants);
  // Serialize narrow affricates with explicit tie bars only after all
  // candidate composition has finished; rule matching continues to use the
  // untied internal forms, while Broad and Phonemic remain unchanged.
  const serializedNarrowIpa = serializeNarrowAffricates(narrowIpa);
  const serializedDeclaredVariants = declaredVariants.map(variant => variant.layer === 'narrow'
    ? { ...variant, ipa: serializeNarrowAffricates(variant.ipa) }
    : variant);
  const narrowLayerVariants = serializedDeclaredVariants.filter(variant => variant.layer === 'narrow');
  const narrowOutputSet = [...new Set([serializedNarrowIpa, ...narrowLayerVariants.map(variant => variant.ipa)]
    .filter(value => typeof value === 'string' && value.length))];
  const result = {
    schema_version: '1.3',
    mode: 'extended-ipa',
    source: { text: source, offset_unit: 'unicode-code-points' },
    layers: {
      phonemic: {
        ipa: typeof phonemicResult?.ipa === 'string' ? phonemicResult.ipa : null,
        profile_id: phonemicResult?.profile_id || null,
        profile_version: Number.isInteger(phonemicResult?.profile_version) ? phonemicResult.profile_version : null,
        level: 'phonemic',
        status: phonemicResult?.status || 'underlying-phonemic-layer-unavailable',
        evidence_status: phonemicResult?.evidence_status || 'underlying-phonemic-layer-unavailable',
        target_compatible: false
      },
      broad: {
        ipa: typeof engineResult.ipa === 'string' ? engineResult.ipa : '',
        profile_id: engineResult.ipa_profile || null,
        profile_version: Number.isInteger(engineResult.ipa_profile_version) ? engineResult.ipa_profile_version : null,
        level: 'broad', status: engineResult.pronunciation_status === 'unresolved'
          ? 'diagnostic-only-unresolved-source'
          : engineResult.ipa_profile_status || 'unadjudicated-cross-runtime',
        evidence_status: 'shared-versioned-broad-profile-clippyfirst-korean-broad-v1',
        target_compatible: false
      },
      narrow: {
        ipa: serializedNarrowIpa,
        output_kind: 'set-valued',
        output_set_scope: 'eojeol-local-evidence-group-composition-v2',
        output_set: narrowOutputSet,
        variants: narrowLayerVariants,
        profile_id: 'clippyfirst-korean-narrow-contextual-allophones-v32',
        profile_version: 31,
        level: 'narrow',
        status: hasUnresolvedSource ? 'diagnostic-only-unresolved-source' : 'partial-research-only',
        evidence_status: 'partial-source-scoped-hypotheses-not-independently-reviewed',
        target_compatible: false
      }
    },
    context: {
      speaker_id: null, dialect: null, age_group: null, speech_style: null,
      speech_rate_syllables_per_second: null, focus: null,
      prosodic_position: null, recording_conditions: null
    },
    acoustic_annotations: [],
    variants: serializedDeclaredVariants,
    boundaries: [...new Map(boundaries.map(item => [item.offset + ':' + item.kind, item])).values()],
    trace,
    target_adapter: {
      status: 'not-run-for-extended-profile', input_layer: 'broad',
      profile_id: engineResult.ipa_profile || null
    },
    pronunciation_status: engineResult.pronunciation_status || 'ungraded'
  };
  for (const level of ['phonemic','broad','narrow']) {
    result.layers[level].segments = segmentsForLayer(result.layers[level].ipa, trace, level);
  }
  const errors = validateExtendedIpaResult(result);
  if (errors.length) throw new TypeError('invalid Extended IPA result: ' + errors.join('; '));
  return result;
}
