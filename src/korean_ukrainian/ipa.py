from __future__ import annotations
import unicodedata
from .phonology import Syllable, CONSONANT_PHONEMES, VOWEL_IPA, split_coda
FORTIS={"ㄲ":"k͈","ㄸ":"t͈","ㅃ":"p͈","ㅆ":"s͈","ㅉ":"tɕ͈"}
ASPIRATED={"ㅋ":"kʰ","ㅌ":"tʰ","ㅍ":"pʰ","ㅊ":"tɕʰ"}
LENIS={"ㄱ":"k","ㄷ":"t","ㅂ":"p","ㅅ":"s","ㅈ":"tɕ"}
# Partial narrow profile: lenis /s/ is modeled as aspirated [sʰ], with a
# conservative [ɕʰ] candidate only before /i, ye, ya/ (ㅣ, ㅖ, ㅑ).
# Kang (2010) reports acoustic palatalization/coarticulation in those contexts;
# /yu, yo/ have a distinct spectral pattern. This is not a categorical rule.
# https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART001444770
_NARROW_HIGH_FRONT_SIBILANT_NUCLEI={"ㅣ","ㅖ","ㅑ"}
# Source-scoped Korean coronal-nasal palatalization shared by Native broad
# and Narrow: [ɲ] before selected /j/-initial nuclei and same-word affricates.
# Kim (2011, UCL thesis) summarizes Lee (1996) for [nj]/[ɲ] before /j/ and
# /tɕ, tɕ͈, tɕʰ/; the coda-before-affricate part remains secondary description.
# Kim Han-joong (2026) directly studies [ɲ] with ultrasound and finds place
# varies with preceding context (velar predecessors pull it back).
# Keep /i/ out: Ha & Hwang (2025) find /n/ remains alveolar before /i/.
# Lee & Lee (2006) challenge generalizing /n/-insertion/coalescence to all C.y.
# Ahn (2009) studies initial /n/-deletion, not a general [ɲ] rule.
# https://discovery.ucl.ac.uk/id/eprint/1324541/1/1324541.pdf
# https://doi.org/10.15811/jkl.2025..115.010
# https://doi.org/10.15811/jkl.2026..119.014
_PALATALIZED_NASAL_GLIDE_NUCLEI={"ㅑ","ㅒ","ㅕ","ㅖ","ㅛ","ㅠ"}
_PALATALIZING_AFFRICATE_ONSETS={"ㅈ","ㅉ","ㅊ"}
# High-front vocoids for a research-only lateral coarticulation candidate.
_NARROW_HIGH_FRONT_VOCOID_NUCLEI={"ㅣ","ㅑ","ㅒ","ㅕ","ㅖ","ㅛ","ㅠ"}
_NARROW_H_GLIDE_NUCLEI={"ㅑ","ㅒ","ㅕ","ㅖ","ㅛ","ㅠ"}
_NARROW_H_ROUNDED_NUCLEI={"ㅗ","ㅜ"}
CODA={"ㄱ":"k̚","ㄲ":"k̚","ㄳ":"k̚","ㄴ":"n","ㄵ":"n","ㄶ":"n","ㄷ":"t̚","ㄹ":"l","ㄺ":"k̚","ㄻ":"m","ㄼ":"l","ㄽ":"l","ㄾ":"l","ㄿ":"p̚","ㅀ":"l","ㅁ":"m","ㅂ":"p̚","ㅄ":"p̚","ㅅ":"t̚","ㅆ":"t̚","ㅇ":"ŋ","ㅈ":"t̚","ㅊ":"t̚","ㅋ":"k̚","ㅌ":"t̚","ㅍ":"p̚","ㅎ":"t̚"}


_CODA_LATERAL_BACK_VOWELS={"ㅏ","ㅓ","ㅗ","ㅜ","ㅡ"}
_CODA_LATERAL_FRONT_VOWELS={"ㅐ","ㅔ","ㅣ"}
_CODA_LATERAL_LABIAL_ONSETS={"ㅂ","ㅃ","ㅍ","ㅁ"}
_CODA_LATERAL_VELAR_ONSETS={"ㄱ","ㄲ","ㅋ"}
_CODA_LATERAL_ALVEOLAR_ONSETS={"ㄷ","ㄸ","ㅌ","ㄴ","ㄹ","ㅅ","ㅆ"}
_CODA_LATERAL_POSTALVEOLAR_ONSETS={"ㅈ","ㅉ","ㅊ"}
_CODA_LATERAL_SIBILANT_ONSETS={"ㅅ","ㅆ"}


def _coda_lateral_source_conditioning(
    items:list[Syllable], index:int, *, pre_h:bool, pre_consonantal:bool, word_final:bool
)->dict[str,object]:
    syllable=items[index]
    if syllable.nucleus in _CODA_LATERAL_BACK_VOWELS:
        preceding_vowel_class="back"
        preceding_vowel_effect="lower_cog_back_vs_front"
    elif syllable.nucleus in _CODA_LATERAL_FRONT_VOWELS:
        preceding_vowel_class="front"
        preceding_vowel_effect="front_vowel_reference"
    else:
        preceding_vowel_class="not_modeled_diphthong_or_unknown"
        preceding_vowel_effect="not_modeled_diphthong_or_unknown"

    next_syllable=items[index+1] if index+1<len(items) and syllable.boundary_after!="word" else None
    next_onset=next_syllable.onset if next_syllable else None
    if pre_h:
        following_consonant_place="glottal"
    elif next_onset in _CODA_LATERAL_LABIAL_ONSETS:
        following_consonant_place="labial"
    elif next_onset in _CODA_LATERAL_VELAR_ONSETS:
        following_consonant_place="velar"
    elif (next_onset in _CODA_LATERAL_POSTALVEOLAR_ONSETS
          or (next_onset in _CODA_LATERAL_SIBILANT_ONSETS and next_syllable.nucleus in _NARROW_HIGH_FRONT_SIBILANT_NUCLEI)):
        following_consonant_place="post_alveolar"
    elif next_onset in _CODA_LATERAL_ALVEOLAR_ONSETS or next_onset in _CODA_LATERAL_SIBILANT_ONSETS:
        following_consonant_place="alveolar"
    elif word_final:
        following_consonant_place="none"
    else:
        following_consonant_place="unknown"

    word_start=index
    while word_start>0 and items[word_start-1].boundary_after!="word":
        word_start-=1
    word_end=index
    while word_end<len(items)-1 and items[word_end].boundary_after!="word":
        word_end+=1
    word_syllable_count=word_end-word_start+1
    if word_final and word_syllable_count==1:
        word_position="monosyllabic_word_final"
        word_length_effect="monosyllabic_word_final_reference"
    elif word_final:
        word_position="polysyllabic_word_final"
        word_length_effect="higher_cog_than_monosyllabic_word_final"
    elif pre_h or pre_consonantal:
        word_position="polysyllabic_word_medial" if word_syllable_count>1 else "unknown"
        word_length_effect="higher_cog_than_monosyllabic_word_final" if word_syllable_count>1 else "unknown"
    else:
        word_position="unknown"
        word_length_effect="unknown"

    if following_consonant_place in {"labial","velar","glottal"}:
        following_place_effect="lower_cog_than_alveolar_reference"
    elif following_consonant_place=="post_alveolar":
        following_place_effect="not_significant_vs_alveolar_reference"
    elif following_consonant_place=="alveolar":
        following_place_effect="alveolar_reference"
    elif following_consonant_place=="none":
        following_place_effect="not_modeled_word_final"
    else:
        following_place_effect="unknown"

    geminate=pre_consonantal and index+1<len(items) and items[index+1].onset=="ㄹ"
    result={
        "preceding_vowel_class":preceding_vowel_class,
        "following_consonant_place":following_consonant_place,
        "word_position":word_position,
        "prosodic_environment":"geminate" if geminate else word_position,
        "segmental_context":"pre_h" if pre_h else "preconsonantal" if pre_consonantal else "word_final",
        "study_effects":{
            "preceding_vowel":preceding_vowel_effect,
            "following_place":following_place_effect,
            "prosody":"mixed_measure_specific_evidence" if geminate else word_length_effect,
            "pause":"not_observable_from_orthography",
        },
        "interpretation":"gradient_group_effects_not_token_prediction",
    }
    if geminate:
        result["geminate_evidence"]={
            "crosby_2021_f3_vs_word_initial":"lower_f3_129_86_hz_p_0_0174",
            "crosby_2021_auditory_place":"6_of_275_retroflex",
            "crosby_seo_2025_normalized_cog_vs_monosyllabic_word_final":"not_significant_minus_19_87_hz_p_0_719",
            "interpretation":"measure_dependent_not_categorical",
        }
    return result


def onset_ipa(s:Syllable,index:int,items:list[Syllable],*,phonemic=False,level="broad",palatalize_nasals=True)->list[str]:
    c=s.onset
    if c=="ㅇ": return []
    if (not phonemic and palatalize_nasals and c=="ㄴ"
            and s.nucleus in _PALATALIZED_NASAL_GLIDE_NUCLEI):
        return ["ɲ"]
    if not phonemic and level=="narrow" and c=="ㅅ":
        return ["ɕʰ" if s.nucleus in _NARROW_HIGH_FRONT_SIBILANT_NUCLEI else "sʰ"]
    if c in FORTIS: return [FORTIS[c] if not phonemic else CONSONANT_PHONEMES[c].strip("/")]
    if c in ASPIRATED: return [ASPIRATED[c] if not phonemic else CONSONANT_PHONEMES[c].strip("/")]
    if c=="ㄹ":
        # Surface ㄹ is [l] after a realized liquid coda (e.g. 신라, 칼날).
        if index>0 and items[index-1].coda=="ㄹ": return ["l"]
        return ["ɾ"]
    if c=="ㅎ":
        if not phonemic and level=="narrow":
            # Narrow profile v11: Table 4.6 lists [ʝ]/[ɣ]/[β]/[ɦ] as voiced counterparts
            # in word-medial position. Their vowel mapping below pairs these with
            # the word-initial [ç]/[x]/[ɸʷ]/[h] contexts (Shin, Kiaer & Cha 2012, p.77).
            # This branch precedes the word-initial [ç]/[x] realizations.
            if index>0:
                previous=items[index-1]
                if previous.boundary_after!="word" and previous.coda=="":
                    if s.nucleus=="ㅣ" or s.nucleus in _NARROW_H_GLIDE_NUCLEI:
                        return ["ʝ"]
                    if s.nucleus=="ㅡ":
                        return ["ɣ"]
                    if s.nucleus in _NARROW_H_ROUNDED_NUCLEI:
                        return ["β"]
                    return ["ɦ"]
            # Word-initial Seoul allophones remain distinct from medial voiced
            # allophones. Post-sonorant weakening/deletion remains variable.
            word_initial=index==0 or items[index-1].boundary_after=="word"
            if word_initial:
                if s.nucleus=="ㅣ" or s.nucleus in _NARROW_H_GLIDE_NUCLEI:
                    return ["ç"]
                if s.nucleus=="ㅡ":
                    return ["x"]
                if s.nucleus in _NARROW_H_ROUNDED_NUCLEI:
                    return ["ɸʷ"]
            elif index>0 and items[index-1].coda in {"ㄴ","ㄹ","ㅁ","ㅇ","ㄵ","ㄶ","ㄻ","ㄼ","ㄽ","ㄾ","ㅀ"}:
                # Preserve place coarticulation before /i,j/ after a sonorant,
                # but do not choose a voiced phone: /h/-lenition is variable.
                if s.nucleus=="ㅣ" or s.nucleus in _NARROW_H_GLIDE_NUCLEI:
                    return ["ç"]
        return ["h"]
    if c in LENIS:
        if phonemic: return [CONSONANT_PHONEMES[c].strip("/")]
        if c in {"ㄱ","ㄷ","ㅂ","ㅈ"} and index>0:
            previous=items[index-1]
            # Broad surface voicing of lenis stops after a vowel or sonorant.
            # ㅈ is represented as [dʑ] in the same environment.
            if previous.coda=="" or previous.coda in {"ㄴ","ㄹ","ㅁ","ㅇ"}:
                voiced={"ㄱ":"ɡ","ㄷ":"d","ㅂ":"b","ㅈ":"dʑ"}
                return [voiced[c]]
        return [LENIS[c]]
    return [CONSONANT_PHONEMES[c].strip("/")]

NARROW_REFERENCE_VOWEL_QUALITY_BY_HANGUL = {
    "ㅏ": ("a", "a̠"), "ㅑ": ("a", "a̠"), "ㅘ": ("a", "a̠"),
    "ㅓ": ("ʌ", "ʌ̹"), "ㅕ": ("ʌ", "ʌ̹"), "ㅝ": ("ʌ", "ʌ̹"),
    "ㅗ": ("o", "o̞"),
    "ㅔ": ("e", "e̞"), "ㅖ": ("e", "e̞"), "ㅞ": ("e", "e̞"),
    "ㅐ": ("ɛ", "ɛ̝"), "ㅒ": ("ɛ", "ɛ̝"), "ㅙ": ("ɛ", "ɛ̝"),
    "ㅚ": ("ø", "ø̞"),
}


def _narrow_reference_vowel_quality(value:str, source_nucleus:str)->list[str]:
    """Apply the v35 source-nucleus-conditioned Narrow reference profile.

    The /a/, /ʌ/, /o/ and /e/ series retain their established shared targets.
    v35 additionally selects [ɛ̝] for ㅐ/ㅒ/ㅙ and [ø̞] for ㅚ as the project's
    primary reference-profile convention. SIGMORPHON's [ɛ] and [e̞] notations
    remain separate candidate-oracle alternatives. These are profile decisions,
    not claims of universal or speaker-matched acoustic realization.
    The glide-bearing /jo/ nucleus ㅛ remains [jo], not [jo̞].
    """
    target=NARROW_REFERENCE_VOWEL_QUALITY_BY_HANGUL.get(source_nucleus)
    if not target:
        return [value]
    base,replacement=target
    chars=list(unicodedata.normalize("NFD",value))
    index=next((i for i in range(len(chars)-1,-1,-1) if chars[i]==base),None)
    if index is None or (index+1<len(chars) and unicodedata.combining(chars[index+1])):
        return [value]
    chars[index:index+1]=list(unicodedata.normalize("NFD",replacement))
    return [unicodedata.normalize("NFC","".join(chars))]


def nucleus_ipa(s:Syllable,*,phonemic=False,genitive_particle=False,level="broad")->list[str]:
    # NIKL Standard Pronunciation Rule 5, exception 1:
    # https://www.korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0002
    # verbal forms with 져/쪄/쳐 are [저/쩌/처]. The official explanation
    # attributes this to the restriction against [j] immediately after the
    # palatal affricates ㅈ/ㅉ/ㅊ. Keep the glide in phonemic mode; absorb it
    # only in the broad surface-IPA representation.
    if not phonemic and s.nucleus=="ㅕ" and s.onset in {"ㅈ","ㅉ","ㅊ"}:
        return _narrow_reference_vowel_quality("ʌ",s.nucleus) if level=="narrow" else ["ʌ"]
    # Exact genitive-particle forms retain the principal project /ɰi/ form; Rule 5's [e]
    # alternative is emitted separately. Non-initial lexical ㅢ keeps [i].
    if not phonemic and genitive_particle and s.nucleus=="ㅢ":
        return ["ɰi"]
    # NIKL Rule 5(다만 3): ㅢ in a consonant-onset syllable is [i],
    # except when that onset is a preceding coda resyllabified by liaison.
    # Rule 5 commentary explicitly gives 협의[혀븨] as this exception.
    if s.nucleus=="ㅢ" and s.onset!="ㅇ" and not s.onset_from_coda and not phonemic:
        return ["i"]
    nucleus=VOWEL_IPA[s.nucleus][0]
    return _narrow_reference_vowel_quality(nucleus,s.nucleus) if level=="narrow" else [nucleus]

