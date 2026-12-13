from __future__ import annotations
import csv
import json
import re
import unicodedata
import sysconfig
from pathlib import Path
from .hangul import decompose_hangul, compose_hangul
from .phonology import parse_syllables, L_JAMO, V_JAMO, T_JAMO
from .rules import apply_ordered_rules
from .ipa import generate_vowel_variants, realize_syllables, nucleus_ipa, render_syllable_sequence, NARROW_REFERENCE_VOWEL_QUALITY_BY_HANGUL
from .ipa_profiles import PROFILE_REGISTRY, build_extended_ipa_result
from .ukrainian_adapter import UkrainianTargetAdapter
from .orthography import render_sequence
from .ipa_target_renderer import render_ipa_sequence_to_ukrainian, render_profiled_ipa_to_ukrainian, render_research_profile_candidate
from .source_adjudications import source_adjudications_for_input, registry_metadata

_LEXICON_PATH=Path(__file__).resolve().parents[2]/"data"/"korean"/"lexical_pronunciations.csv"
_INSTALLED_LEXICON_PATH=Path(sysconfig.get_path("data"))/"share"/"korean-ukrainian-phonetic-system"/"lexical_pronunciations.csv"

def _load_lexicon():
    # Select one data root: prefer the checkout, then the installed wheel.
    # Never mix dated additions from site-packages into a checkout lexicon (or
    # vice versa), because stale installed additions can override current data.
    base = {}
    selected_data_dir = None
    for path in (_LEXICON_PATH, _INSTALLED_LEXICON_PATH):
        try:
            with path.open(encoding="utf-8-sig", newline="") as stream:
                base = {row["input"]: row for row in csv.DictReader(stream) if row.get("input")}
                selected_data_dir = path.parent
                break
        except FileNotFoundError:
            continue

    if selected_data_dir is not None:
        for add_path in sorted(selected_data_dir.glob("lexical_additions_*.csv")):
            try:
                with add_path.open(encoding="utf-8-sig", newline="") as stream:
                    for row in csv.DictReader(stream):
                        if row.get("input"):
                            base[row["input"]] = row
            except FileNotFoundError:
                continue
    return base

LEXICAL_PRONUNCIATIONS=_load_lexicon()

RESEARCH_LEXICAL_INPUT_KINDS = frozenset({"kozak-research-only", "variant-aware-research"})


def _apply_lexical_pronunciations(items, *, include_research_lexical=True):
    """Apply exact lexical forms; optionally ablate research-only overlays with traceability."""
    from .phonology import parse_syllables
    traces=[]
    i=0
    while i<len(items):
        j=i+1
        while j<len(items) and items[j-1].boundary_after!="word":
            j+=1
        group=items[i:j]
        word="".join(s.text for s in group)
        entry=LEXICAL_PRONUNCIATIONS.get(word)
        if entry:
            input_kind=entry.get("input_kind","")
            if not include_research_lexical and input_kind in RESEARCH_LEXICAL_INPUT_KINDS:
                traces.append({
                    "rule_id":"LEXICON","name":"lexical-pronunciation","changed":False,
                    "status":"research-lexical-excluded","input_kind":input_kind,
                    "source":entry.get("source_url",""),
                    "license_context":entry.get("rule_notes",""),
                })
                i=j
                continue
            surface=parse_syllables(entry["surface_hangul"])
            if len(surface)!=len(group):
                traces.append({
                    "rule_id":"LEXICON","name":"lexical-pronunciation","changed":False,
                    "status":"invalid-entry","input_kind":input_kind,
                    "confidence":entry.get("confidence","unknown"),
                    "source":entry.get("source_url",""),
                    "notes":f"syllable count mismatch for {word}: {len(group)} != {len(surface)}"
                })
            else:
                before=[s.to_dict() for s in group]
                for target,source in zip(group,surface):
                    target.onset,target.nucleus,target.coda=source.onset,source.nucleus,source.coda
                traces.append({
                    "rule_id":"LEXICON","name":"lexical-pronunciation","changed":before != [s.to_dict() for s in group],
                    "before":before,"after":[s.to_dict() for s in group],
                    "status":"lexical-override","input_kind":input_kind,
                    "confidence":entry.get("confidence","unknown"),
                    "source":entry.get("source_url",""),"license_context":entry.get("rule_notes","")
                })
        i=j
    return traces

DEFAULT_WEIGHTS={"consonantal":2.0,"sonorant":1.5,"syllabic":1.0,"voice":1.0,"continuant":1.5,"nasal":1.5,"lateral":1.0,"rhotic":1.0,"labial":1.5,"coronal":1.5,"dorsal":1.5,"palatal":2.0,"palatalized":1.5,"affricate":1.5,"aspirated":0.5,"long":0.5}

def _validate_korean_input(text):
    """Reject empty and non-Hangul input consistently at every public stage."""
    if not isinstance(text, str):
        raise TypeError("Korean input must be a string")
    for i, char in enumerate(text):
        if char.isspace():
            continue
        if not ("가" <= char <= "힣"):
            raise ValueError(f"unsupported non-Hangul character at index {i}: {char!r}")
    if not any("가" <= char <= "힣" for char in text):
        raise ValueError("input must contain at least one precomposed Hangul syllable")

def analyze_korean(text):
    _validate_korean_input(text)
    return [{"orthography":c,"decomposition":decompose_hangul(c)} for c in text if "가"<=c<="힣"]

def phonologize_korean(text):
    _validate_korean_input(text)
    items=parse_syllables(text)
    return {"input":text,"syllables":[x.to_dict() for x in items],"analysis_status":"canonical_structural_representation"}

def _render_surface_hangul(items):
    """Compose the current phonological state back into inspectable Hangul.

    Syllable.text intentionally remains the source orthography for tracing.
    This renderer uses the mutable onset/nucleus/coda fields, making the
    research engine's surface-form boundary explicit instead of forcing
    callers to infer it from source text mixed with changed jamo fields.
    """
    rendered=[]
    for item in items:
        try:
            indices={
                "L":L_JAMO.index(item.onset),
                "V":V_JAMO.index(item.nucleus),
                "T":T_JAMO.index(item.coda),
            }
        except ValueError as exc:
            raise ValueError(
                f"cannot compose research surface for syllable {item.text!r}: "
                f"{item.onset!r}/{item.nucleus!r}/{item.coda!r}"
            ) from exc
        rendered.append(compose_hangul(indices))
        if item.boundary_after=="word":
            rendered.append(" ")
    return "".join(rendered).strip()

def _apply_lexical_ipa(items,ipa_result, *, lexicon=None):
    """Use allowed sourced surface IPA without overriding phonemic mode."""
    lexicon = LEXICAL_PRONUNCIATIONS if lexicon is None else lexicon
    if ipa_result.get("level")!="broad":
        return ipa_result
    syllable_ipa=list(ipa_result["syllables"])
    i=0
    while i<len(items):
        j=i+1
        while j<len(items) and items[j-1].boundary_after!="word":
            j+=1
        word="".join(s.text for s in items[i:j])
        entry=lexicon.get(word)
        if entry:
            values=entry.get("ipa_syllables","").split("|")
            if len(values)==j-i and all(values):
                syllable_ipa[i:j]=values
        i=j
    rendered=syllable_ipa[0] if syllable_ipa else ""
    for i in range(1,len(syllable_ipa)):
        separator=" " if items[i-1].boundary_after=="word" else "."
        rendered+=separator+syllable_ipa[i]
    ipa_result["syllables"]=syllable_ipa
    ipa_result["ipa"]=rendered
    # Preserve explicitly licensed lexical alternatives as separate typed
    # candidates. They are not silently selected as the Ukrainian target.
    lexical_alternatives=[]
    i=0
    while i<len(items):
        j=i+1
        while j<len(items) and items[j-1].boundary_after!="word":
            j+=1
        word="".join(s.text for s in items[i:j])
        entry=lexicon.get(word)
        if entry:
            alternate=entry.get("alternate_ipa_syllables","").split("|")
            if len(alternate)==j-i and all(alternate):
                alternate_ipa=alternate[0]
                for k in range(1,len(alternate)):
                    alternate_ipa+=(" " if items[i+k-1].boundary_after=="word" else ".")+alternate[k]
                lexical_alternatives.append({
                    "input":word,
                    "surface_hangul":entry.get("alternate_surface_hangul",""),
                    "ipa":alternate_ipa,
                    "status":entry.get("ipa_adjudication_status") or "provisional",
                    "source":entry.get("source_url",""),
                })
        i=j
    # The target adapter must not consume these as approved alternatives until the case gate clears.
    ipa_result["lexical_alternatives"]=lexical_alternatives
    # Recompute §4 alternatives after lexical IPA has restored sourced length
    # and segment detail, so variants inherit the exact primary syllables.
    ipa_result["variants"]=generate_vowel_variants(items,syllable_ipa,level=ipa_result.get("level","broad"))
    return ipa_result


def _apply_lexical_length_to_narrow(items, ipa_result, *, lexicon=None, source_items=None):
    """Carry only dictionary-attested vowel length into Narrow; keep allophones engine-derived."""
    lexicon = LEXICAL_PRONUNCIATIONS if lexicon is None else lexicon
    syllable_ipa = list(ipa_result.get("syllables", []))
    applied = []
    i = 0
    while i < len(items):
        j = i + 1
        while j < len(items) and items[j - 1].boundary_after != "word":
            j += 1
        word = "".join(item.text for item in items[i:j])
        entry = lexicon.get(word)
        if entry:
            source_ipa = (entry.get("ipa_syllables") or "").split("|")
            if len(source_ipa) == j - i and all(source_ipa):
                for offset, source_syllable_ipa in enumerate(source_ipa):
                    index = i + offset
                    if "ː" not in source_syllable_ipa or "ː" in syllable_ipa[index]:
                        continue
                    # Match the nucleus vowel, not the complete Hangul nucleus:
                    # compound glide nuclei such as ㅠ are rendered /ju/, so
                    # matching "ju" against the output would miss the length
                    # position after the vowel (/juː/), or attach it after /j/.
                    vowel_bases = frozenset("aeiouʌɘɛøæɯɨɐɑɒɜɤɞɵʉyɪʊɚɝ")
                    target_chars = list(syllable_ipa[index])
                    vowel_positions = [
                        position for position, char in enumerate(target_chars)
                        if char in vowel_bases
                    ]
                    if not vowel_positions:
                        continue
                    vowel_position = vowel_positions[-1]
                    while (
                        vowel_position + 1 < len(target_chars)
                        and unicodedata.combining(target_chars[vowel_position + 1])
                    ):
                        vowel_position += 1
                    target_chars.insert(vowel_position + 1, "ː")
                    syllable_ipa[index] = "".join(target_chars)
                    applied.append({"input":word,"syllable_index":index,"source_ipa":source_syllable_ipa,"narrow_ipa":syllable_ipa[index],"source_url":entry.get("source_url",""),"status":"dictionary-attested-length-project-narrow-realization"})
        i = j
    if applied:
        ipa_result["syllables"] = syllable_ipa
        ipa_result["ipa"] = render_syllable_sequence(items, syllable_ipa)
        ipa_result["variants"] = generate_vowel_variants(items, syllable_ipa, level="narrow", source_items=source_items)
    ipa_result["lexical_length_provenance"] = applied
    return ipa_result


def _apply_lexical_alternatives_to_narrow(items, ipa_result, *, lexicon=None, source_text=None):
    """Expose exact dictionary-listed lexical alternatives inside Narrow's own output set."""
    lexicon = LEXICAL_PRONUNCIATIONS if lexicon is None else lexicon
    variants = list(ipa_result.get("variants", []))
    # Exact whole-token lookup is authoritative for unspaced lexical input.
    # It also avoids relying on mutable surface-boundary metadata after the
    # rule engine has transformed syllables. The CSV IPA is project-derived
    # from the dictionary's Hangul alternative and remains explicitly unselected.
    exact_word = source_text.strip() if isinstance(source_text, str) else ""
    if exact_word and not any(char.isspace() for char in exact_word):
        entry = lexicon.get(exact_word)
        alt_surface = (entry or {}).get("alternate_surface_hangul", "")
        alt_ipa = (entry or {}).get("alternate_ipa_syllables", "").split("|")
        if entry and alt_surface and len(alt_ipa) == len(items) and all(alt_ipa):
            alt_items = parse_syllables(alt_surface)
            if len(alt_items) == len(items):
                alt_result = realize_syllables(alt_items, level="narrow")
                alt_lexicon = {alt_surface: {"ipa_syllables": "|".join(alt_ipa)}}
                alt_result = _apply_lexical_length_to_narrow(
                    alt_items, alt_result, lexicon=alt_lexicon, source_items=alt_items
                )
                narrow_alternative = render_syllable_sequence(items, alt_result["syllables"])
            else:
                narrow_alternative = render_syllable_sequence(items, alt_ipa)
            lexical_variant = {
                "layer": "narrow",
                "syllable_indices": list(range(len(items))),
                "ipa": narrow_alternative,
                "evidence_status": "dictionary-attested-lexical-pronunciation-variant-only",
                "evidence_refs": [entry.get("source_url", "")] if entry.get("source_url") else [],
                "environment": entry.get("variant_note") or entry.get("rule_notes") or "Exact dictionary-listed alternate Hangul pronunciation; IPA is project-derived.",
                "uncertainty": "The dictionary supplies Hangul pronunciation, not IPA. Narrow realization is project-derived and not speaker- or token-acoustically adjudicated.",
                "selected": False,
            }
            if "ː" in narrow_alternative:
                lexical_variant["component_evidence_statuses"] = ["reference-transcription-convention-candidate-only"]
                lexical_variant["component_source_conditioning"] = [{
                    "rule_id": "narrow-lexical-length-reference-notation-v1",
                    "exact_lexeme": exact_word,
                    "notation": "dictionary-attested-long-form-retained-as-unselected-reference-candidate",
                    "selection": "unselected",
                }]
                lexical_variant["evidence_refs"] = list(dict.fromkeys([
                    *lexical_variant["evidence_refs"],
                    "SRC-SIGMORPHON-2021-KO",
                    "SRC-WIKIPRON-KOR-NARROW-2021",
                ]))
            variants.append(lexical_variant)
            ipa_result["variants"] = variants
            return ipa_result
    i = 0
    while i < len(items):
        j = i + 1
        while j < len(items) and items[j - 1].boundary_after != "word":
            j += 1
        word = "".join(item.text for item in items[i:j])
        entry = lexicon.get(word)
        alt_surface = (entry or {}).get("alternate_surface_hangul", "")
        alt_ipa = (entry or {}).get("alternate_ipa_syllables", "").split("|")
        if alt_surface and len(alt_ipa) == j - i and all(alt_ipa):
            alt_items = parse_syllables(alt_surface)
            if len(alt_items) == j - i:
                alt_result = realize_syllables(alt_items, level="narrow")
                alt_lexicon = {alt_surface: {"ipa_syllables":"|".join(alt_ipa)}}
                alt_result = _apply_lexical_length_to_narrow(alt_items, alt_result, lexicon=alt_lexicon, source_items=alt_items)
                lexical_variant = {"layer":"narrow","syllable_indices":list(range(i,j)),"ipa":render_syllable_sequence(items[i:j],alt_result["syllables"]),"evidence_status":"dictionary-attested-lexical-pronunciation-variant-only","evidence_refs":[entry.get("source_url","")] if entry.get("source_url") else [],"environment":entry.get("variant_note") or entry.get("rule_notes") or "Exact dictionary-listed alternate Hangul pronunciation; IPA is project-derived.","uncertainty":"The dictionary supplies Hangul pronunciation, not IPA. Narrow realization is project-derived and not speaker- or token-acoustically adjudicated.","selected":False}
                if "ː" in lexical_variant["ipa"]:
                    lexical_variant["component_evidence_statuses"] = ["reference-transcription-convention-candidate-only"]
                    lexical_variant["component_source_conditioning"] = [{
                        "rule_id": "narrow-lexical-length-reference-notation-v1",
                        "exact_lexeme": word,
                        "notation": "dictionary-attested-long-form-retained-as-unselected-reference-candidate",
                        "selection": "unselected",
                    }]
                    lexical_variant["evidence_refs"] = list(dict.fromkeys([
                        *lexical_variant["evidence_refs"],
                        "SRC-SIGMORPHON-2021-KO",
                        "SRC-WIKIPRON-KOR-NARROW-2021",
                    ]))
                variants.append(lexical_variant)
        i = j
    ipa_result["variants"] = variants
    return ipa_result



