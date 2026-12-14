"""Diagnostics for morphophonological contexts without an exact rule license."""

from __future__ import annotations

from .lexical_pronunciations import LEXICAL_PRONUNCIATIONS


def _unlicensed_ambiguous_pronunciation_contexts(traces, final_items, *, lexicon=None):
    """Find withheld morphophonological contexts before they become definitive IPA.

    Exact source-backed lexical entries resolve their own full-word pronunciation.
    For unlicensed contexts, keep diagnostic IPA inspectable but prevent target
    rendering from treating that guessed path as a validated pronunciation.
    """
    lexicon = LEXICAL_PRONUNCIATIONS if lexicon is None else lexicon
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