def coda_ipa(coda:str,*,phonemic=False,palatalized_nasal=False)->list[str]:
    if not coda:return []
    if not phonemic and palatalized_nasal and coda=="ㄴ":
        return ["ɲ"]
    if phonemic:return [CONSONANT_PHONEMES[c].strip("/") for c in split_coda(coda)]
    return [CODA[coda]] if coda in CODA else [CODA[c] for c in split_coda(coda)]

def render_syllable_sequence(items:list[Syllable],rendered:list[str])->str:
    ipa=rendered[0] if rendered else ""
    for i in range(1,len(rendered)):
        separator=" " if items[i-1].boundary_after=="word" else "."
        ipa+=separator+rendered[i]
    return ipa

def _serialize_narrow_affricates(value:str)->str:
    """Use explicit IPA tie bars for single Korean affricate segments in Narrow."""
    return value.replace("tɕ","t͡ɕ").replace("dʑ","d͡ʑ")

_NIKL_GENITIVE_UI_PARTICLE_FORMS={"그놈의","자신의"}
_NIKL_EXACT_UI_VARIANT_FORMS={"삶의"}
# Exact NIKL readings remain separate from benchmark-correlated IPA candidates.
_NIKL_STANDARD_PRONUNCIATION_URL="https://www.korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0002"
_NIKL_GENITIVE_UI_QNA_URLS={
    "그놈의":"https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=90&pageIndex=1&qna_seq=334585",
    "자신의":"https://www.korean.go.kr/front/onlineQna/onlineQnaView.do?mn_id=90&pageIndex=1&qna_seq=335190",
}
_UGTPHON_REFERENCE_IPA_URLS=[
    "https://github.com/naver-ai/UGTPHON",
    "https://aclanthology.org/2026.findings-emnlp.1020/",
]
_LEE_2023_MID_FRONT_VOWEL_URL="https://doi.org/10.17959/sppm.2023.29.2.193"
def _word_start_index(items:list[Syllable],index:int)->int:
    start=index
    while start>0 and items[start-1].boundary_after!="word":
        start-=1
    return start


def _word_form_at(items:list[Syllable],index:int)->str:
    start=_word_start_index(items,index)
    end=index
    while end+1<len(items) and items[end].boundary_after!="word":
        end+=1
    return "".join(item.text for item in items[start:end+1])

def _oe_diphthong_variant(ipa: str) -> str:
    """Replace the full monophthongal ㅚ target; never leak its [ ̞ ] mark onto [we]."""
    value = str(ipa)
    return value.replace("ø̞", "we", 1) if "ø̞" in value else value.replace("ø", "we", 1)