REFERENCE_QUALITY_BASE_CANDIDATE_LIMIT = 24
REFERENCE_QUALITY_EVIDENCE_REFS = (
    "SRC-IPA-DICT-KO",
    "SRC-SIGMORPHON-2021-KO",
    "SRC-UGTPHON-EMNLP-2026",
)


POST_CODA_UI_REFERENCE_FORMS = {
    "대황본의": "ㄴ",
    "염전의": "ㄴ",
    "대한민국의": "ㄱ",
}
SIGMORPHON_OPTIONAL_LENGTH_WORDS = frozenset({
    "건물", "건축학", "검증", "경마", "경상북도", "경찰관", "권총", "널빤지",
    "면역", "명령", "명명", "벌이다", "범어", "변화하다", "별자리", "서사시",
    "서식지", "섣달", "성감", "성자", "성체", "성탄절", "어른", "어학",
    "연골", "연예인", "연출", "염세관", "영원", "영원하다", "전당포", "전략",
    "전사", "전어", "전철", "정리하다", "정석", "처녀성", "천식",
})
SIGMORPHON_OPTIONAL_FIRST_SYLLABLE_LENGTH_WORDS = {
    "반주": {"vowel": "a̠", "wiktionary_revision": "44668468"},
    "사실상": {"vowel": "a̠", "wiktionary_revision": "89967057"},
    "산과": {"vowel": "a̠", "wiktionary_revision": "61308985"},
    "구전": {"vowel": "u", "wiktionary_revision": "61139673"},
    "모국어": {"vowel": "o̞", "wiktionary_revision": "66053723"},
    "비번": {"vowel": "i", "wiktionary_revision": "68847896"},
    "굶다": {"vowel": "u", "wiktionary_revision": "83384181"},
    "보장": {"vowel": "o̞", "wiktionary_revision": "44256751"},
    "미신": {"vowel": "i", "wiktionary_revision": "62195431"},
    "곰쥐": {"vowel": "o̞", "wiktionary_revision": "81884582"},
    "문의": {"vowel": "u", "wiktionary_revision": "66073146"},
    "개장": {"vowel": "ɛ", "narrow_vowel": "ɛ̝", "wiktionary_revision": "61829025"},
    "깨다": {"vowel": "ɛ", "narrow_vowel": "ɛ̝", "wiktionary_revision": "62230018"},
}


def _apply_narrow_reference_quality_to_sequence(items, ipa, *, source_items=None):
    """Apply the v35 Hangul-nucleus map to a candidate sequence without global IPA replacement."""
    nuclei = source_items if source_items and len(source_items) == len(items) else items
    parts = re.split(r"([.\s])", str(ipa))
    syllable_index = 0
    for index, part in enumerate(parts):
        if not part or part in {".", " "}:
            continue
        if syllable_index < len(items):
            target = NARROW_REFERENCE_VOWEL_QUALITY_BY_HANGUL.get(nuclei[syllable_index].nucleus)
            if target:
                base, replacement = target
                chars = list(unicodedata.normalize("NFD", part))
                position = next((i for i in range(len(chars) - 1, -1, -1) if chars[i] == base), None)
                if position is not None and not (
                    position + 1 < len(chars) and unicodedata.combining(chars[position + 1])
                ):
                    chars[position:position + 1] = list(unicodedata.normalize("NFD", replacement))
                    parts[index] = unicodedata.normalize("NFC", "".join(chars))
        syllable_index += 1
    return "".join(parts)


