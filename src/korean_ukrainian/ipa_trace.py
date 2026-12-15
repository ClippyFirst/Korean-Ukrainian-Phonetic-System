"""IPA-layer source alignment and trace provenance assembly.

This module owns the inspectable provenance projection built from the same
phonemic, broad and narrow IPA layer results. It does not generate or alter IPA.
"""
from __future__ import annotations


def build_ipa_trace(
    *,
    text,
    underlying_items,
    items,
    phonemic_layer,
    broad_layer,
    narrow_layer,
    ipa_level,
    soft_fallback_contexts,
    all_traces,
    narrow_reference_vowel_quality_by_hangul,
):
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
        quality_target = narrow_reference_vowel_quality_by_hangul.get(item.nucleus)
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
    return {
        "source_spans": source_spans,
        "boundaries": boundaries,
        "extended_variants": extended_variants,
        "extended_trace": extended_trace,
    }