def generate_vowel_variants(items:list[Syllable],rendered:list[str],*,level="broad",source_items:list[Syllable]|None=None)->list[dict]:
    if level=="narrow":
        source_items=source_items if source_items is not None else items
        variants=[]
        lee_ref="https://doi.org/10.1017/S0025100300004758"
        crosby_ref="https://doi.org/10.3765/plsa.v6i1.5002"
        socioling_ref="https://doi.org/10.20405/kl.2024.02.102.63"
        crosby_2025_ref="https://doi.org/10.13064/ksss.2025.17.3.001"
        shibata_ema_ref="https://doi.org/10.21437/issp.2024-5"
        liquid_ref="https://www.korean.go.kr/kornorms/regltn/regltnView.do?regltn_code=0002"
        nasal_ref="https://discovery.ucl.ac.uk/id/eprint/1324541/1/1324541.pdf"
        nui_palatalization_ref="https://doi.org/10.17959/sppm.2014.20.2.229"
        wiktionary_korean_ipa_ref="https://en.wiktionary.org/w/index.php?title=Appendix:Korean_pronunciation&oldid=80470052"
        kim_coda_ref="https://doi.org/10.1006/JPHO.1996.0016"
        cha_coda_ref="https://doi.org/10.13064/ksss.2026.18.1.021"
        coda_stop_place={"ㄱ":"k","ㄲ":"k","ㅋ":"k","ㄳ":"k","ㄺ":"k","ㄷ":"t","ㅅ":"t","ㅆ":"t","ㅈ":"t","ㅉ":"t","ㅊ":"t","ㅌ":"t","ㅂ":"p","ㅍ":"p","ㄿ":"p","ㅄ":"p"}
        for i,syllable in enumerate(items):
            # Preserve source orthography: ordered rules can rewrite ㅢ to ㅣ before IPA candidates are generated.
            source_syllable=source_items[i] if i<len(source_items) else syllable
            # Chung (2007, pp. 27–31) describes source-conditioned palatal
            # place for /s, s', n, l, r/ before /i, y, ɨ/. Keep these additional
            # segmental realizations as explicit candidates; the primary
            # narrow string is not changed without speaker/token adjudication.
            palatalization_ref="https://linguistics.uconn.edu/wp-content/uploads/sites/1842/2020/05/ChungI-2007-Ecology-of-PF-A-study-of-Korean-Phonology-and-Morphology-in-a-Derivational-Approach.pdf"
            palatalization_nuclei={"ㅣ","ㅟ","ㅡ"}
            # Wiktionary's Korean IPA appendix specifies [kx] before /ɯ/
            # and [cç] before /i,j/ for aspirated velar /kʰ/. The benchmark's
            # [kç] spelling is retained as a separate notation candidate.
            if rendered[i].startswith("kʰ"):
                if source_syllable.nucleus=="ㅡ":
                    alternate=list(rendered)
                    alternate[i]="kx"+alternate[i][len("kʰ"):]
                    variants.append({
                        "layer":"narrow","syllable_indices":[i],"ipa":render_syllable_sequence(items,alternate),
                        "note":"Wiktionary Appendix:Korean pronunciation (note 5) describes /kʰ/ before /ɯ/ as [kx]. Candidate only; no speaker-matched audio.",
                        "vowels":["ㅋ [kx] before ㅡ"],"evidence_status":"source-scoped-velar-frication-candidate-only",
                        "evidence_refs":[wiktionary_korean_ipa_ref],"environment":"onset ㅋ /kʰ/ before ㅡ /ɯ/",
                        "uncertainty":"Community-maintained reference convention; no speaker-matched acoustic evidence for this token.",
                        "selected":False,
                    })
                elif source_syllable.nucleus=="ㅣ":
                    for replacement,status,refs,note in [
                        ("cç","source-scoped-velar-palatalization-candidate-only",[wiktionary_korean_ipa_ref],"Source describes [cç] before /i/."),
                        ("kç","benchmark-correlated-IPA-notation-candidate-only",[wiktionary_korean_ipa_ref,"https://github.com/sigmorphon/2021-task1","https://aclanthology.org/2026.findings-emnlp.1020/"],"Benchmark references use [kç] as a notation candidate distinct from the source's [cç]."),
                    ]:
                        alternate=list(rendered)
                        alternate[i]=replacement+alternate[i][len("kʰ"):]
                        variants.append({
                            "layer":"narrow","syllable_indices":[i],"ipa":render_syllable_sequence(items,alternate),
                            "note":note+" Keep unselected; the exact token realization is not independently adjudicated.",
                            "vowels":["ㅋ palatalized release before ㅣ"],"evidence_status":status,
                            "evidence_refs":refs,"environment":"onset ㅋ /kʰ/ before ㅣ /i/",
                            "uncertainty":"The appendix gives [cç]; [kç] is a separate benchmark transcription-style candidate, not an asserted phonetic identity.",
                            "selected":False,
                        })
                elif source_syllable.nucleus in {"ㅑ","ㅒ","ㅕ","ㅖ","ㅛ","ㅠ"} and rendered[i].startswith("kʰj"):
                    for replacement,status,refs in [
                        ("cçj","source-scoped-velar-palatalization-candidate-only",[wiktionary_korean_ipa_ref]),
                        ("kçj","benchmark-correlated-IPA-notation-candidate-only",[wiktionary_korean_ipa_ref,"https://github.com/sigmorphon/2021-task1","https://aclanthology.org/2026.findings-emnlp.1020/"]),
                    ]:
                        alternate=list(rendered)
                        alternate[i]=replacement+alternate[i][len("kʰj"):]
                        variants.append({
                            "layer":"narrow","syllable_indices":[i],"ipa":render_syllable_sequence(items,alternate),
                            "note":"Context-conditioned palatalized /kʰ/ before a /j/-initial nucleus; candidate only, with yod retained.",
                            "vowels":["ㅋ palatalized release before /j/"],"evidence_status":status,
                            "evidence_refs":refs,"environment":"onset ㅋ /kʰ/ before /j/-initial vowel",
                            "uncertainty":"Community-maintained source convention and benchmark IPA notation; no speaker-matched acoustic evidence.",
                            "selected":False,
                        })
            if source_syllable.onset=="ㄴ" and source_syllable.nucleus in {"ㅟ","ㅡ"} and rendered[i].startswith("n"):
                alternate=list(rendered)
                alternate[i]="ɲ"+alternate[i][1:]
                variants.append({
                    "layer":"narrow","syllable_indices":[i],
                    "ipa":render_syllable_sequence(items,alternate),
                    "note":"Chung (2007, Chapter 2 §4, pp. 27–31) describes /n/ as palatal [ɲ] before /i, y, ɨ/. This extends the project candidate to the corresponding Hangul nuclei ㅣ, ㅟ and ㅡ; it remains unselected because the corpus token has no speaker/audio adjudication. "+palatalization_ref,
                    "vowels":["onset ㄴ [ɲ] before ㅟ/ㅡ"],
                    "evidence_status":"source-supported-coronal-palatalization-candidate-only",
                    "evidence_refs":[palatalization_ref],
                    "environment":"onset ㄴ before high-front/high-central nucleus ㅟ/ㅡ",
                    "uncertainty":"The dissertation gives a general phonological description, but speaker, dialect, age and style are not identified for this token. Candidate only; primary [n] is preserved.",
                    "selected":False,
                })
            if source_syllable.onset=="ㄹ" and source_syllable.nucleus in palatalization_nuclei and rendered[i].startswith("ɾ"):
                alternate=list(rendered)
                alternate[i]="ɾʲ"+alternate[i][1:]
                variants.append({
                    "layer":"narrow","syllable_indices":[i],
                    "ipa":render_syllable_sequence(items,alternate),
                    "note":"Chung (2007, Chapter 2 §4, pp. 27–31) describes the onset flap /r/ as lamino-palatal [rʲ] before /i, y, ɨ/. [ɾʲ] is the project's explicit IPA approximation; it is exposed as an unselected candidate only. "+palatalization_ref,
                    "vowels":["onset ㄹ [ɾʲ] before ㅣ/ㅟ/ㅡ"],
                    "evidence_status":"source-supported-coronal-palatalization-candidate-only",
                    "evidence_refs":[palatalization_ref],
                    "environment":"intervocalic/onset ㄹ before high-front/high-central nucleus ㅣ/ㅟ/ㅡ",
                    "uncertainty":"The source describes a palatalized flap but does not identify this token's speaker or dialect. [ɾʲ] is a notation mapping, not an acoustic measurement.",
                    "selected":False,
                })
            if source_syllable.onset=="ㅅ" and source_syllable.nucleus in {"ㅟ","ㅡ","ㅢ"} and rendered[i].startswith("s"):
                alternate=list(rendered)
                alternate[i]="ɕʰ"+alternate[i][len("sʰ"):] if alternate[i].startswith("sʰ") else "ɕ"+alternate[i][1:]
                variants.append({
                    "layer":"narrow","syllable_indices":[i],
                    "ipa":render_syllable_sequence(items,alternate),
                    "note":"Chung (2007, Chapter 2 §4, pp. 27–31) describes /s/ as alveolo-palatal [ɕ] before /i, y, ɨ/. The project retains its existing aspiration convention and exposes [ɕʰ]/[ɕ͈] before ㅟ/ㅡ and post-consonantal ㅢ (read [i]) as unselected candidates. "+palatalization_ref,
                    "vowels":["onset ㅅ [ɕʰ]/[ɕ͈] before ㅟ/ㅡ/ㅢ"],
                    "evidence_status":"source-supported-coronal-palatalization-candidate-only",
                    "evidence_refs":[palatalization_ref]+(["SRC-NIKL-PRON"] if source_syllable.nucleus=="ㅢ" else []),
                    "source_conditioning":({"source_onset":source_syllable.onset,"source_nucleus":"ㅢ","standard_nucleus_realization":"[i] under NIKL Rule 5"} if source_syllable.nucleus=="ㅢ" else {}),
                    "environment":"onset ㅅ before ㅟ/ㅡ/ㅢ",
                    "uncertainty":"The source's transcription does not independently settle aspiration in the project's narrow convention; candidate only.",
                    "selected":False,
                })
            if source_syllable.nucleus=="ㅟ" and source_syllable.onset in {"ㅅ","ㅆ"}:
                source_prefix="sʰ" if source_syllable.onset=="ㅅ" else "s͈"
                palatal_prefix="ɕʰ" if source_syllable.onset=="ㅅ" else "ɕ͈"
                postalveolar_prefix="ʃʰ" if source_syllable.onset=="ㅅ" else "ʃ͈"
                if rendered[i].startswith(source_prefix):
                    alternate=list(rendered)
                    alternate[i]=postalveolar_prefix+alternate[i][len(source_prefix):]
                elif rendered[i].startswith(palatal_prefix):
                    alternate=list(rendered)
                    alternate[i]=postalveolar_prefix+alternate[i][len(palatal_prefix):]
                else:
                    alternate=None
                if alternate is not None:
                    variants.append({
                        "layer":"narrow","syllable_indices":[i],
                        "ipa":render_syllable_sequence(items,alternate),
                        "note":"Wiktionary Appendix:Korean pronunciation (note 7) describes /s,s͈/ as [ʃʰ,ʃ͈] before /y,ɥ/. Candidate only; [ʃ͈] is marginal. "+wiktionary_korean_ipa_ref,
                        "vowels":["sibilant postalveolarization before ㅟ"],
                        "evidence_status":"source-scoped-postalveolar-sibilant-candidate-only",
                        "evidence_refs":[wiktionary_korean_ipa_ref],
                        "environment":"onset ㅅ/ㅆ before ㅟ /y~ɥi/",
                        "uncertainty":"Community-maintained source describes the postalveolar allophone; no speaker-matched audio or independent token adjudication.",
                        "selected":False,
                    })
            if source_syllable.nucleus=="ㅟ" and source_syllable.onset in {"ㅅ","ㅆ"}:
                source_prefix="sʰ" if source_syllable.onset=="ㅅ" else "s͈"
                palatal_prefix="ɕʰ" if source_syllable.onset=="ㅅ" else "ɕ͈"
                postalveolar_prefix="ʃʰ" if source_syllable.onset=="ㅅ" else "ʃ͈"
                if rendered[i].startswith(source_prefix+"y"):
                    for replacement in (palatal_prefix+"ɥi", postalveolar_prefix+"ɥi"):
                        alternate=list(rendered)
                        alternate[i]=replacement+alternate[i][len(source_prefix+"y"):]
                        variants.append({
                            "layer":"narrow","syllable_indices":[i],
                            "ipa":render_syllable_sequence(items,alternate),
                            "note":"This composes the source-described sibilant palatalization and rounded-front glide realization. The exact combined sequence is not independently acoustically adjudicated; candidate only.",
                            "vowels":["sibilant + ㅟ iterative palatalization/glide interaction"],
                            "evidence_status":"source-scoped-iterative-palatalization-candidate-only",
                            "evidence_refs":[wiktionary_korean_ipa_ref,"https://doi.org/10.1017/9781108292351"],
                            "environment":"onset ㅅ/ㅆ before ㅟ /y/ with optional [ɥi] glide",
                            "uncertainty":"The two sources describe the component tendencies separately; the combined [ɕ/ʃ + ɥi] realization is not directly measured for this token. [ʃ͈] is marginal.",
                            "selected":False,
                        })
            # Resyllabified ㅅ from coda ㅄ also palatalizes before vowel-initial ㅣ.
            if (i>0 and source_syllable.onset=="ㅇ" and source_syllable.nucleus=="ㅣ"
                    and source_items[i-1].coda=="ㅄ" and source_items[i-1].boundary_after!="word"
                    and rendered[i].startswith("s͈")):
                alternate=list(rendered)
                alternate[i]="ɕ͈"+alternate[i][len("s͈"):]
                variants.append({
                    "layer":"narrow","syllable_indices":[i],
                    "ipa":render_syllable_sequence(items,alternate),
                    "note":"The ㅅ component of coda ㅄ is resyllabified before vowel-initial ㅣ; expose the source-described [ɕ͈] palatalized sibilant as an unselected candidate.",
                    "vowels":["resyllabified ㅄ [ɕ͈] before ㅣ"],
                    "evidence_status":"source-supported-coronal-palatalization-candidate-only",
                    "evidence_refs":[palatalization_ref],
                    "environment":"same-word coda ㅄ + vowel-initial ㅣ; resyllabified fortis sibilant",
                    "uncertainty":"The general sibilant palatalization description is source-supported, but this token's speaker/dialect realization is not independently adjudicated.",
                    "source_conditioning":{"previous_coda":"ㅄ","current_onset":"ㅇ","current_nucleus":"ㅣ","same_word":True},
                    "selected":False,
                })
            if (source_syllable.onset=="ㅆ" and source_syllable.nucleus in {"ㅣ","ㅟ","ㅡ","ㅢ"}
                    and rendered[i].startswith("s͈")):
                alternate=list(rendered)
                alternate[i]="ɕ͈"+alternate[i][len("s͈"):]
                variants.append({
                    "layer":"narrow","syllable_indices":[i],
                    "ipa":render_syllable_sequence(items,alternate),
                    "note":"Chung (2007, Chapter 2 §4, pp. 27–31) describes tense /s'/ as alveolo-palatal [ɕ'] before /i, y, ɨ/. [ɕ͈] is the project's IPA mapping and remains an unselected candidate. "+palatalization_ref,
                    "vowels":["onset ㅆ [ɕ͈] before ㅣ/ㅟ/ㅡ/ㅢ"],
                    "evidence_status":"source-supported-coronal-palatalization-candidate-only",
                    "evidence_refs":[palatalization_ref]+(["SRC-NIKL-PRON"] if source_syllable.nucleus=="ㅢ" else []),
                    "source_conditioning":({"source_onset":source_syllable.onset,"source_nucleus":"ㅢ","standard_nucleus_realization":"[i] under NIKL Rule 5"} if source_syllable.nucleus=="ㅢ" else {}),
                    "environment":"onset ㅆ before ㅣ/ㅟ/ㅡ/ㅢ",
                    "uncertainty":"The source uses a different laryngeal notation; this project mapping is approximate and unselected.",
                    "selected":False,
                })
            if i>0 and syllable.onset=="ㄹ" and rendered[i].startswith("ɾ"):
                previous=items[i-1]
                if previous.boundary_after!="word" and previous.coda=="":
                    alternate=list(rendered)
                    alternate[i]="ɭ"+alternate[i][1:]
                    variants.append({
                        "layer":"narrow", "syllable_indices":[i],
                        "ipa":render_syllable_sequence(items,alternate),
                        "note":("Conflicting descriptions for intervocalic onset /l/: Lee (1993, p.31) describes [ɭ], while Crosby & Dalola (2021) found 422/425 intervocalic liquids as [ɾ]. "
                                "Optional unselected variant; [ɾ] remains primary. " + lee_ref + " " + crosby_ref),
                        "vowels":["ㄹ [ɭ]"], "evidence_status":"conflicting-source-descriptions-variant-only",
                        "evidence_refs":[lee_ref,crosby_ref], "environment":"same-word intervocalic onset ㄹ",
                        "uncertainty":"Conflicting descriptions; speaker and dialect are unknown.", "selected":False,
                    })
            # A same-word ㄹㄹ geminate has a lateral first/coda member and a
            # second member before /i,j/. v33 selects the cited [ʎ] target
            # for the second member; [lʲ] remains a gradient alternative.
            # [ɭ] on the first member remains a separate optional interaction.
            if (i>0 and syllable.onset=="ㄹ" and items[i-1].coda=="ㄹ"
                    and items[i-1].boundary_after!="word"
                    and rendered[i-1].endswith("l") and (rendered[i].startswith("l") or rendered[i].startswith("ʎ"))):
                retroflex_pair=list(rendered)
                retroflex_pair[i-1]=retroflex_pair[i-1][:-1]+"ɭ"
                retroflex_pair[i]="ɭ"+rendered[i][1:]
                variants.append({
                    "layer":"narrow","syllable_indices":[i-1,i],
                    "ipa":render_syllable_sequence(items,retroflex_pair),
                    "note":"Wiktionary Appendix:Korean pronunciation (note 8) describes geminate /ll/ as [ɭɭ]. This is a source-specific unselected candidate; no speaker-matched audio is available. "+wiktionary_korean_ipa_ref,
                    "vowels":["geminate ㄹㄹ [ɭ.ɭ]"],
                    "evidence_status":"source-scoped-geminate-retroflex-lateral-candidate-only",
                    "evidence_refs":[wiktionary_korean_ipa_ref,crosby_ref],
                    "environment":"same-word coda ㄹ + onset ㄹ geminate, independent of following vowel",
                    "uncertainty":"Community-maintained transcription convention; shares Wiktionary lineage with SIGMORPHON/IPA-Dict and is not independent acoustic evidence.",
                    "selected":False,
                })
            if (i>0 and syllable.onset=="ㄹ" and items[i-1].coda=="ㄹ"
                    and items[i-1].boundary_after!="word"
                    and syllable.nucleus in _NARROW_HIGH_FRONT_VOCOID_NUCLEI
                    and rendered[i].startswith("ʎ")):
                alternate=list(rendered)
                alternate[i]="lʲ"+alternate[i][1:]
                variants.append({
                    "layer":"narrow", "syllable_indices":[i],
                    "ipa":render_syllable_sequence(items,alternate),
                    "note":("Conservative gradient alternative [lʲ] to the v33 profile's [ʎ] target. Crosby & Dalola (2021) measured F2 about 254.49 Hz higher for laterals before high-front vocoids and cite Kang (2017)'s [ʎ] description; the 2021 study supports coarticulatory palatalization, not a universal categorical phone. " + crosby_ref),
                    "vowels":["geminate ㄹ [lʲ] alternative to profile [ʎ]"], "evidence_status":"gradient-coarticulation-candidate-variant-only",
                    "evidence_refs":[crosby_ref], "environment":"second member of same-word ㄹㄹ geminate before /i,j/",
                    "uncertainty":"F2 is a gradient acoustic correlate; [lʲ] remains an unselected conservative alternative to the declared profile target [ʎ].",
                    "selected":False,
                })
                # Compose two separately described tendencies as a research
                # hypothesis: variable preconsonantal coda [ɭ] + palatal onset [ʎ].
                combined=list(rendered)
                combined[i-1]=combined[i-1][:-1]+"ɭ"
                combined[i]="ʎ"+combined[i][1:]
                variants.append({
                    "layer":"narrow", "syllable_indices":[i-1,i],
                    "ipa":render_syllable_sequence(items,combined),
                    "note":("Compositional interaction hypothesis only: Crosby & Dalola (2021) report retroflex laterals in preconsonantal positions and summarize Kang (2017)'s [ʎ] before /i,j/; Crosby (2024) reports speaker-conditioned coda retroflexion. These sources do not directly adjudicate the combined [ɭ.ʎ] sequence. " + crosby_ref + " " + socioling_ref),
                    "vowels":["coda ㄹ [ɭ] + onset ㄹ [ʎ]"], "evidence_status":"source-scoped-interaction-hypothesis-only",
                    "evidence_refs":[crosby_ref,socioling_ref],
                    "environment":"same-word coda ㄹ + onset ㄹ before /i,j/; composed [ɭ]+[ʎ] candidate",
                    "uncertainty":"This composes separately described tendencies; no source independently adjudicates this exact sequence or this token. Candidate only; speaker/audio evidence is required for selection.",
                    "selected":False,
                })
                # A second interaction hypothesis covers a liquid-assimilated
                # geminate /ll/ before /i,j/: both lateral timing slots may show
                # palatalization. This composes normative R006 liquid assimilation
                # with the source-described pre-/i,j/ palatal-lateral tendency;
                # no cited source directly adjudicates categorical [ʎʎ].
                palatal_pair=list(rendered)
                palatal_pair[i-1]=palatal_pair[i-1][:-1]+"ʎ"
                palatal_pair[i]="ʎ"+palatal_pair[i][1:]
                variants.append({
                    "layer":"narrow", "syllable_indices":[i-1,i],
                    "ipa":render_syllable_sequence(items,palatal_pair),
                    "note":("Compositional interaction hypothesis only: NIKL §§19–20 license /n+l/ liquid assimilation to a geminate lateral; Kang (2017), as summarized by Crosby & Dalola (2021), describes [ʎ] before /i,j/, while their acoustic study supports gradient palatalization rather than categorical [ʎ]. Applying [ʎ] to both members of the geminate is not directly adjudicated by these sources. " + crosby_ref + " " + socioling_ref),
                    "vowels":["geminate lateral [ʎ.ʎ] after liquid assimilation"],
                    "evidence_status":"source-scoped-geminate-palatalization-interaction-hypothesis-only",
                    "evidence_refs":[liquid_ref,crosby_ref,socioling_ref],
                    "environment":"same-word coda ㄴ/ㄹ + onset ㄹ after R006 liquid assimilation, before /i,j/; composed [ʎ.ʎ] candidate",
                    "uncertainty":"This combines a normative surface liquid-assimilation step with a gradient/secondary palatal-lateral description; categorical palatalization of both geminate members is unverified. Candidate only; audio and speaker/dialect evidence are required.",
                    "selected":False,
                })
            # Lee (1996), summarized in Kim (2011, p.23), describes
            # /n/ as [nj]/[ɲ] before alveopalatal affricates. Expose the
            # coda-before-affricate context as optional candidates only:
            # the thesis is a secondary description, not direct evidence
            # that every speaker categorically realizes [ɲ] here.
            if (syllable.coda=="ㄴ" and rendered[i].endswith("ɲ")
                    and i+1<len(items) and syllable.boundary_after!="word"
                    and items[i+1].onset in {"ㅈ","ㅉ","ㅊ"}):
                # Lee (1996), summarized by Kim (2011, §2.3), describes coda/onset
                # /n/ as palatalized [nj]/[ɲ] before alveolopalatal affricates.
                # The Narrow profile selects [ɲ] as its compact primary target;
                # preserve the explicitly described [nj] realization as an
                # unselected alternative. This is not generalized to /n/ before /i/.
                alternate=list(rendered)
                alternate[i]=alternate[i][:-1]+"nj"
                variants.append({
                    "layer":"narrow", "syllable_indices":[i],
                    "ipa":render_syllable_sequence(items,alternate),
                    "note":("Lee (1996), summarized in Kim (2011, §2.3, p.23), describes /n/ as [nj]/[ɲ] before /tɕ, tɕ͈, tɕʰ/. This profile selects compact [ɲ] in the exact coda-before-affricate environment and retains [nj] as the described alternative. " + nasal_ref),
                    "vowels":["coda ㄴ [nj] alternative before affricate; primary [ɲ]"],
                    "evidence_status":"secondary-description-coda-n-palatalization-variant-only",
                    "evidence_refs":[nasal_ref],
                    "environment":"same-word coda ㄴ before alveolopalatal affricate ㅈ/ㅉ/ㅊ",
                    "uncertainty":"The source is a descriptive account summarized by a secondary review, not a matched acoustic experiment; [ɲ] is a declared profile target, not a speaker-specific measurement.",
                    "selected":False,
                })
            # UGTPHON repeatedly writes the same coda-n-before-affricate
            # environment as [n], while SIGMORPHON retains the compact [ɲ].
            # Expose [n] as a corpus-reference notation alternative only; do
            # not change the primary or claim a speaker-independent allophone.
            if (syllable.coda=="ㄴ" and rendered[i].endswith("ɲ")
                    and i+1<len(items) and syllable.boundary_after!="word"
                    and items[i+1].onset in {"ㅈ","ㅉ","ㅊ"}):
                alternate=list(rendered)
                alternate[i]=alternate[i][:-1]+"n"
                variants.append({
                    "layer":"narrow","syllable_indices":[i],
                    "ipa":render_syllable_sequence(items,alternate),
                    "note":"UGTPHON's coda ㄴ-before-affricate references repeatedly use [n], while SIGMORPHON aligns with the selected [ɲ]. Expose [n] only as an unselected corpus-reference transcription alternative; the corpora are not speaker-matched acoustic gold.",
                    "vowels":["coda ㄴ [n] reference notation before affricate; primary [ɲ]"],
                    "evidence_status":"benchmark-correlated-coda-n-depalatalization-reference-candidate-only",
                    "evidence_refs":["https://github.com/naver-ai/UGTPHON","https://github.com/sigmorphon/2021-task1","https://aclanthology.org/2026.findings-emnlp.1020/"],
                    "environment":"same-word coda ㄴ before alveolopalatal affricate ㅈ/ㅉ/ㅊ; reference [n] alternative to primary [ɲ]",
                    "source_conditioning":{
                        "source_coda":"ㄴ","following_onset":items[i+1].onset,
                        "selected_primary":"ɲ","reference_alternative":"n",
                        "reference_corpora":["UGTPHON"],
                        "contrasting_corpora":["SIGMORPHON"],
                        "selection":"unselected-reference-notation-candidate"
                    },
                    "uncertainty":"The [n] correspondence is concentrated in UGTPHON; SIGMORPHON's same orthographic environments align with [ɲ]. This is a reference-convention alternative, not independent evidence for categorical depalatalization.",
                    "selected":False,
                })
            # Choi & Oh (2014) directly tested non-word-initial /nɨy/ (늬) in two
            # production experiments. After /ɨy/ monophthongizes to [i], they report
            # [ɲi], not [ni]. Keep the primary unchanged and expose only this exact
            # orthographic/positional environment as an unselected candidate.
            if (source_syllable.onset=="ㄴ" and source_syllable.nucleus=="ㅢ" and i>0
                    and source_items[i-1].boundary_after!="word"):
                alternate=list(rendered)
                alternate[i]="ɲi"
                variants.append({
                    "layer":"narrow", "syllable_indices":[i],
                    "ipa":render_syllable_sequence(items,alternate),
                    "note":("Choi & Oh (2014), two production experiments, report non-word-initial 늬 /nɨy/ as [ɲi] after /ɨy/ monophthongization to [i]. This is restricted to the studied ㄴ+ㅢ environment; it does not generalize to 니 or all /n+i/ sequences. " + nui_palatalization_ref),
                    "vowels":["non-word-initial 늬 [ɲi]"],
                    "evidence_status":"source-supported-nui-palatalization-candidate-only",
                    "evidence_refs":[nui_palatalization_ref],
                    "environment":"same-word non-word-initial onset ㄴ + ㅢ (늬), after /ɨy/→[i] monophthongization",
                    "source_conditioning":{
                        "word_position":"non_word_initial", "nucleus":"ㅢ",
                        "preceding_syllable_same_word":True,
                        "morphological_boundary":"not_inferred",
                        "speaker_dialect":"unknown"
                    },
                    "uncertainty":"The source directly studies the non-word-initial 늬 sequence, but the current token has no audio or speaker metadata. Keep [ɲi] optional; do not generalize to word-initial 늬, 니, or arbitrary onset ㄴ before ㅣ.",
                    "selected":False,
                })
            # Coda /l/ has a separate, sociophonetic retroflex variant. The
            # 2024 study finds higher rates word-finally and before /h/, with
            # strong dialect/gender/style effects; do not select [ɭ] without
            # speaker or audio evidence. Keep the canonical [l] untouched.
            if i>0 and items[i-1].coda=="ㄴ" and items[i-1].boundary_after!="word" and source_syllable.onset=="ㄴ" and source_syllable.nucleus in {"ㅑ","ㅒ","ㅕ","ㅖ","ㅛ","ㅠ"} and rendered[i].startswith("ɲ"):
                alternate=list(rendered)
                alternate[i]="n"+rendered[i][len("ɲ"):]
                variants.append({
                    "layer":"narrow","syllable_indices":[i],
                    "ipa":render_syllable_sequence(items,alternate),
                    "note":"Benchmark-correlated hypothesis: references repeatedly preserve [n.nj] for same-word coda ㄴ + onset ㄴ before a /j/-initial nucleus, unlike the broader /n/→[ɲ] candidate. The appendix does not specify this geminate-nasal exception.",
                    "vowels":["nasal depalatalization after coda ㄴ"],
                    "evidence_status":"benchmark-correlated-nasal-depalatalization-hypothesis-only",
                    "evidence_refs":["https://github.com/sigmorphon/2021-task1","https://aclanthology.org/2026.findings-emnlp.1020/","https://en.wiktionary.org/w/index.php?title=Appendix:Korean_pronunciation&oldid=80470052"],
                    "environment":"same-word coda ㄴ + onset ㄴ before /j/-initial nucleus",
                    "uncertainty":"Benchmark-correlated exception hypothesis only; no independent speaker-matched acoustic evidence.",
                    "selected":False,
                })
            if i>0 and items[i-1].coda in {"ㄴ","ㄹ","ㅁ","ㅇ"} and items[i-1].boundary_after!="word":
                onset=source_syllable.onset
                compound_tensing={
                    "ㄱ":[("ɡ","k͈"),("k͈","ɡ")],"ㄷ":[("d","t͈"),("t͈","d")],"ㅂ":[("b","p͈"),("p͈","b")],
                    "ㅈ":[("dʑ","tɕ͈"),("d͡ʑ","t͡ɕ͈"),("tɕ͈","dʑ"),("t͡ɕ͈","d͡ʑ")],
                }
                for old,new in compound_tensing.get(onset,[]):
                    if rendered[i].startswith(old):
                        alternate=list(rendered)
                        alternate[i]=new+alternate[i][len(old):]
                        variants.append({
                            "layer":"narrow","syllable_indices":[i],
                            "ipa":render_syllable_sequence(items,alternate),
                            "note":"Jeon (2023) reports variable lenis-onset tensification in Seoul Korean noun–noun compounds, conditioned by boundary strength, etymology, W2 length/onset, frequency and plausibility. Hangul adjacency alone does not prove a compound boundary.",
                            "vowels":["post-sonorant compound tensification"],
                            "evidence_status":"source-scoped-compound-tensification-candidate-only",
                            "evidence_refs":["https://doi.org/10.1177/00238309221095479","https://pmc.ncbi.nlm.nih.gov/articles/PMC9975896/","https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART001754659"],
                            "environment":f"same-word sonorant coda {items[i-1].coda} + lenis onset {onset}; possible compound boundary",
                            "uncertainty":"Morphological/prosodic boundary is unknown from orthographic adjacency; variable candidate only.",
                            "selected":False,
                        })
                if onset=="ㅅ":
                    for old,new in [("sʰ","s͈"),("ɕʰ","ɕ͈"),("s͈","sʰ"),("ɕ͈","ɕʰ")]:
                        if rendered[i].startswith(old):
                            alternate=list(rendered)
                            alternate[i]=new+alternate[i][len(old):]
                            variants.append({
                                "layer":"narrow","syllable_indices":[i],
                                "ipa":render_syllable_sequence(items,alternate),
                                "note":"Benchmark-correlated hypothesis for sibilant tensification after a sonorant coda; compound boundary is unknown and the cited compound study does not independently adjudicate this sibilant token.",
                                "vowels":["post-sonorant sibilant tensification"],
                                "evidence_status":"benchmark-correlated-post-sonorant-sibilant-tensing-hypothesis-only",
                                "evidence_refs":["https://doi.org/10.1177/00238309221095479","https://github.com/sigmorphon/2021-task1","https://aclanthology.org/2026.findings-emnlp.1020/"],
                                "environment":f"same-word sonorant coda {items[i-1].coda} + lenis sibilant ㅅ",
                                "uncertainty":"Benchmark-correlated hypothesis only; morphology and compound boundary are unavailable.",
                                "selected":False,
                            })
            if syllable.coda in {"ㄱ","ㄲ","ㅋ","ㄳ","ㄺ","ㄷ","ㅅ","ㅆ","ㅈ","ㅉ","ㅊ","ㅌ","ㅂ","ㅍ","ㄿ","ㅄ"} and rendered[i].endswith("̚"):
                next_is_sibilant = i+1<len(items) and items[i].boundary_after!="word" and items[i+1].onset in {"ㅅ","ㅆ"}
                resyllabified_ㅄ = syllable.coda=="ㅄ" and i+1<len(items) and items[i].boundary_after!="word" and items[i+1].onset=="ㅇ" and rendered[i+1].startswith("s")
                if next_is_sibilant or resyllabified_ㅄ:
                    alternate=list(rendered)
                    alternate[i]=alternate[i][:-1]
                    variants.append({
                        "layer":"narrow","syllable_indices":[i],
                        "ipa":render_syllable_sequence(items,alternate),
                        "note":"Benchmark-correlated notation candidate: SIGMORPHON/UGTPHON references often omit the unreleased diacritic on coda stops before sibilants, including resyllabified ㅄ. The Korean pronunciation appendix describes these stops as unreleased; this candidate changes notation only, not the phonetic claim.",
                        "vowels":["coda stop unreleased-mark omission before sibilant"],
                        "evidence_status":"benchmark-correlated-coda-stop-release-notation-candidate-only",
                        "evidence_refs":["https://github.com/sigmorphon/2021-task1","https://aclanthology.org/2026.findings-emnlp.1020/","https://en.wiktionary.org/w/index.php?title=Appendix:Korean_pronunciation&oldid=80470052"],
                        "environment":"same-word coda stop before ㅅ/ㅆ or resyllabified ㅄ before vowel-initial syllable",
                        "uncertainty":"Notation-only candidate; source appendix says coda stops are unreleased when not followed by a vowel. No claim of actual release.",
                        "selected":False,
                    })
            if syllable.coda=="ㄹ" and rendered[i].endswith("l"):
                if i+1<len(items) and items[i].boundary_after!="word" and items[i+1].onset in {"ㅈ","ㅉ","ㅊ"}:
                    alternate=list(rendered)
                    alternate[i]=alternate[i][:-1]+"ʎ"
                    variants.append({
                        "layer":"narrow","syllable_indices":[i],
                        "ipa":render_syllable_sequence(items,alternate),
                        "note":"Benchmark-correlated candidate: repeated SIGMORPHON/UGTPHON references use [ʎ] for coda ㄹ before ㅈ/ㅉ/ㅊ. No independent source establishes this exact environment; keep unselected.",
                        "vowels":["coda ㄹ before alveolopalatal affricate [ʎ]"],
                        "evidence_status":"benchmark-correlated-coda-lateral-palatalization-hypothesis-only",
                        "evidence_refs":["https://github.com/sigmorphon/2021-task1","https://aclanthology.org/2026.findings-emnlp.1020/"],
                        "environment":"same-word coda ㄹ immediately before onset ㅈ/ㅉ/ㅊ",
                        "uncertainty":"Benchmark-correlated hypothesis only; Wiktionary's [ɭ]→[ʎ] description is before /i,j/, not before affricates.",
                        "selected":False,
                    })
                next_same_word = i+1<len(items) and syllable.boundary_after!="word"
                next_onset = items[i+1].onset if next_same_word else None
                pre_h = next_same_word and next_onset=="ㅎ"
                pre_consonantal = next_same_word and next_onset not in {None,"","ㅇ"}
                word_final = i+1==len(items) or syllable.boundary_after=="word"
                if pre_h:
                    # Crosby & Dalola (2021) report that the liquid before /h/
                    # may be a tap [ɾ] when /h/ is elided, versus a lateral [l]
                    # when /h/ remains. Keep [l.h] primary; expose the joint
                    # [ɾ] + /h/-deletion path only as an unselected candidate.
                    h_onset = "".join(onset_ipa(items[i+1], i+1, items, level="narrow"))
                    if h_onset and rendered[i+1].startswith(h_onset):
                        alternate = list(rendered)
                        alternate[i] = alternate[i][:-1] + "ɾ"
                        alternate[i+1] = alternate[i+1][len(h_onset):]
                        variants.append({
                            "layer": "narrow", "syllable_indices": [i, i+1],
                            "ipa": render_syllable_sequence(items, alternate),
                            "note": ("Crosby & Dalola (2021) report a tap [ɾ] before /h/ when /h/ is elided, contrasting with lateral [l] when /h/ remains. Their Standard Korean sample comprised 12 speakers; expose this joint path only as an unselected interaction candidate, not a categorical rule. " + crosby_ref),
                            "vowels": ["coda ㄹ [ɾ] conditioned on following /h/ elision"],
                            "evidence_status": "source-scoped-h-lenition-liquid-interaction-candidate-only",
                            "evidence_refs": [crosby_ref],
                            "environment": "same-word coda ㄹ + onset ㅎ; joint [ɾ] + /h/-elision candidate",
                            "uncertainty": "This is a small-sample, speaker-dependent association. Text-only input cannot establish whether /h/ is lenited or deleted, so the primary [l] + /h/ realization is preserved and this candidate remains unselected.",
                            "selected": False,
                        })
                        # A second, distinct path keeps the frication but models
                        # the partially lenited realization described in the
                        # same study (tap with following frication noise).
                        # [ɦ]/[ʝ] are context-conditioned hypotheses, never selected.
                        retained = list(rendered)
                        retained[i] = retained[i][:-1] + "ɾ"
                        if items[i+1].nucleus in {"ㅗ","ㅜ","ㅘ","ㅙ","ㅚ","ㅝ","ㅞ","ㅟ"}:
                            rounded_beta = list(retained)
                            rounded_beta[i+1] = "β" + rendered[i+1][len(h_onset):]
                            variants.append({
                                "layer":"narrow", "syllable_indices":[i,i+1],
                                "ipa":render_syllable_sequence(items,rounded_beta),
                                "note":("This composes Crosby & Dalola (2021) variable pre-/h/ tap realization with Shin, Kiaer & Cha (2012, Table 4.6) word-medial voiced [β] in rounded contexts. The exact [ɾβ] sequence is not directly adjudicated; expose it only as an unselected interaction candidate. " + crosby_ref + " https://doi.org/10.1017/CBO9781139342858.006"),
                                "vowels":["coda ㄹ [ɾ] + rounded-context onset ㅎ [β]"],
                                "evidence_status":"source-scoped-rounded-h-lateral-interaction-candidate-only",
                                "evidence_refs":[crosby_ref,"https://doi.org/10.1017/CBO9781139342858.006"],
                                "environment":"same-word coda ㄹ + onset ㅎ before rounded vowel/glide; composed [ɾβ] candidate",
                                "uncertainty":"The two component tendencies are separately described, but the combined [ɾβ] sequence is not directly adjudicated for this token. Keep unselected; audio and speaker/dialect context are unavailable.",
                                "selected":False,
                            })
                        lenited_h = "ʝ" if h_onset.startswith("ç") else "ɦ"
                        retained[i+1] = lenited_h + rendered[i+1][len(h_onset):]
                        variants.append({
                            "layer": "narrow", "syllable_indices": [i, i+1],
                            "ipa": render_syllable_sequence(items, retained),
                            "note": ("Crosby & Dalola (2021) report that pre-/h/ taps sometimes retain following frication noise, consistent with an intermediate/partial lenition path. The exact [ɾɦ]/[ɾʝ] realization is an unselected context-conditioned hypothesis, not a categorical rule or independently adjudicated output. " + crosby_ref),
                            "vowels": ["coda ㄹ [ɾ] + partially lenited onset ㅎ"],
                            "evidence_status": "source-scoped-h-lenition-liquid-retained-candidate-only",
                            "evidence_refs": [crosby_ref],
                            "environment": "same-word coda ㄹ + onset ㅎ; joint [ɾ] + retained lenited frication candidate",
                            "uncertainty": "The study reports pre-/h/ taps with following frication noise but does not establish a universal [ɾɦ] or [ɾʝ] target. The corpus labels are not independent acoustic adjudication. Speaker, dialect and audio are required; candidate remains unselected.",
                            "selected": False,
                        })
                        retroflex_retained = list(rendered)
                        retroflex_retained[i] = retroflex_retained[i][:-1] + "ɭ"
                        retroflex_retained[i+1] = lenited_h + rendered[i+1][len(h_onset):]
                        variants.append({
                            "layer": "narrow", "syllable_indices": [i, i+1],
                            "ipa": render_syllable_sequence(items, retroflex_retained),
                            "note": ("Crosby (2024) reports that the sociophonetic retroflex liquid is especially likely before /h/; Crosby & Dalola (2021) document variable pre-/h/ liquid and /h/-lenition realizations. This composes those tendencies with retained lenited frication as an unselected interaction hypothesis; no categorical [ɭɦ]/[ɭʝ] rule is claimed. " + crosby_ref + " " + socioling_ref),
                            "vowels": ["coda ㄹ [ɭ] before partially lenited onset ㅎ"],
                            "evidence_status": "source-scoped-h-lenition-retroflex-liquid-interaction-candidate-only",
                            "evidence_refs": [crosby_ref, socioling_ref],
                            "environment": "same-word coda ㄹ + onset ㅎ; joint [ɭ] + retained lenited frication candidate",
                            "uncertainty": "The retroflex variant is speaker-, dialect- and style-conditioned; its higher likelihood before /h/ does not make it categorical. The exact combined [ɭɦ]/[ɭʝ] realization is not independently adjudicated. Text-only input cannot select it.",
                            "selected": False,
                        })
                if pre_h or pre_consonantal or word_final:
                    alternate=list(rendered)
                    alternate[i]=alternate[i][:-1]+"ɭ"
                    if pre_h:
                        environment="coda ㄹ before same-word ㅎ"
                    elif pre_consonantal:
                        environment="coda ㄹ before same-word consonant"
                    else:
                        environment="word-final coda ㄹ (orthographic word boundary or end of input)"
                    source_conditioning=_coda_lateral_source_conditioning(
                        items,i,pre_h=pre_h,pre_consonantal=pre_consonantal,word_final=word_final
                    )
                    variants.append({
                        "layer":"narrow", "syllable_indices":[i],
                        "ipa":render_syllable_sequence(items,alternate),
                        "note":("Optional sociophonetic [ɭ] coda variant. Crosby & Dalola (2021) report descriptive retroflex rates of 6.8% preconsonantally, 11.7% before /h/, and 51.7% before pauses among place-classified laterals; their model reports ORs 54.839 for pre-pausal, 3.204 for preconsonantal, and 6.972 for pre-/h/ contexts. Pause adjacency is not recoverable from isolated orthography. Crosby (2024) finds sociolinguistic conditioning, especially word-finally and before /h/. Crosby & Seo (2025; 30 speakers, 1,624 modeled coda tokens) model preceding /a, ʌ, o, u, ɯ/ as back and /ɛ, i/ as front; back vowels and following labial/velar/glottal consonants predict lower CoG than front vowels and alveolar consonants, while polysyllabic word-medial/final contexts predict higher CoG than monosyllabic word-final. Post-alveolar place is not significant in the final CoG model. Geminate evidence is measure-dependent: Crosby & Dalola (2021) found lower F3 in geminates (-129.86 Hz, p=.0174) but only 6/275 auditory-classified geminate laterals were retroflex; Crosby & Seo (2025) found no significant normalized-CoG geminate effect (-19.87 Hz, p=.719). Shibata, Hsieh & Chang (2024; four speakers) also observed coda /al/ tongue-tip raising for some speakers, little or no /il/ retroflexion, and variable /ul/; this is small-sample articulatory support, not a population rule. These are gradient population-level tendencies, not categorical [ɭ] rules or token probabilities. " + crosby_ref + " " + socioling_ref + " " + crosby_2025_ref + " " + shibata_ema_ref),
                        "vowels":["coda ㄹ [ɭ]"], "evidence_status":"speaker-conditioned-sociophonetic-variant-only",
                        "evidence_refs":[crosby_ref,socioling_ref,crosby_2025_ref,shibata_ema_ref], "environment":environment,
                        "source_conditioning":source_conditioning,
                        "uncertainty":"The contextual metadata summarizes relative group-level tendencies; it does not identify this speaker, dialect, style or acoustic realization. CoG is continuous and the cited study supplies no categorical [ɭ] threshold. Audio or speaker-conditioned evidence is required; text-only input cannot select this candidate.",
                        "selected":False,
                    })
            # The broad baseline marks coda stops unreleased, following Lee
            # (1993), but release is not categorical: Kim & Jongman (1996)
            # observed a brief burst after 83% of word-final stops in their
            # four-speaker sample; Cha (2026) found small task/place-conditioned
            # production traces but did not report burst frequency. Expose a
            # released [p,t,k] alternative only; never select it from text.
            final_place=coda_stop_place.get(syllable.coda)
            word_final=(i+1==len(items) or syllable.boundary_after=="word")
            if final_place and rendered[i].endswith(final_place+"̚") and word_final:
                alternate=list(rendered)
                alternate[i]=alternate[i][:-1]
                variants.append({
                    "layer":"narrow", "syllable_indices":[i],
                    "ipa":render_syllable_sequence(items,alternate),
                    "note":("Lee (1993, p.31) illustrates unreleased syllable-final [p̚,t̚,k̚]. Kim & Jongman (1996) report a brief burst after 83% of word-final stops in a four-speaker sample; Cha (2026) reports task/place-conditioned production traces but no burst rate. Optional unselected released [p,t,k] alternative only; release cannot be inferred from spelling. " + lee_ref + " " + kim_coda_ref + " " + cha_coda_ref),
                    "vowels":["word-final coda stop ["+final_place+"] released alternative"],
                    "evidence_status":"source-scoped-release-variation-candidate-only",
                    "evidence_refs":[lee_ref,kim_coda_ref,cha_coda_ref],
                    "environment":"word-final coda "+syllable.coda+"; optional released ["+final_place+"] candidate",
                    "uncertainty":"Lee (1993) illustrates unreleased forms, while Kim & Jongman found bursts after 83% of stops in a four-speaker sample; Cha (2026) did not quantify burst frequency. Release depends on token and prosodic context; audio is required to select.",
                    "selected":False,
                })
        rounded_glide_ref="https://doi.org/10.1017/9781108292351"
        for i,syllable in enumerate(items):
            # Kim-Renaud (2022, pp. 25-26, 38-39) describes positional ㅟ
            # realizations and iterative palatalization in /swi/. Keep [y]
            # primary; expose [wi]/[ɥi] and the combined ㅅ+ㅟ path only.
            if syllable.nucleus == "ㅟ" and "y" in rendered[i]:
                alternate = list(rendered)
                if syllable.onset == "ㅅ" and rendered[i].startswith("sʰy"):
                    from_form, to_form = "sʰy", "ɕʰɥi"
                    environment = "same syllable onset ㅅ + ㅟ; iterative s-palatalization and /wi/→[ɥi] glide realization"
                    evidence_status = "source-scoped-iterative-palatalization-candidate-only"
                    note = ("Kim-Renaud (2022, pp. 38-39) describes /s/ palatalization interacting with /wi/→[ɥi] before /i/. The existing profile's [ʰ] on lenis /s/ is retained; this source supports the palatalization/glide interaction, not aspiration. Optional unselected combined candidate only. " + rounded_glide_ref)
                    labels = ["ㅅ [ɕ] + ㅟ [ɥi]"]
                elif syllable.onset == "ㅇ" and (i == 0 or items[i-1].boundary_after == "word"):
                    from_form, to_form = "y", "wi"
                    environment = "word-initial onsetless ㅟ; source-described strong-position [wi] alternative"
                    evidence_status = "source-scoped-position-conditioned-variant-only"
                    note = ("Kim-Renaud (2022, pp. 25-26) describes [wi] in strong word-/syllable-initial position. Kim (2011, pp. 22-23) notes that /wi/ is also variably represented as [ɥi], [ø] or [y]. Keep canonical [y] unchanged; expose [wi] and [ɥi] only as unselected alternatives. " + rounded_glide_ref + " https://discovery.ucl.ac.uk/id/eprint/1324541/1/1324541.pdf")
                    labels = ["word-initial ㅟ [wi]"]
                else:
                    from_form, to_form = "y", "ɥi"
                    environment = "non-initial/postconsonantal ㅟ; source-described high-front rounded glide [ɥ] plus [i]"
                    evidence_status = "source-scoped-position-conditioned-variant-only"
                    note = ("Kim-Renaud (2022, pp. 25-26, 38-39) describes postconsonantal ㅟ with a high-front rounded glide [ɥ] plus [i], alongside monophthongal [y] variation. Keep [y] primary; expose [ɥi] only as an unselected candidate. " + rounded_glide_ref)
                    labels = ["ㅟ [ɥi]"]
                if from_form == "y" and "y" in rendered[i]:
                    alternate[i] = rendered[i].replace(from_form, to_form, 1)
                elif rendered[i].startswith(from_form):
                    alternate[i] = to_form + rendered[i][len(from_form):]
                else:
                    continue
                variants.append({
                    "layer": "narrow", "syllable_indices": [i],
                    "ipa": render_syllable_sequence(items, alternate),
                    "note": note, "vowels": labels,
                    "evidence_status": evidence_status, "evidence_refs": [rounded_glide_ref],
                    "environment": environment,
                    "uncertainty": "The source synthesizes earlier work and does not identify this token's speaker, dialect, age or style. Audio or speaker metadata is required to select a realization.",
                    "selected": False,
                })
                if syllable.onset == "ㅇ" and (i == 0 or items[i-1].boundary_after == "word"):
                    glide_initial = list(rendered)
                    glide_initial[i] = rendered[i].replace("y", "ɥi", 1)
                    variants.append({
                        "layer": "narrow", "syllable_indices": [i],
                        "ipa": render_syllable_sequence(items, glide_initial),
                        "note": ("Kim (2011, pp. 22-23) notes that Korean /wi/ is sometimes realized as [ɥi], alongside [wi] and monophthongal [ø]/[y]. This is a source-scoped alternative, not a claim that every word-initial ㅟ is [ɥi]. " + "https://discovery.ucl.ac.uk/id/eprint/1324541/1/1324541.pdf"),
                        "vowels": ["word-initial ㅟ [ɥi]"],
                        "evidence_status": "source-scoped-position-conditioned-variant-only",
                        "evidence_refs": [rounded_glide_ref, "https://discovery.ucl.ac.uk/id/eprint/1324541/1/1324541.pdf"],
                        "environment": "word-initial onsetless ㅟ; variable [ɥi] realization alongside [wi] and [y]",
                        "uncertainty": "The thesis summarizes variable transcriptions and does not establish the frequency or speaker conditioning of word-initial [ɥi]; candidate remains unselected.",
                        "selected": False,
                    })
        # Same-word sonorant-coda + onset ㅎ: voiced and (for nasal codas) segmentally deleted
        # realizations are attested, but neither can be selected without
        # speaker/dialect/prosodic evidence. Deletion does not encode residual
        # breathiness or shortening of the preceding sonorant.
        cha_sonorant_ref="https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART001189495"
        oh_h_ref="https://www.krm.or.kr/data/frbr/file/2008/KoreaUniv/pdf2/20081110155125841236.pdf"
        kang_lee_h_ref="https://doi.org/10.17290/jlsk.2019..84.175"
        um_h_ref="https://doi.org/10.17959/sppm.2014.20.3.357"
        nikl_h_survey_ref="https://www.korean.go.kr/common/download.do;front=5B3D5B620A51D3F9E9076FF0E9B375EF?c_file_name=5e32780b-24dd-4f6b-95a6-626d69cb5375.pdf&file_path=reportData&o_file_name=2023%EB%85%84+%EA%B5%AD%EC%96%B4+%EC%82%AC%EC%9A%A9+%EC%8B%A4%ED%83%9C+%EC%A1%B0%EC%82%AC%28%EB%B0%9C%EC%9D%8C%29_%EA%B2%B0%EA%B3%BC%EB%B3%B4%EA%B3%A0%EC%84%9C.pdf"
        h_voicing_refs=[oh_h_ref,kang_lee_h_ref]
        h_palatalization_refs=[lee_ref,"https://doi.org/10.1017/CBO9781139342858.006","https://linguistics.uconn.edu/wp-content/uploads/sites/1842/2020/05/ChungI-2007-Ecology-of-PF-A-study-of-Korean-Phonology-and-Morphology-in-a-Derivational-Approach.pdf"]
        h_deletion_refs=[cha_sonorant_ref,oh_h_ref,kang_lee_h_ref,um_h_ref,nikl_h_survey_ref]
        h_glide_nuclei={"ㅑ","ㅒ","ㅕ","ㅖ","ㅛ","ㅠ","ㅘ","ㅙ","ㅚ","ㅝ","ㅞ","ㅟ"}
        sonorant_places={"ㄹ":"lateral","ㅁ":"bilabial_nasal","ㄴ":"alveolar_nasal","ㅇ":"velar_nasal"}
        for i,syllable in enumerate(items[:-1]):
            next_syllable=items[i+1]
            if (syllable.boundary_after=="word" or syllable.coda not in sonorant_places
                    or next_syllable.onset!="ㅎ"):
                continue
            h_onset=onset_ipa(next_syllable,i+1,items,phonemic=False,level=level)
            if not h_onset or h_onset[0] not in {"h","ç"} or not rendered[i+1].startswith(h_onset[0]):
                continue
            following_segment_class="glide" if next_syllable.nucleus in h_glide_nuclei else "vowel"
            source_conditioning={
                "preceding_sonorant_place":sonorant_places[syllable.coda],
                "following_segment_class":following_segment_class,
                "word_position":"same_word_medial",
                "dialect":"unknown",
                "morphological_status":"not_inferred",
                "accentual_phrase_position":"unknown",
                "speech_rate":"unknown",
            }
            voiced_h="ʝ" if h_onset[0]=="ç" else "ɦ"
            voiced_status=("source-scoped-palatalized-postsonorant-h-voicing-hypothesis-only"
                           if h_onset[0]=="ç" else "source-supported-postsonorant-h-voicing-candidate-only")
            voiced_refs=(h_voicing_refs+h_palatalization_refs if h_onset[0]=="ç" else h_voicing_refs)
            alternate=list(rendered)
            alternate[i+1]=voiced_h+alternate[i+1][len(h_onset[0]):]
            variants.append({
                "layer":"narrow", "syllable_indices":[i,i+1],
                "ipa":render_syllable_sequence(items,alternate),
                "note":("Kang & Lee (2019) report variable post-sonorant voicing/deletion in a small Seoul/Gwangju reading sample. Oh (2008) describes non-stem-final /h/ as more vowel-like or lenited next to sonorants. [ɦ] is an optional IPA approximation, not a narrow acoustic adjudication. " + ("[ʝ] additionally composes the independently described palatalized [ç] context with post-sonorant voicing; no cited study directly adjudicates [ʝ] in this exact environment. " if h_onset[0]=="ç" else "") + " ".join(voiced_refs)),
                "vowels":["post-sonorant ㅎ voiced candidate"],
                "evidence_status":voiced_status,
                "evidence_refs":voiced_refs,
                "environment":"same-word coda ㄴ/ㄹ/ㅁ/ㅇ + onset ㅎ; optional voiced [ɦ]/[ʝ] alternative",
                "source_conditioning":source_conditioning,
                "uncertainty":("The [ʝ] candidate composes the independently described [ç] allophone with variable post-sonorant voicing; no cited study directly adjudicates [ʝ] in this exact environment. Dialect, speaker, morphology and accentual-phrase position are unknown; candidate remains unselected." if h_onset[0]=="ç" else "The cited work reports variable post-sonorant voicing/weakening, not a universal [ɦ] rule. Dialect, speaker, morphology and accentual-phrase position are unknown; candidate remains unselected."),
                "selected":False,
            })
            if syllable.coda != "ㄹ":
                alternate=list(rendered)
                alternate[i+1]=alternate[i+1][len(h_onset[0]):]
                variants.append({
                    "layer":"narrow", "syllable_indices":[i,i+1],
                    "ipa":render_syllable_sequence(items,alternate),
                    "note":("Cha, Jung & Shin (2003; ten Standard Korean speakers) found /h/-deletion conditioned by preceding segment (lateral > nasal > vowel; among nasals /m > n > ŋ/), following vowel > glide, speech rate and Accentual Phrase position. Um (2014) found the preceding sonorant is shorter even when /h/ is not acoustically manifested. This is a segmental deletion candidate, not a claim of complete acoustic absence. The NIKL 2023 pronunciation survey (3,000 respondents) reports lower deletion-response rates for 방해 (36.2%→9.1%) and 결혼 (90.6%→72.0%) than in 2016; these are survey responses for two lexical items, not acoustic production rates or general rates for all nasal contexts. " + " ".join(h_deletion_refs)),
                    "vowels":["post-sonorant ㅎ segmental deletion candidate"],
                    "evidence_status":"source-supported-postsonorant-h-deletion-candidate-only",
                    "evidence_refs":h_deletion_refs,
                    "environment":"same-word coda ㄴ/ㅁ/ㅇ + onset ㅎ; segmental /h/-deletion alternative",
                    "source_conditioning":source_conditioning,
                    "uncertainty":"The preceding sonorant may remain shortened and/or breathy even when /h/ is not acoustically manifested; the IPA omission does not encode that residual effect. The NIKL survey reports only respondent choices for two words and shows weakening of deletion; it is not a token-level acoustic rate. Dialect, morphology, speech rate and Accentual Phrase position are unknown from text; candidate remains unselected.",
                    "selected":False,
                })

        # Korean ㅚ has both monophthongal [ø] and diphthongal [we] descriptions.
        # Keep [ø] as the existing primary form and expose [we] as an optional
        # source-scoped candidate. For medial ㅎ+ㅚ, also expose the composed
        # [βwe] interaction because the benchmark references contain that sequence.
        oe_ref="https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART001635566"
        modern_oe_ref="https://doi.org/10.13064/KSSS.2015.7.2.119"
        for i,source_syllable in enumerate(source_items):
            if source_syllable.nucleus!="ㅚ" or "ø" not in rendered[i]:
                continue
            alternate=list(rendered)
            alternate[i]=_oe_diphthong_variant(rendered[i])
            variants.append({
                "layer":"narrow", "syllable_indices":[i],
                "ipa":render_syllable_sequence(items,alternate),
                "note":("Oh (2012) presents Korean ㅚ with [ø]/[we] alternatives; Eychenne & Jang (2015) note that contemporary descriptions commonly use /we/. Keep [ø] primary because speaker, dialect, age and style are unknown. " + oe_ref + " " + modern_oe_ref),
                "vowels":["ㅚ [we]"],
                "evidence_status":"source-scoped-oe-diphthong-variant-only",
                "evidence_refs":[oe_ref,modern_oe_ref],
                "environment":"same syllable ㅚ; optional diphthongal [we] alongside monophthongal [ø]",
                "uncertainty":"The sources support [ø]/[we] variation but do not identify this token's speaker, dialect, age or style; candidate remains unselected.",
                "selected":False,
            })
            previous=source_items[i-1] if i>0 else None
            if (source_syllable.onset=="ㅎ"
                    and (i==0 or previous is None or previous.boundary_after=="word")):
                initial_h=onset_ipa(source_syllable,i,items,phonemic=False,level="narrow")
                if initial_h and rendered[i].startswith(initial_h[0]):
                    initial_rounded=list(rendered)
                    initial_rounded[i]="ɸ"+_oe_diphthong_variant(rendered[i][len(initial_h[0]):])
                    variants.append({
                        "layer":"narrow", "syllable_indices":[i],
                        "ipa":render_syllable_sequence(items,initial_rounded),
                        "note":("Chung (2007, ch. 2 §4) describes word-initial /h/ as [h~ɸ] before rounded vowels; Oh (2012) gives ㅚ [ø]/[we]. Their composition yields an optional [ɸwe] candidate for word-initial 회-, not a categorical rule. " + "https://linguistics.uconn.edu/wp-content/uploads/sites/1842/2020/05/ChungI-2007-Ecology-of-PF-A-study-of-Korean-Phonology-and-Morphology-in-a-Derivational-Approach.pdf " + oe_ref),
                        "vowels":["word-initial ㅎ [ɸ] + ㅚ [we]"],
                        "evidence_status":"source-scoped-word-initial-h-oe-interaction-hypothesis-only",
                        "evidence_refs":["https://linguistics.uconn.edu/wp-content/uploads/sites/1842/2020/05/ChungI-2007-Ecology-of-PF-A-study-of-Korean-Phonology-and-Morphology-in-a-Derivational-Approach.pdf",oe_ref,modern_oe_ref],
                        "environment":"word-initial onset ㅎ + ㅚ; composed [ɸwe] candidate",
                        "uncertainty":"The [h~ɸ] rounded-vowel allophone and ㅚ [ø]/[we] alternatives are separately described; the exact [ɸwe] sequence and its speaker/dialect distribution are not directly adjudicated. Candidate remains unselected.",
                        "selected":False,
                    })
            if (source_syllable.onset=="ㅎ" and previous is not None
                    and previous.boundary_after!="word"
                    and previous.coda in {"","ㄴ","ㄹ","ㅁ","ㅇ"}):
                h_onset=onset_ipa(source_syllable,i,items,phonemic=False,level="narrow")
                if h_onset and rendered[i].startswith(h_onset[0]):
                    combined=list(rendered)
                    combined[i]="β"+_oe_diphthong_variant(rendered[i][len(h_onset[0]):])
                    variants.append({
                        "layer":"narrow", "syllable_indices":[i],
                        "ipa":render_syllable_sequence(items,combined),
                        "note":("Composed interaction hypothesis: word-medial voiced /h/ [β] is combined with the independently described diphthongal ㅚ [we]. The exact [βwe] sequence is not directly adjudicated token by token; keep it unselected. " + "https://doi.org/10.1017/CBO9781139342858.006 " + oe_ref + " " + modern_oe_ref),
                        "vowels":["ㅎ [β] + ㅚ [we]"],
                        "evidence_status":"source-scoped-h-oe-interaction-hypothesis-only",
                        "evidence_refs":["https://doi.org/10.1017/CBO9781139342858.006",oe_ref,modern_oe_ref],
                        "environment":"same-word medial onset ㅎ + ㅚ after a vowel or sonorant coda; composed [βwe] candidate",
                        "source_conditioning":{
                            "preceding_segment_class":"vowel" if previous.coda=="" else "sonorant_coda",
                            "preceding_coda":previous.coda,
                            "following_nucleus":"ㅚ",
                            "word_position":"same_word_medial",
                            "dialect":"unknown",
                            "morphology":"not_inferred",
                            "prosody":"unknown",
                        },
                        "uncertainty":"The [β] and [we] components are separately described, but their combination in this exact environment is not directly adjudicated; speaker/audio evidence is required.",
                        "selected":False,
                    })

        # Shin, Kiaer & Cha (2012), Table 4.6, describes [β] among the voiced
        # word-medial allophones of /h/. Expose a separate, unselected candidate
        # when the preceding same-word segment is voiced and the following nucleus
        # is rounded or begins with /w/. This is a compositional context candidate,
        # not a categorical token-level prediction.
        rounded_h_nuclei={"ㅗ","ㅜ","ㅘ","ㅙ","ㅚ","ㅝ","ㅞ","ㅟ"}
        shin_h_ref="https://doi.org/10.1017/CBO9781139342858.006"
        prochazka_h_ref="https://fphil.uniba.sk/fileadmin/fif/katedry_pracoviska/kvas/SOS_subory_19_1/SOS_19_1__2020_.pdf"
        for i,source_syllable in enumerate(source_items[:-1]):
            next_source=source_items[i+1]
            if (source_syllable.boundary_after=="word"
                    or source_syllable.coda not in {"","ㄴ","ㄹ","ㅁ","ㅇ"}
                    or next_source.onset!="ㅎ"
                    or next_source.nucleus not in rounded_h_nuclei):
                continue
            h_onset=onset_ipa(next_source,i+1,items,phonemic=False,level="narrow")
            if not h_onset or h_onset[0]=="β" or not rendered[i+1].startswith(h_onset[0]):
                continue
            alternate=list(rendered)
            alternate[i+1]="β"+alternate[i+1][len(h_onset[0]):]
            preceding_class="vowel" if source_syllable.coda=="" else "sonorant_coda"
            variants.append({
                "layer":"narrow", "syllable_indices":[i+1],
                "ipa":render_syllable_sequence(items,alternate),
                "note":("Shin, Kiaer & Cha (2012, Table 4.6, p.77) describe [β] among the voiced word-medial allophones of /h/; Procházka (2020) independently summarizes the vowel-conditioned voiced set. Expose [β] before rounded vowels and /w/-initial nuclei after a same-word voiced segment as an unselected compositional candidate. The exact post-coda and /w/-glide combinations are not directly adjudicated token by token. " + shin_h_ref + " " + prochazka_h_ref),
                "vowels":["word-medial ㅎ [β] before rounded vowel/glide"],
                "evidence_status":"source-scoped-rounded-postsonorant-h-voicing-candidate-only",
                "evidence_refs":[shin_h_ref,prochazka_h_ref],
                "environment":"same-word medial ㅎ after vowel/sonorant coda before ㅗ/ㅜ or /w/-initial nucleus",
                "source_conditioning":{
                    "preceding_segment_class":preceding_class,
                    "preceding_coda":source_syllable.coda,
                    "following_nucleus":next_source.nucleus,
                    "following_segment_class":"rounded_vowel" if next_source.nucleus in {"ㅗ","ㅜ"} else "rounded_glide",
                    "word_position":"same_word_medial",
                    "dialect":"unknown","morphology":"not_inferred","prosody":"unknown"
                },
                "uncertainty":"The cited reference gives a word-medial voiced [β] allophone and vowel-conditioned fricative variants, but does not independently adjudicate every post-coda or /w/-glide token. Keep [β] optional and unselected; speaker, dialect, morphology and prosody are unknown.",
                "selected":False,
            })
        # Preliminary, source-limited fortis /s͈/ variation: Holliday & Reidy (2016)
        # mention that /s*/ is sometimes palatalized before /i/; their production
        # subset is six female speakers and word-initial CVs. A later Seoul study
        # reports fronted /s*i/ closer to [s] than [ɕ]. Keep only a word-initial
        # optional candidate; do not generalize to medial/tensified /s͈/ or /j/.
        for i,source_syllable in enumerate(source_items):
            word_initial = i==0 or source_items[i-1].boundary_after=="word"
            if (word_initial and source_syllable.onset=="ㅆ" and source_syllable.nucleus=="ㅣ"
                    and rendered[i].startswith("s͈")):
                alternate=list(rendered)
                alternate[i]="ɕ͈"+alternate[i][len("s͈"):]
                variants.append({
                    "syllable_indices":[i],
                    "ipa":render_syllable_sequence(items,alternate),
                    "note":"Preliminary variable [ɕ͈] candidate for word-initial ㅆ+ㅣ only (Holliday & Reidy 2016, six female speakers; production methods cover word-initial CVs). Kong & Kang (2021) report fronted young-female /s*i/ closer to [s] than [ɕ]. Conflicting and limited evidence; primary [s͈] remains unchanged.",
                    "vowels":["word-initial ㅆ+ㅣ [ɕ͈] variation"],
                    "evidence_status":"preliminary-conflicting-fortis-sibilant-palatalization-candidate-only",
                    "evidence_refs":["https://jjholliday.github.io/files/Holliday%20%26%20Reidy%202016.pdf","https://doi.org/10.13064/KSSS.2021.13.1.037"],
                    "environment":"word-initial onset ㅆ + nucleus ㅣ; preliminary variable [ɕ͈] candidate",
                    "uncertainty":"The poster's statement is preliminary and not a quantified token-level production result; the later 39-speaker Seoul study reports /s*i/ fronting closer to [s] than [ɕ]. No speaker/audio crosswalk is available. Keep unselected and do not generalize to medial /s͈/ or ㅆ+ㅢ.",
                    "selected":False,
                })
        # Mirror the browser's bounded reference-IPA convention candidates.
        # These candidates are part of Narrow Exact but never selected as
        # speaker-specific phones without matched audio.
        quality_marks={"a":"a̠","ʌ":"ʌ̹","o":"o̞"}
        quality_refs=["SRC-IPA-DICT-KO","SRC-SIGMORPHON-2021-KO","SRC-UGTPHON-EMNLP-2026"]
        seen_quality_variants={item.get("ipa") for item in variants if isinstance(item,dict) and item.get("layer")=="narrow"}
        # Keep cross-corpus alternatives nucleus-scoped; the primary targets
        # are selected in nucleus_ipa(), not generated by global IPA replacement.
        quality_bases=[render_syllable_sequence(items,rendered)]
        quality_bases.extend(
            item.get("ipa") for item in variants[:23]
            if isinstance(item,dict) and isinstance(item.get("ipa"),str) and item.get("ipa")
        )
        quality_bases.extend(
            item.get("ipa") for item in variants
            if isinstance(item,dict) and item.get("layer")=="narrow"
            and isinstance(item.get("ipa"),str) and "ː" in item.get("ipa","")
        )
        quality_bases=list(dict.fromkeys(quality_bases))[:64]
        # Build lexically length-licensed [ɘː] candidates before quality marks,
        # so the long-vowel and the other segmental/vowel features can compose.
        long_quality_bases=list(quality_bases)
        for candidate_ipa in quality_bases:
            if "ʌː" not in candidate_ipa and "ʌ̹ː" not in candidate_ipa:
                continue
            long_candidate=candidate_ipa.replace("ʌ̹ː","ɘː").replace("ʌː","ɘː")
            if long_candidate==candidate_ipa:
                continue
            if long_candidate not in seen_quality_variants:
                seen_quality_variants.add(long_candidate)
                variants.append({
                    "layer":"narrow","syllable_indices":list(range(len(items))),
                    "ipa":long_candidate,
                    "note":"Optional [ɘː] notation candidate only where the source IPA already carries dictionary-attested lexical length.",
                    "vowels":["lexically long /ʌː/ → reference [ɘː] notation"],
                    "evidence_status":"reference-transcription-convention-candidate-only",
                    "evidence_refs":quality_refs,
                    "environment":"Lexically attested long /ʌː/; optional reference [ɘː] notation, not a universal allophone.",
                    "uncertainty":"IPA-Dict and SIGMORPHON share Wiktionary lineage; no speaker-matched audio or independent Narrow IPA adjudication is available.",
                    "selected":False,
                })
            long_quality_bases.append(long_candidate)
        for candidate_index,candidate_ipa in enumerate(dict.fromkeys(long_quality_bases)):
            chars=list(candidate_ipa)
            fixed_sites=[]
            optional_sites=[]
            for index,char in enumerate(chars):
                replacement=quality_marks.get(char)
                next_char=chars[index+1] if index+1<len(chars) else ""
                if not replacement or (next_char and unicodedata.combining(next_char)):
                    continue
                site=(index,replacement)
                if char in {"o","ɛ"}:
                    optional_sites.append(site)
                else:
                    fixed_sites.append(site)
            if not fixed_sites and not optional_sites:
                continue
            base_rendered=list(chars)
            for index,replacement in fixed_sites:
                base_rendered[index]=replacement
            if len(optional_sites)<=6:
                masks=[
                    [site for bit,site in enumerate(optional_sites) if mask & (1<<bit)]
                    for mask in range(1<<len(optional_sites))
                ]
            else:
                masks=[[],optional_sites]
                for site in optional_sites:
                    masks.append([site])
                    masks.append([item for item in optional_sites if item[0]!=site[0]])
            for mask_index,selected_sites in enumerate(masks):
                rendered_candidate=list(base_rendered)
                for index,replacement in selected_sites:
                    rendered_candidate[index]=replacement
                candidate="".join(rendered_candidate)
                if candidate==candidate_ipa or candidate in seen_quality_variants:
                    continue
                seen_quality_variants.add(candidate)
                variants.append({
                    "layer":"narrow",
                    "syllable_indices":list(range(len(items))),
                    "ipa":candidate,
                    "note":"Coherent reference-IPA transcription convention candidate: the established a→a̠, ʌ→ʌ̹ and o→o̞ marks are applied together; /o/→[o̞] remains optional per occurrence. The v35 ㅐ-series and ㅚ conventions are handled separately by source-nucleus-scoped alternatives. Lexically attested /ʌː/ may additionally use [ɘː]. This is not a selected token-level allophone.",
                    "vowels":["coherent reference-transcription vowel-quality convention"],
                    "evidence_status":"reference-transcription-convention-candidate-only",
                    "evidence_refs":quality_refs,
                    "environment":"The established a-, ʌ- and o-series fixed marks are applied together; /o/ may vary per occurrence; v35 ㅐ-series and ㅚ alternatives are generated separately from their source nuclei; lexical [ɘː] candidates are created only from source length.",
                    "uncertainty":"This is a cross-corpus transcription convention, not a speaker-independent phonetic rule. IPA-Dict and SIGMORPHON share Wiktionary lineage; no speaker-matched audio or independent Narrow IPA adjudication is available.",
                    "selected":False,
                    "base_candidate_index":candidate_index,
                    "quality_mask_index":mask_index,
                })
    if level=="narrow":
        reference_alternates={
            "ㅐ":("ɛ̝","ɛ"),"ㅒ":("ɛ̝","ɛ"),"ㅙ":("ɛ̝","ɛ"),"ㅚ":("ø̞","e̞")
        }
        source_nuclei=source_items if source_items and len(source_items)==len(items) else items
        candidate_bases=[render_syllable_sequence(items,rendered)]
        candidate_bases.extend(
            item.get("ipa") for item in variants
            if isinstance(item,dict) and item.get("layer")=="narrow" and item.get("ipa")
        )
        seen_reference_ipa={item.get("ipa") for item in variants if isinstance(item,dict)}
        reference_refs=["SRC-IPA-DICT-KO","SRC-SIGMORPHON-2021-KO","SRC-UGTPHON-EMNLP-2026"]
        reference_count=0
        for candidate_index,candidate_ipa in enumerate(dict.fromkeys(candidate_bases),start=1):
            if reference_count>=64:
                break
            chunks=candidate_ipa.split(".")
            if len(chunks)!=len(items):
                continue
            sites=[]
            for syllable_index,source_syllable in enumerate(source_nuclei):
                pair=reference_alternates.get(source_syllable.nucleus)
                if not pair:
                    continue
                primary,alternate=pair
                has_primary=primary in chunks[syllable_index]
                already_alternate=(
                    not has_primary and alternate in chunks[syllable_index]
                    and not (source_syllable.nucleus=="ㅚ" and alternate=="e̞" and "we̞" in chunks[syllable_index])
                )
                if has_primary or already_alternate:
                    sites.append({
                        "syllable_index":syllable_index,"nucleus":source_syllable.nucleus,
                        "primary":primary,"alternate":alternate,"already_alternate":already_alternate,
                    })
            if not sites:
                continue
            masks=range(1,1<<len(sites)) if len(sites)<=6 else [*(1<<i for i in range(len(sites))),(1<<len(sites))-1]
            for mask_index,mask in enumerate(masks,start=1):
                selected_sites=[site for bit,site in enumerate(sites) if mask&(1<<bit)]
                changed=list(chunks)
                for site in selected_sites:
                    if not site["already_alternate"]:
                        changed[site["syllable_index"]]=changed[site["syllable_index"]].replace(site["primary"],site["alternate"],1)
                alternate_ipa=render_syllable_sequence(items,changed)
                alt_description="; ".join(
                    f"{site['nucleus']} [{site['alternate']}] alternative to v35 primary [{site['primary']}]"
                    for site in selected_sites
                )
                conditioning={
                    "rule_id":"narrow-reference-vowel-quality-by-hangul-nucleus-v35",
                    "source_nuclei":[
                        {"syllable_index":site["syllable_index"],"hangul_nucleus":site["nucleus"],
                         "selected_primary":site["primary"],"reference_alternative":site["alternate"]}
                        for site in selected_sites
                    ],
                    "reference_corpora":["UGTPHON-EMNLP-2026","SIGMORPHON-2021/WikiPron"],
                    "selection":"unselected-candidate-oracle-only",
                }
                reference_variant={
                    "id":f"narrow-reference-convention-v35-{candidate_index}-{mask_index}",
                    "layer":"narrow",
                    "syllable_indices":[site["syllable_index"] for site in selected_sites],
                    "ipa":alternate_ipa,
                    "evidence_status":"reference-transcription-convention-candidate-only",
                    "component_evidence_statuses":["reference-transcription-convention-candidate-only"],
                    "evidence_refs":reference_refs,
                    "source_conditioning":conditioning,
                    "component_source_conditioning":[conditioning],
                    "environment":"Source-Hangul-nucleus-conditioned corpus notation alternative: "+alt_description,
                    "uncertainty":"UGTPHON and SIGMORPHON differ in reference transcription convention for these nuclei; this is not speaker-matched acoustic gold and does not override the selected v35 primary.",
                    "note":"Unselected v35 reference-convention alternative: "+alt_description,
                    "vowels":[f"{site['nucleus']} [{site['alternate']}] reference-convention alternative" for site in selected_sites],
                    "selected":False,
                }
                existing=next((item for item in variants if isinstance(item,dict) and item.get("ipa")==alternate_ipa),None)
                if existing is not None:
                    for field in ("evidence_refs","component_evidence_statuses","component_source_conditioning","syllable_indices","vowels"):
                        values=list(existing.get(field) or [])+list(reference_variant.get(field) or [])
                        existing[field]=list(dict.fromkeys(values))
                    if not existing.get("source_conditioning"):
                        existing["source_conditioning"]=conditioning
                    for field in ("environment","uncertainty","note"):
                        values=[value for value in (existing.get(field),reference_variant.get(field)) if isinstance(value,str) and value]
                        existing[field]="; ".join(dict.fromkeys(values))
                elif alternate_ipa not in seen_reference_ipa:
                    variants.append(reference_variant)
                    seen_reference_ipa.add(alternate_ipa)
                reference_count+=1
                if reference_count>=64:
                    break
        # Earlier lexical/segmental candidates can share the same IPA string as
        # a reference-convention candidate. Preserve nucleus-level provenance
        # on that existing candidate instead of relying on list position or on
        # whichever generator happened to create the string first.
        for item in variants:
            if not isinstance(item,dict) or item.get("layer")!="narrow":
                continue
            chunks=item.get("ipa","").split(".")
            if len(chunks)!=len(items):
                continue
            conditioned_indices=[]
            for syllable_index,source_syllable in enumerate(source_nuclei):
                pair=reference_alternates.get(source_syllable.nucleus)
                if not pair:
                    continue
                primary,alternate=pair
                if alternate in chunks[syllable_index] and primary not in chunks[syllable_index]:
                    conditioned_indices.append(syllable_index)
            if conditioned_indices:
                item["syllable_indices"]=sorted(set(item.get("syllable_indices") or []) | set(conditioned_indices))
                item["component_evidence_statuses"]=list(dict.fromkeys([
                    *(item.get("component_evidence_statuses") or []),
                    "reference-transcription-convention-candidate-only",
                ]))
                item["component_source_conditioning"]=list(item.get("component_source_conditioning") or [])
                conditioning={
                    "rule_id":"narrow-reference-vowel-quality-by-hangul-nucleus-v35",
                    "source_nuclei":[
                        {"syllable_index":index,"hangul_nucleus":source_nuclei[index].nucleus,
                         "selected_primary":reference_alternates[source_nuclei[index].nucleus][0],
                         "reference_alternative":reference_alternates[source_nuclei[index].nucleus][1]}
                        for index in conditioned_indices
                    ],
                    "reference_corpora":["UGTPHON-EMNLP-2026","SIGMORPHON-2021/WikiPron"],
                    "selection":"unselected-candidate-oracle-only",
                }
                if conditioning not in item["component_source_conditioning"]:
                    item["component_source_conditioning"].append(conditioning)
                if not item.get("source_conditioning"):
                    item["source_conditioning"]=conditioning
                if item.get("evidence_status") not in {"reference-transcription-convention-candidate-only"}:
                    item["evidence_status"]=item.get("evidence_status") or "reference-transcription-convention-candidate-only"
        return variants
    if level!="broad":
        return []
    sites=[]
    for i,syllable in enumerate(items):
        if syllable.nucleus in {"ㅚ","ㅟ"}:
            options=VOWEL_IPA.get(syllable.nucleus,[])
            if len(options)<2:
                continue
            primary,alternate=options[0],options[1]
            section="§4"
        elif syllable.nucleus=="ㅖ" and syllable.onset not in {"ㅇ","ㄹ"}:
            primary,alternate="je","e"
            section="§5"
        elif syllable.nucleus=="ㅐ":
            # Research-only optional merger/weak-distinction candidate; keep
            # the current broad-profile vowel as canonical in either direction.
            if "ɛ" in rendered[i]:
                primary,alternate="ɛ","e"
            elif "e" in rendered[i]:
                primary,alternate="e","ɛ"
            else:
                continue
            section="research /ɛ–e/ merger"
        elif (syllable.nucleus=="ㅢ" and i>0
              and items[i-1].boundary_after!="word"):
            word_form=_word_form_at(items,i)
            genitive_particle=word_form in _NIKL_GENITIVE_UI_PARTICLE_FORMS
            previous_has_coda=bool(items[i-1].coda)
            primary="ɰi"
            if genitive_particle:
                alternate,section="e","§5"
            elif word_form in _NIKL_EXACT_UI_VARIANT_FORMS:
                # NIKL directly adjudicates 삶의 as [살믜]/[살메]; do not
                # add a generic UGTPHON [i] notation candidate on top.
                continue
            elif previous_has_coda:
                alternate,section="i","UGTPHON reference IPA convention"
            else:
                alternate,section="i","§5"
        else:
            continue
        if primary in rendered[i]:
            sites.append((i,syllable.nucleus,primary,alternate,section))
    variants=[]
    if sites:
        # Enumerate all readings for up to three optional vowels. Longer input
        # receives each local alternative independently to prevent exponential growth.
        masks=range(1,(1<<len(sites))) if len(sites)<=3 else (1<<i for i in range(len(sites)))
        for mask in masks:
            changed=[site for i,site in enumerate(sites) if mask&(1<<i)]
            alternate=list(rendered)
            for index,vowel,primary,form,_ in changed:
                alternate[index]=alternate[index].replace(primary,form,1)
            labels=[f"{vowel} [{form}]" for _,vowel,_,form,_ in changed]
            sections="/".join(dict.fromkeys(section for *_,section in changed))
            benchmark_reference=any(site[4]=="UGTPHON reference IPA convention" for site in changed)
            research_merger=any(site[4]=="research /ɛ–e/ merger" for site in changed)
            if benchmark_reference:
                note=(f"{sections}: UGTPHON-correlated reference IPA convention only; non-initial ㅢ after a coda may be written [i]. This is not a normative NIKL Rule 5 claim and is never selected automatically.")
            elif research_merger:
                note=("Research-only optional [ɛ]~[e] realization of ㅐ; group-level Korean mid-front-vowel merger/weak-distinction evidence (Lee & Cho 2021; Eychenne & Jang 2015; Lee 2023, SRC-LEE-2023-SEOUL-MID-FRONT-VOWEL-POSITION). Lee (2023) finds the merger incomplete and position-sensitive. Speaker-specific quality is unknown; canonical broad output is unchanged."
                      if len(sites)<=3 else
                      "Research-only local [ɛ]~[e] candidate for ㅐ, supported at group level (Lee & Cho 2021; Eychenne & Jang 2015; Lee 2023, SRC-LEE-2023-SEOUL-MID-FRONT-VOWEL-POSITION); Lee (2023) finds the merger incomplete and position-sensitive; other optional vowels retain their primary readings.")
            else:
                note=(f"NIKL {sections} permits this alternate; Korean spelling is unchanged."
                      if len(sites)<=3 else
                      f"NIKL {sections} permits this local alternate; other optional vowels keep the primary reading.")
            evidence_status=(
                "research-hypothesis" if research_merger else
                "benchmark-correlated-IPA-notation-candidate-only" if benchmark_reference else
                "standard-pronunciation-rule-4/5-variant-only"
            )
            if research_merger:
                evidence_refs=[_LEE_2023_MID_FRONT_VOWEL_URL]
                uncertainty="Research hypothesis only; the merger is incomplete and position-sensitive, with no speaker-matched audio."
            elif benchmark_reference:
                evidence_refs=list(_UGTPHON_REFERENCE_IPA_URLS)
                uncertainty="Benchmark-correlated transcription convention only; it is not a normative or speaker-general phonological rule."
            else:
                evidence_refs=[_NIKL_STANDARD_PRONUNCIATION_URL]
                for index,_,_,_,_ in changed:
                    word_form=_word_form_at(items,index)
                    qna=_NIKL_GENITIVE_UI_QNA_URLS.get(word_form)
                    if qna and qna not in evidence_refs:
                        evidence_refs.append(qna)
                uncertainty="NIKL Standard Pronunciation Rule 4/5 permits the variant, but this does not select a token-level or speaker-specific realization."
            variants.append({
                "layer":"broad",
                "narrow_candidate":True,
                "syllable_indices":[index for index,_,_,_,_ in changed],
                "ipa":render_syllable_sequence(items,alternate),
                "note":note,
                "vowels":labels,
                "evidence_status":evidence_status,
                "evidence_refs":evidence_refs,
                "environment":note,
                "uncertainty":uncertainty,
                "selected":False,
            })

    # Exact loanword variant: NIKL's 2005 usage column records both 게임[게임]
    # and the fortis-onset variant 게임[께임]. Keep broad /k/ canonical; the
    # source is qualitative and does not identify this token's speaker.
    for i,syllable in enumerate(items):
        if (_word_form_at(items,i)=="게임" and syllable.text=="게"
                and syllable.onset=="ㄱ" and rendered[i].startswith("k")):
            alternate=list(rendered)
            alternate[i]="k͈"+alternate[i][1:]
            variants.append({
                "syllable_indices":[i],
                "ipa":render_syllable_sequence(items,alternate),
                "note":"Research-only optional [k͈] onset in the exact loanword 게임, recorded alongside [k] by NIKL's 2005 usage column (SRC-NIKL-LOANWORD-GAME-2005); canonical broad /k/ is preserved and speaker realization is unknown.",
                "vowels":["게임 [k͈]"],
            })

    # S020 documents /ɥi/ alongside /wi/ and monophthongized [y] for
    # Korean ㅟ. Keep [y] canonical and expose [ɥi] as an additional reading.
    for i,syllable in enumerate(items):
        if syllable.nucleus=="ㅟ" and "y" in rendered[i]:
            alternate=list(rendered)
            alternate[i]=alternate[i].replace("y","ɥi",1)
            variants.append({
                "syllable_indices":[i],
                "ipa":render_syllable_sequence(items,alternate),
                "note":"Korean ㅟ may be realized as [ɥi] in phonetic descriptions; canonical [y] and the existing [wi] variant are retained.",
                "vowels":["ㅟ [ɥi]"],
            })

    # Seoul /h/ has optional [ç] before /i,j/ and [x] before /u/ (S018).
    # Keep broad /h/ canonical; expose these as source-scoped variants only.
    for i,syllable in enumerate(items):
        alternate_initial = (
            "ç" if syllable.nucleus in {"ㅣ","ㅑ","ㅒ","ㅕ","ㅖ","ㅛ","ㅠ"}
            else "x" if syllable.nucleus=="ㅜ" else ""
        )
        if syllable.onset=="ㅎ" and alternate_initial and rendered[i].startswith("h"):
            alternate=list(rendered)
            alternate[i]=alternate_initial+alternate[i][1:]
            variants.append({
                "syllable_indices":[i],
                "ipa":render_syllable_sequence(items,alternate),
                "note":f"Optional Seoul Korean /h/ allophone [{alternate_initial}] in this vowel context; broad canonical [h] is preserved.",
                "vowels":[f"ㅎ [{alternate_initial}]"],
            })

    # Research-only lenis /s/ [ɕ] candidate: Kang (2010) reports acoustic
    # palatalization/coarticulation before /i, ye, ya/ (ㅣ, ㅖ, ㅑ).
    # /yu, yo/ show a distinct spectral pattern; no other /j/ context is
    # inferred. Lee (1993, p.31) classifies its /s/ as fortis, so it is not
    # evidence for lenis /s/; retain Lee only for the separately scoped
    # Seoul /h/ and /l/ allophones. Broad canonical [s] remains unchanged.
    palatal_sibilant_nuclei={"ㅣ","ㅑ","ㅖ"}
    for i,syllable in enumerate(items):
        if syllable.onset=="ㅅ" and syllable.nucleus in palatal_sibilant_nuclei and rendered[i].startswith("s"):
            alternate=list(rendered)
            alternate[i]="ɕ"+alternate[i][1:]
            variants.append({
                "syllable_indices":[i],
                "ipa":render_syllable_sequence(items,alternate),
                "note":"Research-only optional [ɕ] candidate for lenis /s/ before /i, ye, ya/ (S019, Kang 2010); acoustic coarticulation evidence, not a categorical rule. Broad canonical [s] is preserved.",
                "vowels":["ㅅ [ɕ]"],
            })
    # S018: /h/ may be [ɸ] between voiced sounds. Here this is a
    # same-word intervocalic ㅎ onset; canonical broad [h] is preserved.
    for i,syllable in enumerate(items):
        if i>0 and syllable.onset=="ㅎ" and rendered[i].startswith("h"):
            previous=items[i-1]
            if previous.boundary_after!="word" and previous.coda=="":
                alternate=list(rendered)
                alternate[i]="ɸ"+alternate[i][1:]
                variants.append({
                    "syllable_indices":[i-1,i],
                    "ipa":render_syllable_sequence(items,alternate),
                    "note":"Optional Seoul Korean [ɸ] for /h/ between voiced sounds (S018); canonical broad [h] is preserved.",
                    "vowels":["ㅎ [ɸ] intervocalic"],
                })


    # Source-scoped word-initial /h/ labialization before /w/-initial rounded nuclei.
    for i, syllable in enumerate(items):
        if syllable.onset != "ㅎ" or syllable.nucleus not in {"ㅘ","ㅙ","ㅝ","ㅞ"}:
            continue
        if i > 0 and items[i - 1].boundary_after != "word":
            continue
        initial_h = onset_ipa(syllable, i, items, phonemic=False, level="narrow")
        if not initial_h or not rendered[i].startswith(initial_h[0]):
            continue
        alternate = list(rendered)
        alternate[i] = "ɸ" + rendered[i][len(initial_h[0]):]
        variants.append({
            "layer": "narrow", "syllable_indices": [i],
            "ipa": render_syllable_sequence(items, alternate),
            "note": "Shin, Kiaer & Cha (2012, Table 4.6) describe word-initial /h/ as [ɸʷ] before /u,o/; the Korean pronunciation appendix describes [ɸ] before /u,o,w/. For /w/-initial ㅘ/ㅙ/ㅝ/ㅞ, retain the primary onset and expose [ɸ] only as an unselected candidate.",
            "vowels": ["word-initial ㅎ [ɸ] before /w/-initial rounded vowel"],
            "evidence_status": "source-scoped-word-initial-rounded-vowel-allophone",
            "evidence_refs": ["https://doi.org/10.1017/CBO9781139342858.006", "https://fphil.uniba.sk/fileadmin/fif/katedry_pracoviska/kvas/SOS_subory_19_1/SOS_19_1__2020_.pdf", "https://en.wiktionary.org/w/index.php?title=Appendix:Korean_pronunciation&oldid=80470052"],
            "environment": "word-initial onset ㅎ before ㅘ/ㅙ/ㅝ/ㅞ; optional [ɸ] candidate",
            "uncertainty": "The cited sources describe the context-conditioned allophone but do not adjudicate these exact tokens or identify their speaker/dialect. Keep [ɸ] unselected.",
            "selected": False,
        })
    return variants