def _apply_reference_quality_variants_to_narrow(items, ipa_result, *, source_text="", source_items=None):
    """Add source-observed IPA notation candidates to Narrow's own variant set."""
    variants = list(ipa_result.get("variants", []))
    quality_source_items = source_items if source_items and len(source_items) == len(items) else items
    broad_candidates = generate_vowel_variants(
        items, ipa_result.get("syllables", []), level="broad", source_items=quality_source_items
    )
    promoted_broad_candidates = [
        {
            **candidate,
            "ipa": _apply_narrow_reference_quality_to_sequence(quality_source_items, candidate.get("ipa", ""), source_items=quality_source_items),
            "layer": "narrow",
            "selected": False,
        }
        for candidate in broad_candidates
        if candidate.get("narrow_candidate") and candidate.get("ipa")
    ]
    variants.extend(promoted_broad_candidates)
    candidates = [ipa_result.get("ipa", "")]
    candidates.extend(variant.get("ipa", "") for variant in variants if variant.get("layer") in (None, "narrow"))
    bases = []
    seen_bases = set()
    for candidate in candidates:
        if candidate and candidate not in seen_bases:
            seen_bases.add(candidate)
            bases.append(candidate)
            if len(bases) >= REFERENCE_QUALITY_BASE_CANDIDATE_LIMIT:
                break
    seen_variants = set(seen_bases)
    quality_bases = []

    def collect_base_provenance(candidate_ipa):
        matching = [
            (index, variant)
            for index, variant in enumerate(variants, start=1)
            if isinstance(variant, dict) and variant.get("ipa") == candidate_ipa
        ]
        refs, statuses, conditioning, ids = [], [], [], []
        syllable_indices, vowels, notes, environments, uncertainties = [], [], [], [], []
        for matching_index, base_variant in matching:
            refs.extend(
                ref for ref in base_variant.get("evidence_refs", [])
                if isinstance(ref, str) and ref
            )
            existing_statuses = base_variant.get("component_evidence_statuses", [])
            if isinstance(existing_statuses, list):
                statuses.extend(existing_statuses)
            if base_variant.get("evidence_status"):
                statuses.extend(
                    status.strip() for status in str(base_variant["evidence_status"]).split(";")
                    if status.strip()
                )
            existing_conditioning = base_variant.get("component_source_conditioning", [])
            if isinstance(existing_conditioning, list):
                conditioning.extend(item for item in existing_conditioning if isinstance(item, dict))
            direct_conditioning = base_variant.get("source_conditioning")
            if isinstance(direct_conditioning, dict):
                conditioning.append(direct_conditioning)
            for field in ("composed_from_variant_ids", "component_variant_ids"):
                value = base_variant.get(field, [])
                if isinstance(value, list):
                    ids.extend(value)
            ids.append(base_variant.get("id") or f"narrow-variant-{matching_index}")
            for field, target in (
                ("syllable_indices", syllable_indices), ("vowels", vowels),
                ("note", notes), ("environment", environments), ("uncertainty", uncertainties),
            ):
                value = base_variant.get(field)
                if isinstance(value, list) and field in {"syllable_indices", "vowels"}:
                    target.extend(value)
                elif isinstance(value, str) and value:
                    target.append(value)
        conditioning = list({
            json.dumps(item, sort_keys=True, ensure_ascii=False): item for item in conditioning
        }.values())
        return {
            "refs": list(dict.fromkeys(refs)),
            "statuses": list(dict.fromkeys(statuses)),
            "conditioning": conditioning,
            "ids": list(dict.fromkeys(ids)),
            "syllable_indices": sorted(set(syllable_indices)),
            "vowels": list(dict.fromkeys(vowels)),
            "notes": list(dict.fromkeys(notes)),
            "environments": list(dict.fromkeys(environments)),
            "uncertainties": list(dict.fromkeys(uncertainties)),
        }

    def merge_variant_provenance(existing, extra):
        for field in (
            "evidence_refs", "component_evidence_statuses", "composed_from_variant_ids",
            "syllable_indices", "vowels",
        ):
            left = existing.get(field, [])
            right = extra.get(field, [])
            if isinstance(left, list) and isinstance(right, list):
                existing[field] = list(dict.fromkeys(left + right))
        left_conditioning = existing.get("component_source_conditioning", [])
        right_conditioning = extra.get("component_source_conditioning", [])
        conditions = (
            (left_conditioning if isinstance(left_conditioning, list) else [])
            + ([existing["source_conditioning"]] if isinstance(existing.get("source_conditioning"), dict) else [])
            + (right_conditioning if isinstance(right_conditioning, list) else [])
            + ([extra["source_conditioning"]] if isinstance(extra.get("source_conditioning"), dict) else [])
        )
        existing["component_source_conditioning"] = list({
            json.dumps(item, sort_keys=True, ensure_ascii=False): item
            for item in conditions if isinstance(item, dict)
        }.values())
        if isinstance(extra.get("source_conditioning"), dict):
            existing["source_conditioning"] = extra["source_conditioning"]
        for field in ("environment", "uncertainty", "note"):
            values = [existing.get(field), extra.get(field)]
            existing[field] = "; ".join(dict.fromkeys(
                value for value in values if isinstance(value, str) and value
            ))
        if not existing.get("source_conditioning") and isinstance(extra.get("source_conditioning"), dict):
            existing["source_conditioning"] = extra["source_conditioning"]

    for candidate_index, candidate in enumerate(bases, start=1):
        transformed = _apply_narrow_reference_quality_to_sequence(
            quality_source_items, candidate, source_items=quality_source_items
        )
        for value in (candidate, transformed):
            if value and value not in quality_bases:
                quality_bases.append(value)
        if transformed == candidate:
            continue
        parts = re.split(r"([.\s])", candidate)
        syllable_index = 0
        changed_sites = []
        for part_index, part in enumerate(parts):
            if not part or part == "." or part.isspace():
                continue
            if syllable_index < len(quality_source_items):
                source_nucleus = quality_source_items[syllable_index].nucleus
                target = NARROW_REFERENCE_VOWEL_QUALITY_BY_HANGUL.get(source_nucleus)
                if target and target[0] in part:
                    changed_sites.append({
                        "syllable_index": syllable_index,
                        "hangul_nucleus": source_nucleus,
                        "base": target[0],
                        "replacement": target[1],
                    })
            syllable_index += 1
        if not changed_sites:
            continue
        base_meta = collect_base_provenance(candidate)
        conditioning = {
            "rule_id": "narrow-reference-vowel-quality-by-hangul-nucleus-v35",
            "source_nuclei": changed_sites,
            "selection": "unselected-composed-narrow-candidate",
        }
        quality_status = "source-nucleus-conditioned-narrow-profile-variant-only"
        reference_convention_status = "reference-transcription-convention-candidate-only"
        quality_variant = {
            "id": f"narrow-source-nucleus-quality-v35-{candidate_index}",
            "layer": "narrow",
            "syllable_indices": sorted(set(base_meta["syllable_indices"] + [
                site["syllable_index"] for site in changed_sites
            ])),
            "ipa": transformed,
            "evidence_status": quality_status,
            "component_evidence_statuses": list(dict.fromkeys(
                base_meta["statuses"] + [quality_status, reference_convention_status]
            )),
            "evidence_refs": list(dict.fromkeys(base_meta["refs"] + list(REFERENCE_QUALITY_EVIDENCE_REFS))),
            "source_conditioning": conditioning,
            "component_source_conditioning": list({
                json.dumps(item, sort_keys=True, ensure_ascii=False): item
                for item in base_meta["conditioning"] + [conditioning]
            }.values()),
            "composed_from_variant_ids": base_meta["ids"],
            "environment": "; ".join(base_meta["environments"] + [
                "v35 vowel quality is applied only at the corresponding source Hangul nucleus"
            ]),
            "uncertainty": " ".join(base_meta["uncertainties"] + [
                "Profile-level reference convention; not a speaker-specific acoustic measurement."
            ]),
            "note": "; ".join(base_meta["notes"] + [
                "Source-nucleus-conditioned v35 primary quality applied to a composed candidate."
            ]),
            "vowels": list(dict.fromkeys(base_meta["vowels"] + [
                f"{site['hangul_nucleus']} [{site['replacement']}] v35 primary"
                for site in changed_sites
            ])),
            "source_span": {"start": 0, "end": len(source_text.strip())},
            "selected": False,
        }
        existing_quality_variant = next(
            (variant for variant in variants if isinstance(variant, dict) and variant.get("ipa") == transformed),
            None,
        )
        if existing_quality_variant is not None:
            merge_variant_provenance(existing_quality_variant, quality_variant)
        elif transformed not in seen_variants:
            variants.append(quality_variant)
            seen_variants.add(transformed)
    quality_bases = list(dict.fromkeys(quality_bases))
    if source_text.strip() in SIGMORPHON_OPTIONAL_LENGTH_WORDS:
        for candidate_index, candidate in enumerate(quality_bases, start=1):
            chars = list(candidate)
            first_syllable_end = next(
                (index for index, char in enumerate(chars) if char == "." or char.isspace()),
                len(chars),
            )
            index = next(
                (index for index, char in enumerate(chars[:first_syllable_end]) if char == "ʌ"),
                None,
            )
            if index is None:
                continue
            after = index + 1
            while after < first_syllable_end and unicodedata.combining(chars[after]):
                after += 1
            already_long = after < len(chars) and chars[after] == "ː"
            already_long = after < len(chars) and chars[after] == "ː"
            replacement = ["ɘ"] if already_long else ["ɘ", "ː"]
            ipa = "".join(chars[:index] + replacement + chars[after:])
            matching_base_variants = [
                (index, variant)
                for index, variant in enumerate(variants, start=1)
                if isinstance(variant, dict) and variant.get("ipa") == candidate
            ]
            base_refs = []
            base_statuses = []
            base_conditioning = []
            base_ids = []
            base_syllable_indices = []
            base_vowels = []
            base_notes = []
            base_environments = []
            base_uncertainties = []
            for matching_index, base_variant in matching_base_variants:
                base_refs.extend(
                    ref for ref in base_variant.get("evidence_refs", [])
                    if isinstance(ref, str) and ref
                )
                existing_statuses = base_variant.get("component_evidence_statuses", [])
                if isinstance(existing_statuses, list):
                    base_statuses.extend(existing_statuses)
                if base_variant.get("evidence_status"):
                    base_statuses.extend(
                        status.strip() for status in str(base_variant["evidence_status"]).split(";")
                        if status.strip()
                    )
                existing_conditioning = base_variant.get("component_source_conditioning", [])
                if isinstance(existing_conditioning, list):
                    base_conditioning.extend(
                        item for item in existing_conditioning if isinstance(item, dict)
                    )
                direct_conditioning = base_variant.get("source_conditioning")
                if isinstance(direct_conditioning, dict):
                    base_conditioning.append(direct_conditioning)
                existing_ids = base_variant.get("composed_from_variant_ids", [])
                if isinstance(existing_ids, list):
                    base_ids.extend(existing_ids)
                component_ids = base_variant.get("component_variant_ids", [])
                if isinstance(component_ids, list):
                    base_ids.extend(component_ids)
                if base_variant.get("id"):
                    base_ids.append(base_variant["id"])
                else:
                    base_ids.append(f"narrow-variant-{matching_index}")
                for field, target in (
                    ("syllable_indices", base_syllable_indices),
                    ("vowels", base_vowels),
                    ("note", base_notes),
                    ("environment", base_environments),
                    ("uncertainty", base_uncertainties),
                ):
                    value = base_variant.get(field)
                    if isinstance(value, list) and field in {"syllable_indices", "vowels"}:
                        target.extend(value)
                    elif isinstance(value, str) and value:
                        target.append(value)
            base_refs = list(dict.fromkeys(base_refs))
            base_statuses = list(dict.fromkeys(base_statuses))
            base_conditioning = list({json.dumps(item, sort_keys=True): item for item in base_conditioning}.values())
            base_ids = list(dict.fromkeys(base_ids))
            base_syllable_indices = sorted(set(base_syllable_indices))
            base_vowels = list(dict.fromkeys(base_vowels))
            base_notes = list(dict.fromkeys(base_notes))
            base_environments = list(dict.fromkeys(base_environments))
            base_uncertainties = list(dict.fromkeys(base_uncertainties))
            exact_conditioning = {
                "exact_lexeme": source_text.strip(),
                "first_syllable": True,
                "notation": "optional-ɘ(ː)",
                "reference_corpus": "SIGMORPHON-2021/WikiPron-pinned-2021",
                "selection": "unselected",
            }
            optional_length_refs = [
                "SRC-SIGMORPHON-2021-KO",
                "SRC-WIKIPRON-KOR-NARROW-2021",
                "SRC-WIKTIONARY-KOREAN-PRONUNCIATION-APPENDIX",
                "EV-WIKIPRON-OPTIONAL-LENGTH-39",
            ]
            optional_environment = (
                "Exact 39-word SIGMORPHON/WikiPron subset; the corresponding "
                "Wiktionary headword marks first-syllable [ɘ(ː)] length as optional "
                "and the WikiPron scrape retains the parenthesized content."
            )
            optional_uncertainty = (
                "Reference-serialization candidate only, not obligatory contemporary "
                "Seoul vowel length. SIGMORPHON and IPA-Dict share Wiktionary lineage; "
                "no speaker-matched audio or independent Narrow IPA adjudication is available."
            )
            optional_length_candidate = {
                "layer": "narrow",
                "syllable_indices": sorted(set(base_syllable_indices + [0])),
                "ipa": ipa,
                "evidence_status": "reference-transcription-convention-candidate-only",
                "evidence_refs": list(dict.fromkeys(base_refs + optional_length_refs)),
                "environment": "; ".join(base_environments + [optional_environment]),
                "uncertainty": " ".join(base_uncertainties + [optional_uncertainty]),
                "note": "; ".join(base_notes + [optional_environment]),
                "vowels": list(dict.fromkeys(base_vowels + ["optional first-syllable [ɘ(ː)] notation"])),
                "source_span": {"start": 0, "end": len(source_text.strip())},
                "source_conditioning": exact_conditioning,
                "component_source_conditioning": base_conditioning + [exact_conditioning],
                "component_evidence_statuses": list(dict.fromkeys(
                    base_statuses + ["reference-transcription-convention-candidate-only"]
                )),
                "composed_from_variant_ids": list(dict.fromkeys(base_ids)),
                "selected": False,
            }
            existing = next((
                variant for variant in variants
                if isinstance(variant, dict) and variant.get("ipa") == ipa
            ), None)
            if existing is None:
                variants.append(optional_length_candidate)
            else:
                previous_status = existing.get("evidence_status")
                existing["evidence_refs"] = list(dict.fromkeys(
                    list(existing.get("evidence_refs", [])) + optional_length_candidate["evidence_refs"]
                ))
                existing["component_evidence_statuses"] = list(dict.fromkeys(
                    list(existing.get("component_evidence_statuses", []))
                    + ([previous_status] if isinstance(previous_status, str) and previous_status else [])
                    + optional_length_candidate["component_evidence_statuses"]
                    + ["reference-transcription-convention-candidate-only"]
                ))
                existing["evidence_status"] = "reference-transcription-convention-candidate-only"
                existing["component_source_conditioning"] = list({
                    json.dumps(item, sort_keys=True, ensure_ascii=False): item
                    for item in (
                        list(existing.get("component_source_conditioning", []))
                        + ([existing["source_conditioning"]] if isinstance(existing.get("source_conditioning"), dict) else [])
                        + optional_length_candidate["component_source_conditioning"]
                    ) if isinstance(item, dict)
                }.values())
                existing["source_conditioning"] = exact_conditioning
                existing["composed_from_variant_ids"] = list(dict.fromkeys(
                    list(existing.get("composed_from_variant_ids", []))
                    + ([existing["id"]] if existing.get("id") else [])
                    + optional_length_candidate["composed_from_variant_ids"]
                ))
                for field in ("environment", "uncertainty", "note"):
                    values = [existing.get(field), optional_length_candidate.get(field)]
                    existing[field] = "; ".join(dict.fromkeys(
                        value for value in values if isinstance(value, str) and value
                    ))
                existing["selected"] = False
            seen_variants.add(ipa)
            quality_bases.append(ipa)
    quality_bases = list(bases)
    # Preserve the same all-occurrences [ɘː] convention as Browser Narrow,
    # and do so before any source-nucleus reference alternatives so both can compose.
    long_quality_environment = (
        "Optional [ɘː] notation candidate for lexically long /ʌː/, observed in Korean reference IPA. "
        "It is included only when the source IPA already carries dictionary-attested length."
    )
    long_quality_uncertainty = (
        "Reference-transcription candidate only; IPA-Dict and SIGMORPHON share Wiktionary lineage. "
        "No speaker-matched audio or independent Narrow IPA adjudication is available; do not select [ɘː] as a universal realization."
    )
    for candidate_index, candidate in enumerate(bases, start=1):
        chars = list(candidate)
        sites = []
        for index, char in enumerate(chars):
            if char != "ʌ":
                continue
            after = index + 1
            while after < len(chars) and unicodedata.combining(chars[after]):
                after += 1
            if after < len(chars) and chars[after] == "ː":
                sites.append((index, after))
        if not sites:
            continue
        rendered = list(chars)
        for index, after in reversed(sites):
            rendered[index:after + 1] = ["ɘ", "ː"]
        ipa = "".join(rendered)
        base_meta = collect_base_provenance(candidate)
        long_candidate = {
            "id": f"narrow-reference-long-schwa-quality-{candidate_index}",
            "layer": "narrow",
            "syllable_indices": sorted(set(base_meta["syllable_indices"] + list(range(len(items))))),
            "ipa": ipa,
            "evidence_status": "reference-transcription-convention-candidate-only",
            "evidence_refs": list(dict.fromkeys(base_meta["refs"] + list(REFERENCE_QUALITY_EVIDENCE_REFS))),
            "component_evidence_statuses": list(dict.fromkeys(
                base_meta["statuses"] + ["reference-transcription-convention-candidate-only"]
            )),
            "component_source_conditioning": base_meta["conditioning"],
            "composed_from_variant_ids": base_meta["ids"],
            "environment": "; ".join(base_meta["environments"] + [long_quality_environment]),
            "uncertainty": " ".join(base_meta["uncertainties"] + [long_quality_uncertainty]),
            "note": "; ".join(base_meta["notes"] + [long_quality_environment]),
            "vowels": list(dict.fromkeys(base_meta["vowels"] + ["optional [ɘː] transcription convention"])),
            "source_span": {"start": 0, "end": len(source_text.strip())},
            "selected": False,
        }
        if ipa in seen_variants:
            existing = next((variant for variant in variants if variant.get("ipa") == ipa), None)
            if existing:
                merge_variant_provenance(existing, long_candidate)
            continue
        seen_variants.add(ipa)
        variants.append(long_candidate)
        quality_bases.append(ipa)

    optional_profile = SIGMORPHON_OPTIONAL_FIRST_SYLLABLE_LENGTH_WORDS.get(source_text.strip())
    if optional_profile:
        source_reference_vowel = optional_profile["vowel"]
        engine_vowel = optional_profile.get("narrow_vowel", source_reference_vowel)
        vowel_bases = frozenset("aeiouʌɘɛøæɯɨɐɑɒɜɤɞɵʉyɪʊɚɝ")
        candidate_sources = [str(ipa_result.get("ipa") or "")]
        candidate_sources.extend(
            variant.get("ipa", "") for variant in variants
            if variant.get("layer") in (None, "narrow") and variant.get("ipa")
        )
        matched_bases, seen_candidate_sources = [], set()
        for candidate_ipa in candidate_sources:
            if not candidate_ipa or candidate_ipa in seen_candidate_sources:
                continue
            seen_candidate_sources.add(candidate_ipa)
            chars = list(candidate_ipa)
            first_syllable_end = next(
                (index for index, char in enumerate(chars) if char == "." or char.isspace()),
                len(chars),
            )
            vowel_index = next(
                (index for index, char in enumerate(chars[:first_syllable_end]) if char in vowel_bases),
                None,
            )
            if vowel_index is None:
                continue
            after = vowel_index + 1
            while after < first_syllable_end and unicodedata.combining(chars[after]):
                after += 1
            if "".join(chars[vowel_index:after]) != engine_vowel:
                continue
            if after < len(chars) and chars[after] == "ː":
                continue
            matched_bases.append(candidate_ipa)
            if len(matched_bases) >= REFERENCE_QUALITY_BASE_CANDIDATE_LIMIT:
                break
        for candidate_index, candidate_ipa in enumerate(matched_bases, start=1):
            chars = list(candidate_ipa)
            first_syllable_end = next(
                (index for index, char in enumerate(chars) if char == "." or char.isspace()),
                len(chars),
            )
            vowel_index = next(
                (index for index, char in enumerate(chars[:first_syllable_end]) if char in vowel_bases),
                None,
            )
            if vowel_index is None:
                continue
            after = vowel_index + 1
            while after < first_syllable_end and unicodedata.combining(chars[after]):
                after += 1
            if "".join(chars[vowel_index:after]) != engine_vowel:
                continue
            if after < len(chars) and chars[after] == "ː":
                continue
            ipa = "".join(chars[:after] + ["ː"] + chars[after:])
            exact_conditioning = {
                "exact_lexeme": source_text.strip(),
                "first_syllable": True,
                "vowel": engine_vowel,
                "source_reference_vowel": source_reference_vowel,
                "notation": f"optional-{source_reference_vowel}(ː)",
                "wiktionary_revision": optional_profile["wiktionary_revision"],
                "reference_corpus": "SIGMORPHON-2021/WikiPron-pinned-2021",
                "selection": "unselected",
            }
            base_meta = collect_base_provenance(candidate_ipa)
            optional_environment = (
                f"Exact 13-word SIGMORPHON/WikiPron subset; Wiktionary headword "
                f"{source_text.strip()} (oldid={optional_profile['wiktionary_revision']}) "
                f"marks source first-syllable [{source_reference_vowel}(ː)] length as optional; "
                f"the Narrow adapter uses its nucleus-conditioned {engine_vowel} quality. "
                "The pinned WikiPron narrow form retains the long realization."
            )
            optional_uncertainty = (
                "Reference-serialization candidate only, not obligatory contemporary Seoul "
                "vowel length. The Wiktionary, WikiPron and SIGMORPHON records share a "
                "reference lineage; no speaker-matched audio or independent Narrow IPA "
                "adjudication is available. Keep unselected and do not generalize to unlisted words."
            )
            optional_refs = [
                "SRC-SIGMORPHON-2021-KO",
                "SRC-WIKIPRON-KOR-NARROW-2021",
                "SRC-WIKTIONARY-KOREAN-PRONUNCIATION-APPENDIX",
                "SRC-WIKTIONARY-OPTIONAL-LENGTH-HEADWORDS-13",
                "EV-WIKTIONARY-OPTIONAL-FIRST-SYLLABLE-LENGTH-13",
            ]
            optional_candidate = {
                "id": f"narrow-wiktionary-optional-first-syllable-length-{candidate_index}",
                "layer": "narrow",
                "syllable_indices": sorted(set(base_meta["syllable_indices"] + [0])),
                "ipa": ipa,
                "evidence_status": "reference-transcription-convention-candidate-only",
                "evidence_refs": list(dict.fromkeys(
                    base_meta["refs"] + list(REFERENCE_QUALITY_EVIDENCE_REFS) + optional_refs
                )),
                "environment": "; ".join(base_meta["environments"] + [optional_environment]),
                "uncertainty": " ".join(base_meta["uncertainties"] + [optional_uncertainty]),
                "note": "; ".join(base_meta["notes"] + [optional_environment]),
                "vowels": list(dict.fromkeys(
                    base_meta["vowels"] + [f"optional first-syllable [{source_reference_vowel}(ː)] notation; Narrow adapter vowel {engine_vowel}"]
                )),
                "source_span": {"start": 0, "end": len(source_text.strip())},
                "source_conditioning": exact_conditioning,
                "component_source_conditioning": list({
                    json.dumps(item, sort_keys=True, ensure_ascii=False): item
                    for item in base_meta["conditioning"] + [exact_conditioning]
                }.values()),
                "component_evidence_statuses": list(dict.fromkeys(
                    base_meta["statuses"] + ["reference-transcription-convention-candidate-only"]
                )),
                "composed_from_variant_ids": base_meta["ids"],
                "selected": False,
            }
            if ipa in seen_variants:
                existing = next((variant for variant in variants if variant.get("ipa") == ipa), None)
                if existing:
                    merge_variant_provenance(existing, optional_candidate)
                continue
            seen_variants.add(ipa)
            variants.append(optional_candidate)
    # UGTPHON has repeated [i] notation in four exact post-coda ㅢ types.
    # 삶의 is handled separately by NIKL's exact [살믜]/[살메] set; only the
    # remaining three become distinct benchmark-reference candidates.
    # 협의 is excluded by NIKL §5; no productive rule is inferred.
    preceding_coda = POST_CODA_UI_REFERENCE_FORMS.get(source_text.strip())
    base_ipa = str(ipa_result.get("ipa") or "")
    if preceding_coda and "ɰi" in base_ipa:
        candidate_ipa = base_ipa.replace("ɰi", "i", 1)
        ui_candidate = {
            "layer": "narrow",
            "syllable_indices": list(range(len(items))),
            "ipa": candidate_ipa,
            "evidence_status": "benchmark-correlated-IPA-notation-candidate-only",
            "evidence_refs": [
                "https://github.com/naver-ai/UGTPHON",
                "https://aclanthology.org/2026.findings-emnlp.1020/",
                "EV-UGTPHON-POST-CODA-UI-I",
            ],
            "environment": "Benchmark-observed post-coda ㅢ [ɰi]→[i] reference notation; exact UGTPHON eojeol cohort only. Preceding coda: " + preceding_coda + ". Not selected as a normative NIKL realization.",
            "uncertainty": "This candidate reproduces a repeated UGTPHON reference transcription convention only. It does not override NIKL §5, establish speaker realization, or generalize to 협의 or unobserved words.",
            "source_conditioning": {
                "word_position": "non_word_initial",
                "nucleus": "ㅢ",
                "preceding_syllable_same_word": True,
                "preceding_coda": preceding_coda,
                "reference_corpus": "UGTPHON",
                "standard_rule_selection": "not_selected",
            },
            "selected": False,
        }
        existing = next((
            variant for variant in variants
            if isinstance(variant, dict) and variant.get("ipa") == candidate_ipa
        ), None)
        if existing is None:
            variants.append(ui_candidate)
        else:
            merge_variant_provenance(existing, ui_candidate)
            existing["source_conditioning"] = ui_candidate["source_conditioning"]
            existing["evidence_status"] = ui_candidate["evidence_status"]
            existing["selected"] = False
        seen_variants.add(candidate_ipa)
    # Keep corpus notation differences as a separate, nucleus-scoped
    # candidate-oracle layer. Generate after lexical length and composed
    # alternatives so each complete candidate receives the same treatment.
    source_syllables = quality_source_items
    reference_alternates = {
        "ㅐ": ("ɛ̝", "ɛ"),
        "ㅒ": ("ɛ̝", "ɛ"),
        "ㅙ": ("ɛ̝", "ɛ"),
        "ㅚ": ("ø̞", "e̞"),
    }
    candidate_bases = [str(ipa_result.get("ipa") or "")]
    candidate_bases.extend(
        str(variant.get("ipa") or "")
        for variant in variants
        if isinstance(variant, dict) and variant.get("layer") in (None, "narrow")
    )
    reference_variant_count = 0
    for base_index, base_ipa in enumerate(dict.fromkeys(value for value in candidate_bases if value), start=1):
        if reference_variant_count >= 64:
            break
        if not any(mark in base_ipa for mark in ("ɛ̝", "ɛ", "ø̞", "e̞")):
            continue
        parts = re.split(r"([.\s])", base_ipa)
        sites = []
        syllable_index = 0
        for part_index, part in enumerate(parts):
            if not part or part == "." or part.isspace():
                continue
            if syllable_index < len(source_syllables):
                source_nucleus = source_syllables[syllable_index].nucleus
                pair = reference_alternates.get(source_nucleus)
                has_primary = bool(pair and pair[0] in part)
                has_alternate = bool(
                    pair and not has_primary and pair[1] in part
                    and not (source_nucleus == "ㅚ" and pair[1] == "e̞" and "we̞" in part)
                )
                if pair and (has_primary or has_alternate):
                    sites.append({
                        "part_index": part_index,
                        "syllable_index": syllable_index,
                        "nucleus": source_nucleus,
                        "primary": pair[0],
                        "alternate": pair[1],
                        "already_alternate": has_alternate,
                    })
            syllable_index += 1
        if not sites:
            continue
        if len(sites) <= 6:
            masks = range(1, 1 << len(sites))
        else:
            masks = list(1 << index for index in range(len(sites))) + [(1 << len(sites)) - 1]
        for mask_index, mask in enumerate(masks, start=1):
            changed_parts = list(parts)
            selected_sites = [site for bit, site in enumerate(sites) if mask & (1 << bit)]
            for site in selected_sites:
                if not site["already_alternate"]:
                    changed_parts[site["part_index"]] = changed_parts[site["part_index"]].replace(
                        site["primary"], site["alternate"], 1
                    )
            candidate_ipa = "".join(changed_parts)
            base_meta = collect_base_provenance(base_ipa)
            changed_indices = sorted({site["syllable_index"] for site in selected_sites})
            conditioning = {
                "source_nuclei": [
                    {
                        "syllable_index": site["syllable_index"],
                        "hangul_nucleus": site["nucleus"],
                        "selected_primary": site["primary"],
                        "reference_alternative": site["alternate"],
                    }
                    for site in selected_sites
                ],
                "reference_corpora": ["UGTPHON-EMNLP-2026", "SIGMORPHON-2021/WikiPron"],
                "selection": "unselected-candidate-oracle-only",
            }
            alt_description = "; ".join(
                f"{site['nucleus']} [{site['alternate']}] alternative to v35 primary [{site['primary']}]"
                for site in selected_sites
            )
            reference_variant = {
                "id": f"narrow-reference-convention-v35-{base_index}-{mask_index}",
                "layer": "narrow",
                "syllable_indices": sorted(set(base_meta["syllable_indices"] + changed_indices)),
                "ipa": candidate_ipa,
                "evidence_status": "reference-transcription-convention-candidate-only",
                "evidence_refs": list(dict.fromkeys(base_meta["refs"] + list(REFERENCE_QUALITY_EVIDENCE_REFS))),
                "environment": "; ".join(base_meta["environments"] + [
                    "Source-Hangul-nucleus-conditioned corpus notation alternative: " + alt_description
                ]),
                "uncertainty": " ".join(base_meta["uncertainties"] + [
                    "UGTPHON and SIGMORPHON encode different vowel-quality conventions for these nuclei. This is not speaker-matched acoustic gold and does not override the selected v35 primary."
                ]),
                "note": "; ".join(base_meta["notes"] + [
                    "Unselected v35 reference-convention alternative: " + alt_description
                ]),
                "vowels": list(dict.fromkeys(base_meta["vowels"] + [
                    f"{site['nucleus']} [{site['alternate']}] reference-convention alternative"
                    for site in selected_sites
                ])),
                "source_span": {"start": 0, "end": len(source_text.strip())},
                "source_conditioning": conditioning,
                "component_source_conditioning": list({
                    json.dumps(item, sort_keys=True, ensure_ascii=False): item
                    for item in base_meta["conditioning"] + [conditioning]
                }.values()),
                "component_evidence_statuses": list(dict.fromkeys(
                    base_meta["statuses"] + ["reference-transcription-convention-candidate-only"]
                )),
                "composed_from_variant_ids": base_meta["ids"],
                "selected": False,
            }
            existing_reference_variant = next(
                (variant for variant in variants
                 if isinstance(variant, dict) and variant.get("ipa") == candidate_ipa),
                None,
            )
            if existing_reference_variant is not None:
                merge_variant_provenance(existing_reference_variant, reference_variant)
            else:
                variants.append(reference_variant)
            reference_variant_count += 1
            if reference_variant_count >= 64:
                break
        if reference_variant_count >= 64:
            break
    # Preserve source-nucleus provenance when a reference IPA form already exists
    # as a lexical or independently generated candidate.
    reference_alternates = {"ㅐ": ("ɛ̝", "ɛ"), "ㅒ": ("ɛ̝", "ɛ"), "ㅙ": ("ɛ̝", "ɛ"), "ㅚ": ("ø̞", "e̞")}
    for variant in variants:
        if not isinstance(variant, dict):
            continue
        statuses = [
            *(variant.get("component_evidence_statuses") or []),
            *str(variant.get("evidence_status") or "").split(";"),
        ]
        if not any(str(status).strip().startswith("reference-transcription-convention") for status in statuses):
            continue
        indices = set(variant.get("syllable_indices") or [])
        conditioning = [
            *(variant.get("component_source_conditioning") or []),
            *([variant["source_conditioning"]] if isinstance(variant.get("source_conditioning"), dict) else []),
        ]
        for item in conditioning:
            for site in item.get("source_nuclei", []) if isinstance(item, dict) else []:
                if isinstance(site, dict) and isinstance(site.get("syllable_index"), int):
                    indices.add(site["syllable_index"])
        chunks = str(variant.get("ipa") or "").split(".")
        for index, source_syllable in enumerate(quality_source_items):
            if index >= len(chunks):
                break
            pair = reference_alternates.get(source_syllable.nucleus)
            if not pair:
                continue
            alternate = pair[1]
            if alternate in chunks[index] and not (
                source_syllable.nucleus == "ㅚ" and alternate == "e̞" and "we̞" in chunks[index]
            ):
                indices.add(index)
        if indices:
            variant["syllable_indices"] = sorted(indices)
    ipa_result["variants"] = variants
    return ipa_result


