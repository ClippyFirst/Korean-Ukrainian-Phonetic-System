from __future__ import annotations
import json
import re
import unicodedata
from .phonology import parse_syllables
from .rules import apply_ordered_rules
from .ipa import generate_vowel_variants, realize_syllables, nucleus_ipa, render_syllable_sequence, NARROW_REFERENCE_VOWEL_QUALITY_BY_HANGUL
from .ipa_profiles import PROFILE_REGISTRY, build_extended_ipa_result
from .ukrainian_adapter import UkrainianTargetAdapter
from .orthography import render_sequence
from .structural_analysis import (
    _validate_korean_input,
    analyze_korean,
    phonologize_korean,
    _render_surface_hangul,
)
from .ipa_target_renderer import render_ipa_sequence_to_ukrainian, render_profiled_ipa_to_ukrainian, render_research_profile_candidate
from .source_adjudications import source_adjudications_for_input, registry_metadata
from .narrow_reference_variants import (
    REFERENCE_QUALITY_BASE_CANDIDATE_LIMIT,
    REFERENCE_QUALITY_EVIDENCE_REFS,
    POST_CODA_UI_REFERENCE_FORMS,
    SIGMORPHON_OPTIONAL_LENGTH_WORDS,
    SIGMORPHON_OPTIONAL_FIRST_SYLLABLE_LENGTH_WORDS,
    _apply_narrow_reference_quality_to_sequence,
    _apply_reference_quality_variants_to_narrow,
)
from .target_analysis import (
    DEFAULT_WEIGHTS,
    _feature_vector_for_ipa,
    _select_target,
    _target_inventory_diagnostic,
    _target_unavailable_reason,
    map_ipa_to_ukrainian,
    rank_ukrainian_candidates,
    render_ipa_analysis_to_ukrainian,
    source_features_for_ipa,
    tokenize_ipa,
    tokenize_ipa_with_modifiers,
)

from .lexical_pronunciations import (
    _apply_lexical_ipa,
    _apply_lexical_length_to_narrow,
    _apply_lexical_alternatives_to_narrow,
    LEXICAL_PRONUNCIATIONS,
    RESEARCH_LEXICAL_INPUT_KINDS,
    _INSTALLED_LEXICON_PATH,
    _LEXICON_PATH,
    _apply_lexical_pronunciations,
    _load_lexicon as _load_lexicon_from_paths,
)


def _load_lexicon():
    """Compatibility wrapper honoring historical pipeline-level path overrides."""
    return _load_lexicon_from_paths(_LEXICON_PATH, _INSTALLED_LEXICON_PATH)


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


from .soft_fallbacks import (
    _apply_soft_fallbacks_to_layer,
    _soft_orthographic_fallback_contexts,
)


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
