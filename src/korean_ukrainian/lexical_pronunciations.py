"""Source-scoped lexical pronunciation loading and IPA overlays."""

from __future__ import annotations

import csv
import sysconfig
import unicodedata
from pathlib import Path

from .phonology import parse_syllables
from .ipa import generate_vowel_variants, realize_syllables, render_syllable_sequence





_LEXICON_PATH=Path(__file__).resolve().parents[2]/"data"/"korean"/"lexical_pronunciations.csv"
_INSTALLED_LEXICON_PATH=Path(sysconfig.get_path("data"))/"share"/"korean-ukrainian-phonetic-system"/"lexical_pronunciations.csv"

def _load_lexicon(base_path=None, installed_path=None):
    # Select one data root: prefer the checkout, then the installed wheel.
    # Never mix dated additions from site-packages into a checkout lexicon (or
    # vice versa), because stale installed additions can override current data.
    base = {}
    selected_data_dir = None
    for path in (
        _LEXICON_PATH if base_path is None else base_path,
        _INSTALLED_LEXICON_PATH if installed_path is None else installed_path,
    ):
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