def realize_syllables(items:list[Syllable],*,level="broad",source_items:list[Syllable]|None=None,palatalize_nasals=True)->dict:
    if level not in {"phonemic","broad","narrow"}: raise ValueError("level must be phonemic, broad, or narrow")
    phonemic=level=="phonemic"
    rendered=[]
    for i,s in enumerate(items):
        genitive_particle=(s.nucleus=="ㅢ" and
                           _word_form_at(items,i) in _NIKL_GENITIVE_UI_PARTICLE_FORMS)
        nucleus=nucleus_ipa(s,phonemic=phonemic,genitive_particle=genitive_particle,level=level)
        rendered.append("".join(onset_ipa(
            s,i,items,phonemic=phonemic,level=level,
            palatalize_nasals=palatalize_nasals
        ) + nucleus + coda_ipa(
            # Lee (1996), as summarized by Kim (2011), describes [nj]/[ɲ]
            # before alveolopalatal affricates; this coda selection remains a
            # source-scoped hypothesis pending direct benchmark-token audio.
            s.coda,phonemic=phonemic,
            palatalized_nasal=(
                not phonemic and palatalize_nasals and s.coda=="ㄴ"
                and i+1<len(items) and s.boundary_after!="word"
                and items[i+1].onset in _PALATALIZING_AFFRICATE_ONSETS
            )
        )))
    if level=="narrow":
        # The second member of a same-word ㄹㄹ geminate is a lateral, not a
        # flap. Before /i,j/, select the source-described palatal lateral [ʎ].
        # The first coda member stays [l]; [ɭ] is a separate pause-/speaker-
        # conditioned variant and is not inferred from orthography.
        for i in range(1,len(items)):
            previous=items[i-1]
            syllable=items[i]
            if (previous.coda=="ㄹ" and previous.boundary_after!="word"
                    and syllable.onset=="ㄹ"
                    and syllable.nucleus in _NARROW_HIGH_FRONT_VOCOID_NUCLEI
                    and rendered[i].startswith("l")):
                rendered[i]="ʎ"+rendered[i][1:]
    ipa=render_syllable_sequence(items,rendered)
    variants=generate_vowel_variants(items,rendered,level=level,source_items=source_items)
    if level=="narrow":
        # Tie bars identify each Korean affricate as one segment. Apply this
        # after candidate generation so its source-conditioned edit rules
        # continue to operate on their untied internal representation.
        rendered=[_serialize_narrow_affricates(segment) for segment in rendered]
        ipa=_serialize_narrow_affricates(ipa)
        variants=[
            ({**variant,"ipa":_serialize_narrow_affricates(variant["ipa"])}
             if isinstance(variant,dict) and isinstance(variant.get("ipa"),str)
             else variant)
            for variant in variants
        ]
    profile_ids={
        "phonemic":"clippyfirst-korean-phonemic-v1",
        "broad":"clippyfirst-korean-broad-v2",
        "narrow":"clippyfirst-korean-narrow-contextual-allophones-v36",
    }
    result={
        "level":level,
        "ipa_profile":profile_ids[level],
        "ipa_profile_version":36 if level=="narrow" else (2 if level=="broad" else 1),
        "ipa_profile_level":level,
        "ipa_profile_status":(
            "partial-research-only" if level=="narrow"
            else "unadjudicated-cross-runtime"
        ),
        "ipa":ipa,
        "syllables":rendered,
        "variants":variants,
        "status":"phonemic" if phonemic else ("rule-supported-broad" if level=="broad" else "partial-narrow-research-profile"),
        "realization_status":"phonemic" if phonemic else ("rule-supported-broad" if level=="broad" else "partial-narrow-research-profile"),
    }
    if level=="narrow":
        result["transcription_profile"]={
            "name":"korean-narrow-contextual-allophones-v36",
            "scope":["explicit IPA tie-bar serialization for affricates","aspiration of lenis ㅅ as [sʰ]","palatalized [ɕʰ] candidate before ㅣ, ㅖ, ㅑ (Kang 2010; partial narrow profile)","shared Native/Narrow [ɲ] for onset ㄴ before /j/-initial nuclei ㅑ, ㅒ, ㅕ, ㅖ, ㅛ, ㅠ; not generalized to ㅣ",
                "shared Native/Narrow same-word coda ㄴ before ㅈ/ㅉ/ㅊ selects [ɲ], with [nj] retained as an unselected Narrow alternative (Lee 1996, summarized by Kim 2011 §2.3); no generalization before other consonants","word-initial ㅎ is [ç] before /i,j/, [x] before /ɯ/, and [ɸʷ] before /u,o/; /w/-initial ㅘ/ㅙ/ㅝ/ㅞ expose optional [ɸ] candidates; word-medial voiced counterparts remain separate","after a same-word sonorant coda, /h/ may weaken, partially lenite or delete variably; same-word coda ㄹ + onset ㅎ exposes unselected [ɾ.ɦ]/[ɾ.ʝ] and [ɭ.ɦ]/[ɭ.ʝ] interaction candidates plus a separate [ɾ] + /h/-deletion path; no candidate is selected without token-specific speaker/audio evidence","same-word intervocalic ㅎ is vowel-conditioned: [ʝ] before /i,j/, [ɣ] before /ɯ/, [β] before /o,u/, and [ɦ] elsewhere (Shin, Kiaer & Cha 2012); word-initial [ç]/[x] remain separate","tense ㅆ remains [s͈]; its palatalization is not assumed because evidence is mixed","coda ㄹ exposes optional [ɭ] variants word-finally, before same-word consonants and before ㅎ; candidates carry preceding-vowel, following-place and word-length evidence context from Crosby & Dalola (2021), Crosby (2024), and Crosby & Seo (2025); never selected without speaker/dialect/audio evidence","second member of a same-word ㄹㄹ geminate before /i,j/ selects [ʎ] in v33; [lʲ] remains an unselected gradient alternative; first coda member remains [l] unless a speaker/pause profile selects [ɭ] (Kang 2017, summarized by Crosby & Dalola 2021)","word-final coda stops retain the conventional unreleased [p̚,t̚,k̚] primary but expose optional released [p,t,k] alternatives; release is not selected from text because burst occurrence varies by study/task and no token audio is available","ㅟ retains primary [y] but exposes source-scoped [wi] in strong onsetless initial position, [ɥi] in non-initial/postconsonantal position, and a combined [ɕʰɥi] candidate for ㅅ+ㅟ; none is selected without speaker/audio evidence","second member of same-word geminate ㄹ before /i,j/ selects [ʎ] in v33; [lʲ] is an unselected gradient alternative; coda [ɭ] remains a separate pause-/speaker-conditioned variant","non-word-initial ㄴ+ㅢ (늬) exposes a source-supported optional [ɲi] candidate after /ɨy/→[i] monophthongization; primary [ni] remains unchanged and 니/word-initial 늬 are excluded","same-word geminate ㄹㄹ exposes source-specific [ɭ.ɭ] as an unselected candidate; before /i,j/, [ɭ]→[ʎ] and existing [lʲ]/[ɭ.ʎ]/[ʎ.ʎ] candidates remain separate","/kʰ/ before ㅡ exposes [kx]; before ㅣ or /j/-initial nuclei it exposes source [cç] and separate benchmark-style [kç] notation candidates; none is selected","/s,s͈/ before ㅟ exposes [ʃʰ]/[ʃ͈] postalveolar candidates alongside existing [ɕ] candidates; [ʃ͈] is marginal and unselected","shared Narrow nucleus-conditioned quality targets: ㅏ/ㅑ/ㅘ [a̠], ㅓ/ㅕ/ㅝ [ʌ̹], ㅗ [o̞] but ㅛ /jo/ [jo], ㅔ/ㅖ/ㅞ [e̞], ㅐ/ㅒ/ㅙ [ɛ̝], and ㅚ [ø̞]; cross-corpus [ɛ] and [e̞] notations remain explicit unselected alternatives"],
            "sources":[
                "Lee, Hyun Bok (1993), Korean, Illustrations of the IPA: /h/ [ç] before /i,j/ and [x] before /u/; /s/ is classified as fortis in this description: https://doi.org/10.1017/S0025100300004758",
                "Kang, Hyunsook (2010), Coarticulation effects of Korean sibilant /s/ before a high front segment: https://doi.org/10.17959/sppm.2010.16.1.3",
                "Kim, Young Shin (2011), UCL PhD thesis, diphthong /ɥi/ and its [ɥi], [ø], [y] realizations: https://discovery.ucl.ac.uk/id/eprint/1324541/1/1324541.pdf",
                "Cho, Jun & Ladefoged (2002), via High-toned [il] in Korean: https://www.sciencedirect.com/science/article/pii/S0095447015000339",
                "Kang (2010), Coarticulation effects of Korean sibilant /s/ before a high front segment: https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART001444770",
                "Ahn (2009), Korean /n/-deletion: phonetic initial strengthening to denasalization; related initial-deletion evidence, not direct support for generalized [ɲ]: https://doi.org/10.17959/sppm.2009.15.1.53",
                "Lee (1996), Korean Phonetics, summarized in the UCL thesis: https://discovery.ucl.ac.uk/1324541/1/1324541.pdf",
                "Kang & Lee (2019), The Realizations of /h/ in Seoul and Gwangju Koreans: speaker- and dialect-conditioned weakening/deletion; https://doi.org/10.17290/jlsk.2019..84.175",
                "Eom (2014), Phonetic realizations of /h/ after a sonorant in Korean: residual effects and non-categorical realization; https://doi.org/10.17959/sppm.2014.20.3.357",
                "Crosby, Drew & Dalola, Amanda (2021), Phonetic variation in the Korean liquid phoneme; intervocalic [ɾ] is near-categorical and retroflex laterals are position-/pause-conditioned; https://doi.org/10.3765/plsa.v6i1.5002",
                "Crosby, Drew (2024), A Sociolinguistic Study of the Retroflex Variant of the Korean Liquid Phoneme; coda [ɭ] is more frequent word-finally and before /h/ and varies by dialect, gender, age and style; https://doi.org/10.20405/kl.2024.02.102.63",
                "Kim-Renaud, Young-Key (2022), Phonology: An Overview, The Cambridge Handbook of Korean Linguistics, pp. 17-56; position-conditioned [wi]/[ɥi] and iterative palatalization in /swi/: https://doi.org/10.1017/9781108292351",
                "Choi, Young-seon & Oh, Mi-ra (2014), Palatalization of 늬 /nɨy/ in non-word-initial position; two production experiments report [ɲi] after monophthongization: https://doi.org/10.17959/sppm.2014.20.2.229",
                "Wiktionary contributors, Appendix: Korean pronunciation, revision 80470052; /kʰ/→[kx] before /ɯ/, [cç] before /i,j/, /s,s͈/ postalveolarization before /y,ɥ/, /ll/→[ɭɭ], and [ɭ]→[ʎ] before /i,j/: https://en.wiktionary.org/w/index.php?title=Appendix:Korean_pronunciation&oldid=80470052",
            ],
            "limitations":["partial profile, not a complete narrow transcription","models word-initial [ç]/[x]/[ɸʷ] and word-medial [ʝ]/[ɣ]/[β]/[ɦ] in cited Seoul contexts; /w/-initial [ɸ] is an unselected candidate; onset [ɭ] remains an unselected conflict variant, coda [ɭ] is exposed only as a speaker-conditioned sociophonetic variant word-finally/preconsonantally/pre-/h/, and geminate [lʲ] only as a gradient high-front coarticulation candidate; post-sonorant /h/ weakening, partial lenition and deletion remain unresolved; [ɾ.ɦ]/[ɾ.ʝ] and [ɭ.ɦ]/[ɭ.ʝ] are unselected interaction hypotheses, not speaker-independent outputs","the [ɲ] choice before /j/-initial nuclei is a research-profile generalization; do not treat it as universal speaker-independent output",
                "coda ㄴ→[ɲ] before ㅈ/ㅉ/ㅊ follows a descriptive Lee (1996) account cited second-hand in Kim (2011); [nj] remains an unselected alternative and the selected compact [ɲ] is not speaker-matched acoustic adjudication","does not force palatalization of tense /s͈/ because the available literature reports variation and disagreement","released coda [p,t,k] alternatives are word-final and unselected; Kim & Jongman (1996) observed bursts after 83% of stops in a four-speaker sample, while Cha (2026) did not quantify burst frequency; do not infer release from spelling","ㅟ [wi]/[ɥi] and ㅅ+ㅟ palatalization candidates are source-scoped and unselected; the chapter synthesizes prior research and does not identify a particular speaker or token; do not treat one realization as universal","the geminate [ɭ.ʎ] candidate composes separate coda-retroflex and pre-/i,j/ palatal-lateral descriptions; no source directly adjudicates the combined sequence","Wiktionary appendix candidates are community-maintained transcription conventions and share lineage with SIGMORPHON/IPA-Dict; they are not independent acoustic evidence; benchmark [kç] is kept distinct from source [cç]","the non-word-initial 늬 [ɲi] candidate is limited to ㄴ+ㅢ after /ɨy/ monophthongization; it is unselected and not generalized to 니, word-initial 늬, or all /n+i/","reference vowel-quality candidates are corpus-transcription conventions, not token-level acoustic evidence; /o/ has per-occurrence variation and the IPA-Dict/SIGMORPHON lineage is shared","partial source-phonology profile; selected IPA inventory uses the project-approved Narrow v36 Ukrainian correspondence adapter; provisional correspondences remain candidate-only"],
            "target_compatible":True,
        }
    return result
