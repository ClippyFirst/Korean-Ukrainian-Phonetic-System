"""Structural Hangul analysis and surface-form rendering.

This module owns the orthographic and phonological-structure boundary used by
both the public pipeline and its compatibility API.
"""

from .hangul import decompose_hangul, compose_hangul
from .phonology import parse_syllables, L_JAMO, V_JAMO, T_JAMO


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
