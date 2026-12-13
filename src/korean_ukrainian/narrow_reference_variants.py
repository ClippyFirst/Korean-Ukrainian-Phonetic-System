"""Narrow IPA reference-variant generation with source-nucleus conditioning."""

import json
import re
import unicodedata

from .ipa import generate_vowel_variants, NARROW_REFERENCE_VOWEL_QUALITY_BY_HANGUL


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
