"""Source-scoped lexical pronunciation loading and IPA overlays."""

from __future__ import annotations

import csv
import sysconfig
import unicodedata
from pathlib import Path

from .hangul import compose_hangul
from .phonology import parse_syllables, L_JAMO, V_JAMO, T_JAMO
from .ipa import generate_vowel_variants, realize_syllables, render_syllable_sequence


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