def _unlicensed_ambiguous_pronunciation_contexts(traces, final_items, *, lexicon=None):
    lexicon = LEXICAL_PRONUNCIATIONS if lexicon is None else lexicon
    """Find withheld morphophonological contexts before they become definitive IPA.

    Exact source-backed lexical entries resolve their own full-word pronunciation.
    For unlicensed contexts, keep diagnostic IPA inspectable but prevent target
    rendering from treating that guessed path as a validated pronunciation.
    """
    complex_codas = {"ㄳ", "ㄵ", "ㄺ", "ㄻ", "ㄼ", "ㄽ", "ㄾ", "ㄿ", "ㅄ"}
    representative = {"ㄳ": "ㄱ", "ㄵ": "ㄴ", "ㄶ": "ㄴ", "ㄺ": "ㄱ", "ㄻ": "ㅁ",
                      "ㄼ": "ㄹ", "ㄽ": "ㄹ", "ㄾ": "ㄹ", "ㄿ": "ㅂ", "ㅀ": "ㄹ",
                      "ㅄ": "ㅂ", "ㅅ": "ㄷ", "ㅆ": "ㄷ", "ㅈ": "ㄷ", "ㅊ": "ㄷ",
                      "ㅌ": "ㄷ", "ㅎ": "ㄷ", "ㄲ": "ㄱ", "ㅋ": "ㄱ", "ㅍ": "ㅂ"}
    findings = []
    seen = set()
    for trace in traces:
        if trace.get("status") not in {"conditional-disabled", "partially-conditional"}:
            continue
        rule_id = trace.get("rule_id")
        if rule_id not in {"R002", "R003", "R004", "R007", "R008", "R013"}:
            continue
        before = trace.get("before") or []
        for i in range(len(before) - 1):
            a, b = before[i], before[i + 1]
            if a.get("boundary_after") == "word":
                continue
            coda, onset, nucleus = a.get("coda", ""), b.get("onset", ""), b.get("nucleus", "")
            candidate = False
            reason = ""
            if rule_id == "R002" and onset == "ㅇ":
                candidate = coda in complex_codas or (
                    coda in representative and representative[coda] != coda
                    and nucleus in {"ㅏ", "ㅓ", "ㅗ", "ㅜ", "ㅟ"}
                )
                reason = "liaison/neutralization requires exact morpheme evidence"
            elif rule_id == "R003" and coda in {"ㅎ", "ㄶ", "ㅀ"} and onset == "ㅇ":
                candidate = True
                reason = "ㅎ-coda deletion requires an ending/suffix license"
            elif rule_id == "R004" and coda in complex_codas and onset == "ㅎ":
                candidate = True
                reason = "complex-coda + ㅎ aspiration requires exact morphophonemic evidence"
            elif rule_id == "R007" and coda in {"ㄷ", "ㅌ", "ㄾ"} and onset == "ㅇ" and nucleus == "ㅣ":
                candidate = True
                reason = "palatalization requires exact formal-morpheme evidence"
            elif rule_id == "R008" and coda == "ㄺ" and onset == "ㄱ":
                candidate = True
                reason = "ㄺ-before-ㄱ fortition depends on lexical/morphological class"
            elif rule_id == "R013" and coda == "ㄹ" and onset == "ㄱ" and b.get("text") == "게":
                # Only the complete attached ending -ㄹ게 (or attested -ㄹ게요)
                # is ambiguous here. An internal substring such as 올게이 is
                # not an R013 candidate and must not be blocked by this guard.
                following = before[i + 2] if i + 2 < len(before) else None
                ending_is_complete = (
                    following is None
                    or b.get("boundary_after") == "word"
                    or (
                        following.get("text") == "요"
                        and (
                            i + 2 == len(before) - 1
                            or following.get("boundary_after") == "word"
                        )
                    )
                )
                candidate = ending_is_complete
                reason = "the -ㄹ게 ending requires fortition evidence or a licensed morphology mode"
            if not candidate:
                continue
            # A later rule may have resolved this exact pair. Do not mark it
            # unresolved when the final onset differs from the withheld trace.
            if i + 1 < len(final_items) and final_items[i + 1].onset != onset:
                continue

            start = i
            while start > 0 and before[start - 1].get("boundary_after") != "word":
                start -= 1
            end = i + 1
            while end < len(before) and before[end - 1].get("boundary_after") != "word":
                end += 1
            word = "".join(item.get("text", "") for item in before[start:end])
            entry = lexicon.get(word)
            if entry:
                values = entry.get("ipa_syllables", "").split("|")
                if len(values) == end - start and all(values):
                    continue
            key = (rule_id, word, f"{a.get('text', '')}>{b.get('text', '')}")
            if key in seen:
                continue
            seen.add(key)
            findings.append({
                "rule_id": rule_id,
                "input_span": word,
                "pair": key[2],
                "syllable_indices": [start + i, start + i + 1],
                "reason": reason,
                "source": trace.get("source"),
                "status": "unresolved-no-exact-license",
            })
    return findings


