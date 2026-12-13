"""Typed, low-confidence fallback construction for unresolved Soft-mode spans."""

from __future__ import annotations

from .ipa import realize_syllables, render_syllable_sequence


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