def _soft_orthographic_fallback_contexts(text, contexts, *, morphology_mode, ipa_level, underlying_items=None, render_items=None):
    """Build typed low-confidence IPA candidates for every mappable unresolved span.

    Soft never invents an unlicensed surface rule. It falls back to the untouched
    Hangul syllables rendered through the requested IPA profile (broad/Native or
    Narrow v36). The fallback is an available candidate, not source-resolved gold.
    """
    if morphology_mode != "soft" or ipa_level not in {"broad", "narrow"} or underlying_items is None:
        return [], list(contexts)

    source_spans = []
    cursor = 0
    for item in underlying_items:
        start = text.find(item.text, cursor)
        if start < 0:
            source_spans.append(None)
            continue
        end = start + len(item.text)
        source_spans.append({"start": start, "end": end})
        cursor = end

    fallback_render_items = render_items if render_items is not None else underlying_items
    if len(fallback_render_items) != len(underlying_items):
        return [], list(contexts)
    fallback_render = realize_syllables(
        fallback_render_items, level=ipa_level, source_items=underlying_items
    )
    all_fallback_syllables = fallback_render.get("syllables", [])
    if len(all_fallback_syllables) != len(underlying_items):
        return [], list(contexts)

    fallbacks = []
    remaining = []
    fallback_keys = set()
    search_cursor = 0
    for context in contexts:
        word = str(context.get("input_span") or "")
        indices = context.get("syllable_indices")
        if not isinstance(indices, list) or not indices:
            word_start = text.find(word, search_cursor) if word else -1
            if word_start < 0 and word:
                word_start = text.find(word)
            if word_start >= 0:
                word_end = word_start + len(word)
                indices = [
                    index for index, span in enumerate(source_spans)
                    if span and span["start"] >= word_start and span["end"] <= word_end
                ]
            else:
                indices = []

        indices = sorted({
            index for index in indices
            if isinstance(index, int) and not isinstance(index, bool)
            and 0 <= index < len(underlying_items)
        })
        if not indices:
            remaining.append(context)
            continue

        # The fallback is local to the unresolved syllable span. Resolved
        # neighbours retain their Strict/Soft rule output.
        first, last = indices[0], indices[-1]
        if indices != list(range(first, last + 1)):
            remaining.append(context)
            continue
        key = (str(context.get("rule_id") or "unresolved"), tuple(indices))
        if key in fallback_keys:
            continue
        fallback_keys.add(key)

        fallback_items = fallback_render_items[first:last + 1]
        fallback_syllables = [all_fallback_syllables[index] for index in indices]
        if len(fallback_syllables) != len(indices) or not all(
            isinstance(value, str) and value for value in fallback_syllables
        ):
            remaining.append(context)
            continue

        spans = [source_spans[index] for index in indices if source_spans[index]]
        if len(spans) != len(indices):
            remaining.append(context)
            continue
        fallback_source_span = {
            "start": min(span["start"] for span in spans),
            "end": max(span["end"] for span in spans),
        }
        # Preserve the historical source_span contract (the left member of a
        # morphophonological pair); fallback_source_span records the complete
        # syllable span actually replaced by Soft.
        source_span = spans[0] if context.get("pair") else fallback_source_span
        fallback_ipa = render_syllable_sequence(fallback_items, fallback_syllables)
        fallbacks.append({
            "rule_id": context.get("rule_id", "UNRESOLVED"),
            "input_span": word,
            "pair": context.get("pair"),
            "reason": context.get("reason") or "Strict did not establish a source-resolved pronunciation",
            "source": context.get("source"),
            "source_span": source_span,
            "fallback_source_span": fallback_source_span,
            "syllable_indices": indices,
            "strategy": f"underlying-grapheme-derived-{ipa_level}-ipa",
            "fallback_strategy": f"underlying-grapheme-derived-{ipa_level}-ipa",
            "phonetic_result_type": "typed-low-confidence-orthographic-ipa-fallback",
            "fallback_ipa": fallback_ipa,
            "fallback_syllables": fallback_syllables,
            "fallback_profile_id": fallback_render.get("ipa_profile"),
            "fallback_profile_version": fallback_render.get("ipa_profile_version"),
            "confidence": "low",
            "source_resolved": False,
            "status": "soft-orthographic-fallback",
        })
        search_cursor = source_span["end"]

    return fallbacks, remaining


def _apply_soft_fallbacks_to_layer(layer_result, fallbacks, items):
    """Replace only unresolved syllable positions with their typed fallback IPA."""
    if not fallbacks or not isinstance(layer_result, dict):
        return
    syllables = list(layer_result.get("syllables") or [])
    for fallback in fallbacks:
        for index, value in zip(
            fallback.get("syllable_indices", []),
            fallback.get("fallback_syllables", []),
        ):
            if 0 <= index < len(syllables):
                syllables[index] = value
    if len(syllables) == len(items):
        layer_result["syllables"] = syllables
        layer_result["ipa"] = render_syllable_sequence(items, syllables)
        layer_result["fallback_contexts"] = fallbacks
        layer_result["confidence"] = "low"
        layer_result["phonetic_result_type"] = "mixed-surface-ipa-and-orthographic-fallback"


def phoneticize_korean(text,*,rule_ids=None,boundary_mode="same_word",ipa_level="broad",n_insertion_licensed=False,rule_licenses=None,morphology_mode="strict",include_research_lexical=True):
    _validate_korean_input(text)
    underlying_items=parse_syllables(text)
    # Keep an untouched source-syllable sequence for evidence-scoped variants after surface phonology.
    items=parse_syllables(text)
    items,traces=apply_ordered_rules(items,rule_ids,boundary_mode=boundary_mode,n_insertion_licensed=n_insertion_licensed,rule_licenses=rule_licenses,morphology_mode=morphology_mode)
    active_lexicon = LEXICAL_PRONUNCIATIONS if include_research_lexical else {
        word: entry for word, entry in LEXICAL_PRONUNCIATIONS.items()
        if entry.get("input_kind", "") not in RESEARCH_LEXICAL_INPUT_KINDS
    }
    lexical_traces=_apply_lexical_pronunciations(items,include_research_lexical=include_research_lexical)
    surface_hangul=_render_surface_hangul(items)
    ipa=_apply_lexical_ipa(items,realize_syllables(items,level=ipa_level,source_items=underlying_items),lexicon=active_lexicon)
    all_traces=[x.to_dict() for x in traces]+lexical_traces
    unresolved_contexts=_unlicensed_ambiguous_pronunciation_contexts(all_traces, items, lexicon=active_lexicon)
    # A lexicon entry may have directly attested Korean surface Hangul while
    # its IPA rendering remains unreviewed. Do not let a lexical override
    # silently promote project-generated IPA to an accepted pronunciation.
    i=0
    while i<len(items):
        j=i+1
        while j<len(items) and items[j-1].boundary_after!="word":
            j+=1
        word="".join(s.text for s in items[i:j])
        entry=active_lexicon.get(word)
        if entry and entry.get("ipa_adjudication_status")=="diagnostic_only_unresolved_pronunciation":
            unresolved_contexts.append({
                "rule_id":"IPA_ADJUDICATION",
                "input_span":word,
                "syllable_indices":list(range(i, j)),
                "reason":"source-backed Korean surface spelling exists, but project IPA lacks independent adjudication",
                "source":entry.get("source_url",""),
                "status":"unresolved-ipa-adjudication",
            })
        i=j
    if morphology_mode == "soft" and ipa_level == "narrow":
        sonorant_codas = {"ㄴ", "ㄹ", "ㅁ", "ㅇ", "ㄵ", "ㄶ", "ㄻ", "ㄼ", "ㄽ", "ㄾ", "ㅀ"}
        for index in range(1, len(items)):
            previous, current = items[index - 1], items[index]
            if (previous.boundary_after != "word" and previous.coda in sonorant_codas
                    and current.onset == "ㅎ"):
                if any(index in context.get("syllable_indices", []) for context in unresolved_contexts):
                    continue
                start = index - 1
                while start > 0 and items[start - 1].boundary_after != "word":
                    start -= 1
                end = index
                while end + 1 < len(items) and items[end].boundary_after != "word":
                    end += 1
                unresolved_contexts.append({
                    "rule_id": "NARROW_H_VARIATION",
                    "input_span": "".join(item.text for item in items[start:end + 1]),
                    "syllable_indices": [index],
                    "reason": "post-sonorant /h/ weakening/deletion is speaker- and dialect-conditioned; retain the profile's conservative grapheme-derived candidate",
                    "status": "unresolved-narrow-variation",
                })

    soft_fallback_contexts, remaining_unresolved_contexts = _soft_orthographic_fallback_contexts(
        text, unresolved_contexts, morphology_mode=morphology_mode,
        ipa_level=ipa_level, underlying_items=underlying_items, render_items=items
    )
    for fallback in soft_fallback_contexts:
        all_traces.append({
            "rule_id": "SOFT_ORTHOGRAPHIC_FALLBACK",
            "name": "soft-orthographic-phonemic-fallback",
            "changed": False,
            "status": "heuristic-low-confidence",
            "confidence": "low",
            "input_span": fallback["input_span"],
            "source_span": fallback["source_span"],
            "fallback_rule_id": fallback["rule_id"],
            "pair": fallback.get("pair"),
            "fallback_ipa": fallback.get("fallback_ipa"),
            "fallback_strategy": fallback.get("fallback_strategy"),
            "reason": fallback["reason"],
        })

    # Build all three inspectable IPA layers from the same structural analysis.
    # The phonemic layer uses untouched underlying syllables; broad/narrow use
    # rule-derived surface items. The existing ipa payload remains unchanged.
    phonemic_layer = realize_syllables(underlying_items, level="phonemic")
    broad_layer = _apply_lexical_ipa(
        items, realize_syllables(items, level="broad", source_items=underlying_items), lexicon=active_lexicon
    )
    narrow_layer = realize_syllables(items, level="narrow", source_items=underlying_items)
    narrow_layer = _apply_lexical_length_to_narrow(items, narrow_layer, lexicon=active_lexicon, source_items=underlying_items)
    narrow_layer = _apply_lexical_alternatives_to_narrow(items, narrow_layer, lexicon=active_lexicon, source_text=text)
    narrow_layer = _apply_reference_quality_variants_to_narrow(items, narrow_layer, source_text=text, source_items=underlying_items)
    if soft_fallback_contexts:
        _apply_soft_fallbacks_to_layer(ipa, soft_fallback_contexts, items)
        if ipa_level == "broad":
            _apply_soft_fallbacks_to_layer(broad_layer, soft_fallback_contexts, items)
        elif ipa_level == "narrow":
            _apply_soft_fallbacks_to_layer(narrow_layer, soft_fallback_contexts, items)
    layer_payloads = {}
    for level, layer_result in (
        ("phonemic", phonemic_layer), ("broad", broad_layer), ("narrow", narrow_layer)
    ):
        profile = PROFILE_REGISTRY[level]
        layer_payloads[level] = {
            "ipa": layer_result.get("ipa"),
            "profile_id": layer_result.get("ipa_profile", profile["profile_id"]),
            "profile_version": layer_result.get("ipa_profile_version", profile["profile_version"]),
            "level": level,
            "status": (
                "diagnostic-only-unresolved-source" if remaining_unresolved_contexts
                else "provisional-soft-orthographic-fallback" if soft_fallback_contexts and level == ipa_level
                else layer_result.get("status", profile["status"])
            ),
            "evidence_status": profile["evidence_status"],
            "target_compatible": (
                bool(profile.get("target_compatible", False))
                and not remaining_unresolved_contexts
                and not (soft_fallback_contexts and level == ipa_level)
            ),
        }

    source_spans = []
    source_cursor = 0
    for item in items:
        start = text.find(item.text, source_cursor)
        if start < 0:
            source_spans.append(None)
            continue
        end = start + len(item.text)
        source_spans.append({"start": start, "end": end})
        source_cursor = end
    boundaries = []
    for index, (item, span) in enumerate(zip(items, source_spans)):
        if not span:
            continue
        if item.boundary_after == "word":
            boundaries.append({
                "offset": span["end"],
                "kind": "word",
            })
        elif index < len(items) - 1:
            boundaries.append({
                "offset": span["end"],
                "kind": "syllable",
            })

    extended_variants = []
    import re as _re
    for variant_layer, layer_result in (("broad", broad_layer), ("narrow", narrow_layer)):
        for index, variant in enumerate(layer_result.get("variants", []), start=1):
            note = str(variant.get("note") or "")
            refs = _re.findall(r"https?://[^\s)]+", note)
            supplied_refs = variant.get("evidence_refs")
            if isinstance(supplied_refs, list):
                refs = [value for value in supplied_refs if isinstance(value, str)]
            indices = variant.get("syllable_indices") or []
            span = None
            valid_indices = [value for value in indices if isinstance(value, int) and 0 <= value < len(source_spans)]
            if valid_indices and all(source_spans[value] for value in valid_indices):
                span = {
                    "start": min(source_spans[value]["start"] for value in valid_indices),
                    "end": max(source_spans[value]["end"] for value in valid_indices),
                }
            layer_name = variant.get("layer") or variant_layer
            extended_variants.append({
                "id": f"{layer_name}-variant-{index}",
                "layer": layer_name,
                "ipa": str(variant.get("ipa") or ""),
                "evidence_status": variant.get("evidence_status") or ("research-hypothesis" if "Research-only" in note or "research-only" in note else "source-or-rule-derived-variant"),
                "evidence_refs": refs,
                "environment": variant.get("environment") or note or None,
                "uncertainty": variant.get("uncertainty") or "Speaker-specific realization is not identified by this result.",
                "source_span": span,
                "selected": variant.get("selected") is True,
                **({"syllable_indices": sorted(set(valid_indices))} if valid_indices else {}),
                **({"source_conditioning": variant["source_conditioning"]} if isinstance(variant.get("source_conditioning"), dict) else {}),
                **({"component_source_conditioning": variant["component_source_conditioning"]}
                   if isinstance(variant.get("component_source_conditioning"), list) else {}),
                **({"component_evidence_statuses": variant["component_evidence_statuses"]}
                   if isinstance(variant.get("component_evidence_statuses"), list) else {}),
                **({"composed_from_variant_ids": variant["composed_from_variant_ids"]}
                   if isinstance(variant.get("composed_from_variant_ids"), list) else {}),
                **({"note": variant["note"]} if isinstance(variant.get("note"), str) else {}),
                **({"vowels": variant["vowels"]} if isinstance(variant.get("vowels"), list) else {}),
            })

    extended_trace = []
    underlying_source_spans = []
    underlying_cursor = 0
    for item in underlying_items:
        position = text.find(item.text, underlying_cursor)
        if position < 0:
            underlying_source_spans.append(None)
        else:
            underlying_source_spans.append({"start": position, "end": position + len(item.text)})
            underlying_cursor = position + len(item.text)
    phonemic_syllables = phonemic_layer.get("syllables", [])
    for index, item in enumerate(underlying_items):
        extended_trace.append({
            "layer": "phonemic",
            "source_span": underlying_source_spans[index],
            "source": item.text,
            "surface": None,
            "ipa": phonemic_syllables[index] if index < len(phonemic_syllables) else None,
            "rule_ids": [],
            "environment": "underlying onset+nucleus+coda inventory; no surface rules",
            "evidence_refs": [],
            "evidence_status": "deterministic-underlying-phonemic-inventory",
            "status": "underlying-phonemic-grapheme-derived",
        })
    for index, (item, span) in enumerate(zip(items, source_spans)):
        fallback = next((
            value for value in soft_fallback_contexts
            if index in value.get("syllable_indices", [])
        ), None)
        broad_value = broad_layer.get("syllables", [None] * len(items))[index] or ""
        broad_rule_ids = ["SOFT_ORTHOGRAPHIC_FALLBACK", fallback["rule_id"]] if fallback else []
        broad_environment = fallback["reason"] if fallback else None
        broad_evidence_refs = []
        broad_evidence_status = "heuristic-low-confidence-orthographic-phonemic-fallback" if fallback else "structural-syllable-alignment"
        if not fallback and broad_value.startswith("ɲ") and item.onset == "ㄴ":
            broad_rule_ids = ["native-coronal-nasal-palatalization"]
            broad_environment = "onset ㄴ before a source-scoped /j/-initial nucleus"
            broad_evidence_refs = ["https://discovery.ucl.ac.uk/id/eprint/1324541/1/1324541.pdf"]
            broad_evidence_status = "secondary-description-requires-primary-phonetic-review"
        elif (not fallback and item.coda == "ㄴ" and broad_value.endswith("ɲ")
              and index < len(items) - 1 and item.boundary_after != "word"
              and items[index + 1].onset in {"ㅈ", "ㅉ", "ㅊ"}):
            broad_rule_ids = ["native-coda-nasal-palatalization-before-affricate"]
            broad_environment = "same-word coda ㄴ before ㅈ/ㅉ/ㅊ"
            broad_evidence_refs = ["https://discovery.ucl.ac.uk/id/eprint/1324541/1/1324541.pdf"]
            broad_evidence_status = "secondary-description-requires-primary-phonetic-review"
        extended_trace.append({
            "layer": "broad",
            "source_span": span,
            "source": item.text,
            "surface": item.text,
            "ipa": broad_value or None,
            "rule_ids": broad_rule_ids,
            "environment": broad_environment,
            "evidence_refs": broad_evidence_refs,
            "evidence_status": broad_evidence_status,
            "status": "soft-orthographic-fallback" if fallback else ("aligned" if span else "source-span-unavailable"),
        })
    for index, item in enumerate(items):
        rule_ids = []
        environment = None
        evidence_refs = []
        evidence_status = "no-narrow-rule-applied"
        status = "aligned" if source_spans[index] else "source-span-unavailable"
        narrow_value = narrow_layer.get("syllables", [None] * len(items))[index] or ""
        if narrow_value.startswith("ɲ"):
            rule_ids = ["native-coronal-nasal-palatalization"]
            environment = "shared Native/Narrow onset ㄴ before a source-scoped /j/-initial nucleus"
            evidence_refs = ["https://discovery.ucl.ac.uk/id/eprint/1324541/1/1324541.pdf"]
            evidence_status = "secondary-description-requires-primary-phonetic-review"
        elif narrow_value.startswith(("sʰ", "ɕʰ")):
            rule_ids = ["narrow-lenis-sibilant-place"]
            environment = "onset ㅅ; narrow aspiration/place realization in the source-scoped profile"
            evidence_refs = ["https://doi.org/10.17959/sppm.2010.16.1.3"]
            evidence_status = "source-scoped-acoustic-coarticulation"
        elif narrow_value.startswith(("ç", "x", "ɸ")):
            rule_ids = ["narrow-h-contextual-allophone"]
            environment = "onset ㅎ in the documented vowel/intervocalic context"
            evidence_refs = ["https://doi.org/10.1017/S0025100300004758"]
            evidence_status = "source-scoped-description"
        elif narrow_value.startswith("ɭ"):
            rule_ids = ["narrow-retroflex-lateral-candidate"]
            environment = "position-conditioned lateral token; not assigned by the text-only narrow profile"
            evidence_refs = ["https://doi.org/10.1017/S0025100300004758", "https://doi.org/10.3765/plsa.v6i1.5002"]
            evidence_status = "conflicting-source-descriptions-variant-only"
        if (index < len(items) - 1 and item.coda == "ㄴ"
                and item.boundary_after != "word"
                and items[index + 1].onset in {"ㅈ", "ㅉ", "ㅊ"}
                and narrow_value.endswith("ɲ")):
            rule_ids = ["native-coda-nasal-palatalization-before-affricate"]
            environment = "shared Native/Narrow same-word coda ㄴ before ㅈ/ㅉ/ㅊ; compact [ɲ] selected, [nj] retained as an unselected Narrow variant"
            evidence_refs = ["https://discovery.ucl.ac.uk/id/eprint/1324541/1/1324541.pdf"]
            evidence_status = "secondary-description-coda-n-palatalization-profile-choice"
        if (index > 0 and item.onset == "ㄹ"
                and items[index - 1].coda == "ㄹ"
                and items[index - 1].boundary_after != "word"
                and item.nucleus in {"ㅣ", "ㅑ", "ㅒ", "ㅕ", "ㅖ", "ㅛ", "ㅠ"}
                and narrow_value.startswith("ʎ")):
            rule_ids = ["narrow-geminate-lateral-palatalization-before-high-front-vocoid"]
            environment = "second member of same-word ㄹㄹ geminate before /i,j/; profile selects [ʎ], with [lʲ] retained as a gradient alternative"
            evidence_refs = ["https://doi.org/10.3765/plsa.v6i1.5002"]
            evidence_status = "source-supported-geminate-lateral-palatalization-profile"
        if index > 0 and item.onset == "ㅎ":
            previous = items[index - 1]
            if previous.boundary_after != "word" and previous.coda in {"ㄴ", "ㄹ", "ㅁ", "ㅇ", "ㄵ", "ㄶ", "ㄻ", "ㄼ", "ㄽ", "ㄾ", "ㅀ"}:
                rule_ids = ["narrow-h-sonorant-variation-unresolved"]
                environment = "same-word sonorant coda + onset ㅎ; weakening/deletion is speaker-/dialect-conditioned"
                evidence_refs = [
                    "https://doi.org/10.17290/jlsk.2019..84.175",
                    "https://doi.org/10.17959/sppm.2014.20.3.357",
                ]
                evidence_status = "speaker-and-dialect-variable-no-single-IPA-selected"
                status = "unresolved-variation"
        quality_target = NARROW_REFERENCE_VOWEL_QUALITY_BY_HANGUL.get(item.nucleus)
        if quality_target and quality_target[1] in narrow_value:
            rule_ids.append("narrow-reference-vowel-quality")
            quality_environment = f"Hangul nucleus {item.nucleus} → [{quality_target[1]}] under the shared v35 Narrow reference profile"
            environment = "; ".join(value for value in (environment, quality_environment) if value)
            evidence_refs.extend([
                "SRC-IPA-DICT-KO",
                "SRC-SIGMORPHON-2021-KO",
                "SRC-UGTPHON-EMNLP-2026",
            ])
            evidence_status = (
                "cross-corpus-reference-profile"
                if evidence_status == "no-narrow-rule-applied"
                else evidence_status + ";cross-corpus-reference-profile"
            )
        narrow_fallback = next((
            value for value in soft_fallback_contexts
            if ipa_level == "narrow" and index in value.get("syllable_indices", [])
        ), None)
        if narrow_fallback:
            rule_ids = ["SOFT_ORTHOGRAPHIC_FALLBACK", str(narrow_fallback.get("rule_id") or "UNRESOLVED")]
            environment = str(narrow_fallback.get("reason") or "unresolved Narrow syllable uses a low-confidence underlying-grapheme IPA candidate")
            evidence_refs = []
            evidence_status = "heuristic-low-confidence-underlying-grapheme-derived-narrow-ipa"
            status = "soft-orthographic-fallback"
        extended_trace.append({
            "layer": "narrow",
            "source_span": source_spans[index],
            "source": item.text,
            "surface": item.text,
            "ipa": narrow_layer.get("syllables", [None] * len(items))[index],
            "rule_ids": rule_ids,
            "environment": environment,
            "evidence_refs": evidence_refs,
            "evidence_status": evidence_status,
            "status": status,
        })

    for rule in all_traces:
        rule_id = str(rule.get("rule_id") or rule.get("name") or "unclassified-rule")
        source_value = str(rule.get("input_span") or rule.get("source") or text)
        source_ref = rule.get("source")
        refs = [source_ref] if isinstance(source_ref, str) and source_ref.startswith(("http://", "https://")) else []
        extended_trace.append({
            "layer": "broad",
            "source_span": None,
            "source": source_value,
            "surface": None,
            "ipa": None,
            "rule_ids": [rule_id],
            "environment": rule.get("environment") if isinstance(rule.get("environment"), str) else None,
            "evidence_refs": refs,
            "evidence_status": str(rule.get("status") or "ungraded"),
            "status": str(rule.get("status") or "ungraded"),
        })

    extended_ipa = build_extended_ipa_result(
        text,
        layer_payloads,
        variants=extended_variants,
        boundaries=boundaries,
        trace=extended_trace,
        pronunciation_status=(
            "unresolved" if remaining_unresolved_contexts
            else "heuristic" if soft_fallback_contexts
            else "provisional"
        ),
        target_adapter={
            "status": "not-run-by-phoneticizer",
            "input_layer": "none",
            "profile_id": None,
        },
    )

    pronunciation_status = (
        "unresolved" if remaining_unresolved_contexts
        else "heuristic" if soft_fallback_contexts
        else "provisional"
    )
    ipa_status = (
        "diagnostic_only_unresolved_pronunciation" if remaining_unresolved_contexts
        else "provisional_soft_fallback" if soft_fallback_contexts
        else "provisional"
    )
    ipa_is_diagnostic_only = bool(remaining_unresolved_contexts or soft_fallback_contexts)
    ipa_status_reason = (
        "independent_ipa_adjudication_required"
        if any(x.get("rule_id") == "IPA_ADJUDICATION" for x in remaining_unresolved_contexts)
        else "unresolved_morphophonological_context" if remaining_unresolved_contexts
        else "soft_low_confidence_orthographic_fallback" if soft_fallback_contexts
        else None
    )
    # Mirror acceptance metadata inside the IPA payload as well as at the
    # analysis root. This protects clients that pass the IPA object around
    # without carrying the enclosing pronunciation analysis.
    ipa.update({
        "status": ipa_status,
        "is_diagnostic_only": ipa_is_diagnostic_only,
        "status_reason": ipa_status_reason,
    })
    if soft_fallback_contexts:
        ipa.update({
            "phonetic_result_type": (
                "mixed-surface-ipa-and-orthographic-fallback" if ipa_level == "broad"
                else "mixed-narrow-ipa-and-underlying-grapheme-fallback"
            ),
            "fallback_type": f"underlying-grapheme-derived-{ipa_level}-ipa",
            "fallback_contexts": soft_fallback_contexts,
            "confidence": "low",
        })
    eligible_syllables = len(underlying_items)
    ipa_syllables = ipa.get("syllables", []) if isinstance(ipa, dict) else []
    candidate_syllables = sum(
        1 for value in ipa_syllables if isinstance(value, str) and value
    )
    fallback_indices = {
        index for fallback in soft_fallback_contexts
        for index in fallback.get("syllable_indices", [])
    }
    candidate_output = {
        "scope": "parsed-modern-hangul-syllable-positions",
        "eligible_syllables": eligible_syllables,
        "candidate_syllables": candidate_syllables,
        "candidate_output_availability_rate": (
            candidate_syllables / eligible_syllables if eligible_syllables else 1.0
        ),
        "fallback_syllables": len(fallback_indices),
        "fallback_coverage_rate": (
            len(fallback_indices) / eligible_syllables if eligible_syllables else 0.0
        ),
        "accuracy_claim": False,
        "interpretation": "candidate availability is not source-resolved pronunciation accuracy",
    }
    return {
        "input":text,
        "source_adjudication_registry":registry_metadata(),
        "source_adjudications":source_adjudications_for_input(text),
        "surface_hangul":surface_hangul,
        "surface_syllables":[x.to_dict() for x in items],
        "rules":all_traces,
        "ipa":ipa,
        "extended_ipa":extended_ipa,
        "morphology_mode":morphology_mode,
        "lexical_policy":"research-overlays-included" if include_research_lexical else "research-overlays-excluded",
        "surface_status":"rule-and-lexicon-derived-research-analysis",
        "pronunciation_status": pronunciation_status,
        # Keep diagnostic IPA inspectable for research, but make its acceptance
        # status explicit at the same API level as the IPA value. Downstream
        # callers must not infer that a syntactically valid IPA string is
        # approved when a morphophonological context remains unresolved.
        "ipa_status":ipa_status,
        "ipa_is_diagnostic_only":ipa_is_diagnostic_only,
        "ipa_status_reason":ipa_status_reason,
        "unresolved_contexts": remaining_unresolved_contexts,
        "fallback_contexts": soft_fallback_contexts,
        "candidate_output": candidate_output,
        "ipa_mode": (
            "native-soft" if ipa_level == "broad" and morphology_mode == "soft"
            else "narrow-soft" if ipa_level == "narrow" and morphology_mode == "soft"
            else f"{ipa_level}-{morphology_mode}"
        ),
    }

def _feature_vector_for_ipa(ipa:str)->dict:
    if ipa=="g": ipa="ɡ"
    consonants={"p":("0","0","1","0","0","0","0","0"),"p͈":("0","0","1","0","0","0","0","0"),"pʰ":("0","0","1","0","0","0","0","1"),"t":("0","1","0","0","0","0","0","0"),"t͈":("0","1","0","0","0","0","0","0"),"tʰ":("0","1","0","0","0","0","0","1"),"k":("0","0","0","1","0","0","0","0"),"k͈":("0","0","0","1","0","0","0","0"),"kʰ":("0","0","0","1","0","0","0","1"),"tɕ":("0","1","0","0","0","1","0","0"),"tɕ͈":("0","1","0","0","0","1","0","0"),"tɕʰ":("0","1","0","0","0","1","0","1"),"dʑ":("0","1","0","0","0","0","0","0"),"s":("0","1","0","0","1","0","0","0"),"ɕ":("0","1","0","0","1","0","0","0"),"s͈":("0","1","0","0","1","0","0","0"),"ɕ͈":("0","1","0","0","1","0","0","0"),"m":("1","0","1","0","0","1","0","0"),"n":("1","1","0","0","0","1","0","0"),"ŋ":("1","0","0","1","0","1","0","0"),"ɾ":("1","1","0","0","1","0","1","0"),"l":("1","1","0","0","1","0","0","0"),"h":("0","0","0","0","1","0","0","0"),"ɡ":("0","0","0","1","0","0","0","0"),"b":("0","0","1","0","0","0","0","0"),"d":("0","1","0","0","0","0","0","0"),"ɲ":("1","1","0","0","0","1","0","0")}
    if ipa in consonants:
        son,cor,lab,dor,cont,nas,rho,asp=consonants[ipa]
        return {"consonantal":"1","fortis":"1" if "͈" in ipa else "0","sonorant":son,"syllabic":"0","voice":"1" if ipa in {"m","n","ŋ","ɲ","ɾ","l","dʑ","ɡ","b","d"} else "0","continuant":cont,"nasal":nas,"lateral":"1" if ipa=="l" else "0","rhotic":rho,"labial":lab,"coronal":cor,"dorsal":dor,"palatal":"1" if ipa.startswith("tɕ") or ipa.startswith("ɕ") or ipa in {"dʑ","ɲ"} else "0","palatalized":"1" if ipa.startswith("ɕ") else "0","affricate":"1" if ipa.startswith("tɕ") or ipa=="dʑ" else "0","aspirated":asp}
    vowels={"i":("close","front","0"),"ɛ":("open-mid","front","0"),"a":("open","central","0"),"ʌ":("open-mid","back","0"),"o":("close-mid","back","1"),"u":("close","back","1"),"ɯ":("close","back","0"),"e":("close-mid","front","0"),"ø":("close-mid","front","1"),"y":("close","front","1")}
    if ipa in vowels:
        h,b,r=vowels[ipa]
        return {"consonantal":"0","fortis":"0","sonorant":"0","syllabic":"1","voice":"na","continuant":"0","nasal":"0","lateral":"0","rhotic":"0","labial":"0","coronal":"0","dorsal":"0","palatal":"0","palatalized":"0","affricate":"0","aspirated":"0","height":h,"backness":b,"rounded":r}
    if ipa=="j": return {"consonantal":"1","fortis":"0","sonorant":"1","syllabic":"0","voice":"1","continuant":"1","nasal":"0","lateral":"0","rhotic":"0","labial":"0","coronal":"0","dorsal":"0","palatal":"1","palatalized":"0","affricate":"0","aspirated":"0"}
    if ipa=="w": return {"consonantal":"1","fortis":"0","sonorant":"1","syllabic":"0","voice":"1","continuant":"1","nasal":"0","lateral":"0","rhotic":"0","labial":"1","coronal":"0","dorsal":"0","palatal":"0","palatalized":"0","affricate":"0","aspirated":"0"}
    if ipa=="ɰ": return {"consonantal":"1","fortis":"0","sonorant":"1","syllabic":"0","voice":"1","continuant":"1","nasal":"0","lateral":"0","rhotic":"0","labial":"0","coronal":"0","dorsal":"1","palatal":"0","palatalized":"0","affricate":"0","aspirated":"0"}
    return {}

def source_features_for_ipa(ipa:str)->dict: return _feature_vector_for_ipa(ipa)

_IPA_SEGMENT_INVENTORY=("tɕ͈","tɕʰ","tɕ","dʑ","ɕ͈","ɕ","s͈","pʰ","tʰ","kʰ","p͈","t͈","k͈","ɡ","g","ɾ","ŋ","ɲ","ɯ","ʌ","ɛ","ø","ɰ","j","w","p","t","k","b","d","m","n","s","h","a","e","o","u","i","l","y")
_IPA_VOWEL_TOKENS={"a","e","i","o","u","y","ɯ","ʌ","ɛ","ø"}

def tokenize_ipa_with_modifiers(ipa:str)->list[dict]:
    """Tokenize IPA while preserving boundaries and modifier metadata.

    The compatibility tokenizer exposes only segment strings, but the research
    adapter retains source syllable/word indices and the boundary before each
    segment. Length is analysis metadata, not a Ukrainian grapheme. Unsupported
    modifiers and invalid modifier placement fail closed.
    """
    tokens=[]; i=0; syllable_start=0
    syllable_index=0; word_index=0; pending_boundary="start"
    last_boundary_token_count=-1
    while i<len(ipa):
        char=ipa[i]
        if char==".":
            if tokens and last_boundary_token_count!=len(tokens):
                syllable_index+=1
                last_boundary_token_count=len(tokens)
            if pending_boundary!="word":
                pending_boundary="syllable"
            syllable_start=len(tokens)
            i+=1
            continue
        if char=="#" or char.isspace():
            if tokens:
                if last_boundary_token_count!=len(tokens):
                    syllable_index+=1
                    word_index+=1
                    last_boundary_token_count=len(tokens)
                elif pending_boundary!="word":
                    word_index+=1
            pending_boundary="word"
            syllable_start=len(tokens)
            i+=1
            continue
        if char=="ː":
            # Some lexical rows place the length mark after the coda (e.g.
            # anː), although length belongs to the vowel nucleus. Associate
            # it with the last supported vowel in this syllable, not blindly
            # with the immediately preceding segment.
            vowel=next((token for token in reversed(tokens[syllable_start:])
                        if token["segment"] in _IPA_VOWEL_TOKENS),None)
            if vowel is None:
                raise ValueError(f"IPA length mark at index {i} has no supported vowel in its syllable")
            if vowel["long"]:
                raise ValueError(f"duplicate IPA length mark at index {i} in the same syllable")
            vowel["long"]=True
            i+=1
            continue
        if char=="̚":
            # A combining diacritic belongs to the immediately preceding stop
            # in the same syllable; never attach it across a syllable boundary
            # or to a vowel/sonorant just because a token exists globally.
            if len(tokens)<=syllable_start:
                raise ValueError(f"IPA unreleased-stop diacritic at index {i} has no preceding segment in its syllable")
            previous=tokens[-1]
            stop_segments={"p","p͈","pʰ","b","t","t͈","tʰ","d","k","k͈","kʰ","ɡ"}
            if previous["segment"] not in stop_segments:
                raise ValueError(f"IPA unreleased-stop diacritic at index {i} follows non-stop segment {previous['segment']!r}")
            if previous["unreleased"]:
                raise ValueError(f"duplicate IPA unreleased-stop diacritic at index {i}")
            previous["unreleased"]=True
            i+=1
            continue
        match=next((x for x in _IPA_SEGMENT_INVENTORY if ipa.startswith(x,i)),None)
        if match is None:
            raise ValueError(f"unsupported IPA segment or modifier at index {i}: {ipa[i]!r}")
        tokens.append({
            "segment":"ɡ" if match=="g" else match,
            "long":False,
            "unreleased":False,
            "syllable_index":syllable_index,
            "word_index":word_index,
            "boundary_before":pending_boundary,
        })
        pending_boundary="within"
        i+=len(match)
    return tokens

def tokenize_ipa(ipa:str)->list[str]:
    """Return segment tokens for compatibility; use the metadata API for audits."""
    return [item["segment"] for item in tokenize_ipa_with_modifiers(ipa)]

def map_ipa_to_ukrainian(ipa,target_adapter=None,source_features=None,weights=None):
    """Return optional UPI candidate analysis for IPA; this does not render output."""
    # This public boundary can be called without Korean orthographic input.
    # Validate before loading the optional target inventory so invalid/empty
    # IPA cannot look like a successful zero-segment analysis.
    if not isinstance(ipa,str):
        raise TypeError("IPA input must be a string")
    tokens=tokenize_ipa_with_modifiers(ipa)
    if not tokens:
        raise ValueError("IPA input must contain at least one supported segment")
    adapter=target_adapter if isinstance(target_adapter,UkrainianTargetAdapter) else UkrainianTargetAdapter()
    weights=weights or DEFAULT_WEIGHTS
    grouped=[]
    for index,item in enumerate(tokens):
        segment=item["segment"]
        features=source_features if source_features and len(tokens)==1 else source_features_for_ipa(segment)
        grouped.append({
            "source_ipa":segment,
            "source_features":features,
            "source_length":"long" if item["long"] else "unspecified",
            "source_diacritics":{"unreleased":item["unreleased"]},
            "source_syllable_index":item["syllable_index"],
            "source_word_index":item["word_index"],
            "source_boundary_before":item["boundary_before"],
            "length_adaptation_status":"preserved-in-analysis-not-rendered" if item["long"] else "not-marked",
            "target":adapter.candidates(features,weights,source_ipa=segment)
        })
    return {"ipa":ipa,"segments":grouped,"status":"segmentwise-candidate-analysis"}

def rank_ukrainian_candidates(candidates):
    return sorted(candidates,key=lambda x:(x.get("score",float("inf")),x.get("candidate_id","")))

def _select_target(target):
    """Select an inventory candidate for diagnostics; not the production output renderer."""
    # Empty IPA is not a successful zero-segment transcription. Fail closed so
    # blank input cannot be reported as a selected Ukrainian target.
    if not target.get("segments"):
        return None
    selected=[]
    for segment in target["segments"]:
        candidates=segment["target"].get("candidates",[])
        # A feature-near target phoneme is not a licensed correspondence by itself.
        # Require an explicit IPA-to-target mapping and a renderable Ukrainian
        # grapheme; otherwise this segment remains unresolved instead of guessing.
        licensed=[candidate for candidate in candidates
                  if candidate.get("mapping_id") and candidate.get("grapheme")]
        if not licensed: return None
        chosen=dict(licensed[0])
        # Carry source provenance through candidate selection so the final
        # orthographic renderer can preserve word boundaries without inventing
        # a Ukrainian grapheme for a Korean syllable boundary.
        for key in ("source_ipa","source_features","source_length","source_diacritics",
                    "source_syllable_index","source_word_index","source_boundary_before"):
            chosen[key]=segment.get(key)
        selected.append(chosen)
    return {"segments":selected,"score_type":"heuristic_cost","status":"top_ranked_segmentwise"}


def _target_unavailable_reason(target):
    """Explain target abstention at the smallest inspectable IPA-segment boundary."""
    segments = target.get("segments", [])
    if not segments:
        return "no_target_segments", None, []

    first_target = segments[0].get("target", {})
    adapter_status = first_target.get("adapter", {}) if isinstance(first_target, dict) else {}
    if not adapter_status.get("available", False):
        return "target_inventory_unavailable", adapter_status or None, []
    error = str(adapter_status.get("error") or "")
    if error.startswith("mapping export unavailable:"):
        return "target_mapping_export_unavailable", adapter_status, []

    segment_reasons = []
    for segment in segments:
        target_result = segment.get("target", {})
        candidates = target_result.get("candidates", []) if isinstance(target_result, dict) else []
        licensed = [
            candidate for candidate in candidates
            if candidate.get("mapping_id") and candidate.get("grapheme")
        ]
        if licensed:
            continue
        if not candidates:
            reason = "no_target_candidates"
        elif any(candidate.get("mapping_id") and not candidate.get("grapheme")
                 for candidate in candidates):
            reason = "licensed_mapping_missing_grapheme"
        elif any(candidate.get("grapheme") and not candidate.get("mapping_id")
                 for candidate in candidates):
            reason = "grapheme_without_licensed_mapping"
        else:
            reason = "no_licensed_ipa_to_ukrainian_mapping"
        segment_reasons.append({
            "source_ipa": segment.get("source_ipa"),
            "reason": reason,
        })

    if not segment_reasons:
        # Defensive fallback: _select_target() and this diagnostic helper should
        # agree. Keep abstaining rather than inventing a target if they diverge.
        return "target_selection_inconsistent", adapter_status, []
    reasons = sorted({item["reason"] for item in segment_reasons})
    reason = reasons[0] if len(reasons) == 1 else "multiple_target_blockers"
    return reason, adapter_status, segment_reasons


def _target_inventory_diagnostic(ipa, target_adapter=None):
    """Keep UPI candidate analysis inspectable, but never use it as output authority."""
    try:
        target = map_ipa_to_ukrainian(ipa, target_adapter)
        selected = _select_target(target)
        if selected:
            reason, adapter_status, segment_reasons = None, None, []
            status = "selected"
        else:
            reason, adapter_status, segment_reasons = _target_unavailable_reason(target)
            status = "unavailable"
        return target, selected, {
            "status": status,
            "reason": reason,
            "adapter_status": adapter_status,
            "segment_reasons": segment_reasons,
        }
    except Exception as exc:
        return {
            "ipa": ipa,
            "segments": [],
            "status": "unavailable",
            "error": str(exc),
        }, None, {
            "status": "unavailable",
            "reason": "target_inventory_analysis_failed",
            "error": str(exc),
            "adapter_status": None,
            "segment_reasons": [],
        }


def render_ipa_analysis_to_ukrainian(
    text, word_analyses, *, pronunciation_surface, phonetics, ipa,
    pronunciation_engine, target_adapter=None, morphology_mode="unspecified",
):
    """Render Ukrainian practical orthography from IPA using local licensed correspondences.

    UPI remains the external source for Ukrainian phoneme/features/grapheme
    candidate analysis. Korean-specific source-to-target correspondence policy
    is owned downstream in canonical_correspondence.csv and explicit IPA
    sequence overrides. UPI availability is reported separately and cannot
    silently suppress or fabricate the actual IPA-derived output.
    """
    import re

    surface_tokens = re.findall(r"[가-힣]+|[^가-힣]+", pronunciation_surface)
    output_parts = []
    candidate_output_parts = []
    all_candidates_available = True
    targets = []
    inventory_analyses = []
    unavailable_reasons = set()
    all_mapped = True
    word_index = 0
    output_statuses = []
    adapter = target_adapter if isinstance(target_adapter, UkrainianTargetAdapter) else UkrainianTargetAdapter()
    try:
        inventory_status = adapter.status()
    except Exception as exc:
        inventory_status = {
            "available": False,
            "package": getattr(adapter, "package_name", None),
            "version": getattr(adapter, "version", None),
            "error": f"optional target-inventory diagnostics failed: {type(exc).__name__}: {exc}",
        }
    ipa_diagnostic_only = bool(
        (isinstance(ipa, dict) and ipa.get("is_diagnostic_only"))
        or (isinstance(phonetics, dict) and phonetics.get("ipa_is_diagnostic_only"))
    )

    for token in surface_tokens:
        if not re.fullmatch(r"[가-힣]+", token):
            output_parts.append(token)
            candidate_output_parts.append(token)
            continue

        if word_index >= len(word_analyses):
            all_mapped = False
            unavailable_reasons.add("missing_word_ipa_analysis")
            targets.append({
                "surface_hangul": token,
                "ipa": None,
                "status": "unavailable",
                "reason": "missing_word_ipa_analysis",
                "renderer": "korean_ipa_correspondence",
                "mapping_trace": [],
            })
            word_index += 1
            continue

        word_analysis = word_analyses[word_index]
        word_ipa = word_analysis.get("ipa")
        word_diagnostic_only = bool(
            ipa_diagnostic_only
            or word_analysis.get("is_diagnostic_only")
            or word_analysis.get("status") == "diagnostic_only_unresolved_pronunciation"
        )
        word_index += 1
        if not word_ipa:
            all_mapped = False
            unavailable_reasons.add("empty_word_ipa_analysis")
            targets.append({
                "surface_hangul": token,
                "ipa": word_ipa,
                "status": "unavailable",
                "reason": "empty_word_ipa_analysis",
                "renderer": "korean_ipa_correspondence",
                "mapping_trace": [],
            })
            continue

        inventory_analysis, inventory_selected, inventory_diagnostic = _target_inventory_diagnostic(
            word_ipa, adapter
        )
        inventory_analyses.append({
            "surface_hangul": token,
            "ipa": word_ipa,
            "analysis": inventory_analysis,
            "summary": inventory_diagnostic,
        })

        if word_diagnostic_only:
            local = {
                "ipa": word_ipa,
                "status": "unavailable",
                "reason": "diagnostic_ipa_not_accepted",
                "ukrainian_orthography": None,
                "segments": [],
                "ignored_source_markers": [],
            }
        else:
            try:
                # Production-facing pipeline uses the strict renderer default.
                # A provisional spelling remains candidate-only and cannot become
                # the orthographic result merely because this is a research build.
                local = render_ipa_sequence_to_ukrainian(word_ipa)
            except (TypeError, ValueError) as exc:
                local = {
                    "ipa": word_ipa,
                    "status": "unavailable",
                    "reason": "invalid_ipa_input",
                    "error": str(exc),
                    "ukrainian_orthography": None,
                    "segments": [],
                    "ignored_source_markers": [],
                }

        if local.get("ukrainian_orthography") is None:
            all_mapped = False
            reason = local.get("reason") or "target_mapping_unavailable"
            unavailable_reasons.add(reason)
            candidate = local.get("candidate_orthography")
            if candidate is not None:
                candidate_output_parts.append(candidate)
            else:
                candidate_output_parts.append("")
                all_candidates_available = False
            targets.append({
                "surface_hangul": token,
                "ipa": word_ipa,
                "status": "unavailable",
                "reason": reason,
                "candidate_orthography": candidate,
                "candidate_status": local.get("candidate_status"),
                "renderer": "korean_ipa_correspondence",
                "mapping_trace": local.get("segments", []),
                "unmapped_fragment": local.get("unmapped_fragment"),
                "unmapped_offset": local.get("unmapped_offset"),
                "ignored_source_markers": local.get("ignored_source_markers", []),
                "target_inventory_analysis_status": inventory_diagnostic["status"],
                "target_inventory_unavailable_reason": inventory_diagnostic["reason"],
                "target_inventory_segment_reasons": inventory_diagnostic["segment_reasons"],
                "target_inventory_adapter_status": inventory_diagnostic["adapter_status"],
            })
            continue

        output_parts.append(local["ukrainian_orthography"])
        candidate_output_parts.append(local["ukrainian_orthography"])
        output_statuses.append(local["status"])
        targets.append({
            "surface_hangul": token,
            "ipa": word_ipa,
            "status": local["status"],
            "renderer": local["renderer"],
            "ukrainian_orthography": local["ukrainian_orthography"],
            "mapping_trace": local["segments"],
            "ignored_source_markers": local.get("ignored_source_markers", []),
            "length_adaptation_status": local.get("length_adaptation_status"),
            "target_inventory_analysis_status": inventory_diagnostic["status"],
            "target_inventory_unavailable_reason": inventory_diagnostic["reason"],
            "target_inventory_segment_reasons": inventory_diagnostic["segment_reasons"],
            "target_inventory_adapter_status": inventory_diagnostic["adapter_status"],
            "target_inventory_selected": bool(inventory_selected),
        })

    if word_index != len(word_analyses):
        all_mapped = False
        unavailable_reasons.add("word_ipa_analysis_alignment_mismatch")

    overall_status = (
        "unavailable" if not all_mapped
        else "provisional" if "provisional" in output_statuses
        else "model-selected"
    )
    return {
        "input": text,
        "pronunciation_engine": pronunciation_engine,
        "pronunciation_surface": pronunciation_surface,
        "phonetics": phonetics,
        "ipa": ipa,
        "ipa_status": ipa.get("status") if isinstance(ipa, dict) else None,
        "ipa_is_diagnostic_only": ipa_diagnostic_only,
        "ipa_status_reason": (
            ipa.get("status_reason") if isinstance(ipa, dict) else None
        ) or (phonetics.get("ipa_status_reason") if isinstance(phonetics, dict) else None),
        "target_analysis": targets,
        "target_inventory_analysis": inventory_analyses,
        "target_inventory_status": inventory_status,
        "unavailable_reasons": sorted(unavailable_reasons),
        "ukrainian_orthography": "".join(output_parts) if all_mapped else None,
        "candidate_orthography": "".join(candidate_output_parts) if (not all_mapped and all_candidates_available and any(target.get("candidate_orthography") for target in targets)) else None,
        "candidate_status": "provisional" if any(target.get("candidate_status") == "provisional" for target in targets) else None,
        "target_status": overall_status,
        "score_type": "explicit_correspondence_not_probability",
        "confidence": None,
        "selection_status": (
            "source IPA → Korean-specific licensed correspondence → Ukrainian practical orthography"
            if all_mapped else
            "Ukrainian output withheld because IPA is diagnostic-only, a correspondence is missing, or word alignment failed"
        ),
        "analysis_status": "research-prototype",
        "morphology_mode": morphology_mode,
    }


def transliterate_korean(text,*,rule_ids=None,boundary_mode="same_word",ipa_level="broad",target_adapter=None,n_insertion_licensed=False,rule_licenses=None,morphology_mode="strict",require_adjudicated_ipa_profile=False,include_research_target_candidate=False):
    if not isinstance(require_adjudicated_ipa_profile, bool):
        raise TypeError("require_adjudicated_ipa_profile must be a bool")
    if not isinstance(include_research_target_candidate, bool):
        raise TypeError("include_research_target_candidate must be a bool")
    if require_adjudicated_ipa_profile and include_research_target_candidate:
        raise ValueError("choose either accepted-profile gating or research target candidates, not both")
    surface=phoneticize_korean(text,rule_ids=rule_ids,boundary_mode=boundary_mode,ipa_level=ipa_level,n_insertion_licensed=n_insertion_licensed,rule_licenses=rule_licenses,morphology_mode=morphology_mode)
    source_ipa=surface["ipa"]["ipa"]
    target_inventory_analysis,selected,inventory_diagnostic=_target_inventory_diagnostic(source_ipa,target_adapter)

    if surface["pronunciation_status"] == "unresolved":
        target_mapping={
            "ipa":source_ipa,"status":"unresolved_due_to_ambiguous_korean_phonology",
            "reason":"unresolved_korean_phonology","ukrainian_orthography":None,
            "segments":[],"ignored_source_markers":[],
        }
    elif surface["pronunciation_status"] == "heuristic" and morphology_mode == "soft" and surface.get("fallback_contexts"):
        target_mapping = dict(render_ipa_sequence_to_ukrainian(source_ipa))
        candidate = target_mapping.get("ukrainian_orthography") or target_mapping.get("candidate_orthography")
        target_mapping["candidate_orthography"] = candidate
        target_mapping["candidate_status"] = "soft-low-confidence" if candidate else None
        target_mapping["ukrainian_orthography"] = None
        target_mapping["status"] = "unavailable"
        target_mapping["reason"] = "soft_low_confidence_ipa_not_accepted"
    elif surface["ipa_is_diagnostic_only"]:
        target_mapping={
            "ipa":source_ipa,"status":"unavailable",
            "reason":"diagnostic_ipa_not_accepted","ukrainian_orthography":None,
            "segments":[],"ignored_source_markers":[],
        }
    elif require_adjudicated_ipa_profile:
        target_mapping=render_profiled_ipa_to_ukrainian(text, surface["ipa"])
    elif include_research_target_candidate:
        target_mapping=render_research_profile_candidate(text, surface["ipa"])
    elif surface["ipa"].get("transcription_profile", {}).get("target_compatible") is True:
        # Narrow v36 is approved for the selected IPA inventory under the
        # project's internal correspondence criteria. Its source profile
        # remains partial; provisional mappings and unresolved IPA still fail closed.
        target_mapping=render_profiled_ipa_to_ukrainian(
            text, surface["ipa"], allow_project_approved_partial=True
        )
    elif surface["ipa"].get("transcription_profile", {}).get("target_compatible") is False:
        target_mapping={
            "ipa":source_ipa,"status":"unavailable",
            "reason":"narrow_ipa_profile_not_target_compatible","ukrainian_orthography":None,
            "segments":[],"ignored_source_markers":[],
        }
    else:
        # Use the strict default: provisional target mappings are candidates,
        # never the accepted Ukrainian orthographic result.
        target_mapping=render_ipa_sequence_to_ukrainian(source_ipa)

    orthographic=target_mapping.get("ukrainian_orthography")
    lexical=LEXICAL_PRONUNCIATIONS.get(text)
    lexical_reference="".join(lexical["target_syllables"].split("|")) if lexical and lexical.get("target_syllables") else None
    lexical_reference_status=lexical.get("target_status","model-selected") if lexical is not None else None
    # A provisional lexical target is a review reference, never an accepted
    # output merely because its IPA segments happen to have model-selected mappings.
    if lexical_reference_status == "provisional":
        target_mapping = dict(target_mapping)
        if orthographic is not None:
            target_mapping["candidate_orthography"] = orthographic
            target_mapping["candidate_status"] = "provisional"
            target_mapping["ukrainian_orthography"] = None
            target_mapping["status"] = "unavailable"
            orthographic = None
        if target_mapping.get("candidate_orthography") is not None:
            target_mapping["candidate_status"] = "provisional"
            target_mapping["reason"] = "lexical_target_reference_provisional"
    if lexical_reference is None:
        lexical_comparison="no_lexical_reference"
    elif orthographic is None:
        lexical_comparison="unavailable_without_ipa_target"
    else:
        lexical_comparison="matches_reference" if orthographic==lexical_reference else "differs_from_reference"

    target_status=(
        "unresolved" if surface["pronunciation_status"] == "unresolved"
        else "provisional" if surface["pronunciation_status"] == "heuristic" and morphology_mode == "soft"
        else "unresolved" if surface["ipa_is_diagnostic_only"]
        else target_mapping.get("status","unavailable")
    )
    target_unavailable_reason=target_mapping.get("reason") if orthographic is None else None
    target_unavailable_segments=[]
    if target_unavailable_reason=="unmapped_ipa_sequence":
        target_unavailable_segments=[{
            "source_ipa":target_mapping.get("unmapped_fragment"),
            "reason":"unmapped_ipa_sequence",
            "offset":target_mapping.get("unmapped_offset"),
        }]
    selection_status=(
        "unresolved_due_to_ambiguous_korean_phonology"
        if surface["pronunciation_status"]=="unresolved"
        else "soft_low_confidence_ipa_candidate_only"
        if surface["pronunciation_status"]=="heuristic" and morphology_mode=="soft"
        else "diagnostic_ipa_not_accepted"
        if target_unavailable_reason=="diagnostic_ipa_not_accepted"
        else "source IPA → Korean-specific licensed correspondence → Ukrainian practical orthography"
        if orthographic is not None
        else f"Ukrainian target unavailable: {target_unavailable_reason}"
    )
    target_inventory_status = inventory_diagnostic.get("adapter_status")
    if not target_inventory_status:
        for segment in target_inventory_analysis.get("segments", []):
            target_result = segment.get("target", {})
            if isinstance(target_result, dict) and target_result.get("adapter"):
                target_inventory_status = target_result["adapter"]
                break

    return {
        "input":text,
        "source_adjudication_registry":surface["source_adjudication_registry"],
        "source_adjudications":surface["source_adjudications"],
        "orthography":analyze_korean(text),
        "phonology":phonologize_korean(text),
        "phonetics":surface,
        "ipa":surface["ipa"],
        "ipa_level":ipa_level,
        "ipa_mode":surface.get("ipa_mode"),
        "candidate_output":surface.get("candidate_output"),
        "fallback_contexts":surface.get("fallback_contexts", []),
        "ipa_status":surface["ipa_status"],
        "ipa_is_diagnostic_only":surface["ipa_is_diagnostic_only"],
        "ipa_status_reason":surface["ipa_status_reason"],
        "target_analysis":target_mapping,
        "target_inventory_analysis":target_inventory_analysis,
        "target_inventory_diagnostic":inventory_diagnostic,
        "target_inventory_status":target_inventory_status,
        "candidates":[g["target"]["candidates"] for g in target_inventory_analysis.get("segments", [])],
        "selected_candidate":selected,
        "selected_candidate_is_output_source":False,
        "ukrainian_orthography":orthographic,
        "candidate_orthography":target_mapping.get("candidate_orthography"),
        "candidate_status":target_mapping.get("candidate_status"),
        "target_status":target_status,
        "target_unavailable_reason":target_unavailable_reason,
        "target_unavailable_segments":target_unavailable_segments,
        "lexical_target_reference":lexical_reference,
        "lexical_target_reference_status":lexical_reference_status,
        "lexical_target_comparison":lexical_comparison,
        "score_type":"explicit_correspondence_not_probability",
        "target_inventory_score_type":"heuristic_cost",
        "confidence":None,
        "selection_status":selection_status,
        "sources":["S001","S003","S004","S005"],
        "analysis_status":"research-prototype",
        "morphology_mode":morphology_mode,
    }
