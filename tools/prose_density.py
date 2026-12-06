"""Compute a non-blocking prose-density percentage for contributed informalizations."""

import re

LOW_PROSE_DENSITY_THRESHOLD = 80

LEAN_TACTICS_CODE = frozenset({
    "simp", "rw", "exact", "apply", "intro", "rcases", "obtain", "ext",
    "refine", "aesop", "omega", "linarith", "norm_num", "ring", "field_simp",
    "funext", "congr",
})

# Tactic names that are unambiguous Lean identifiers even outside backticks.
LEAN_TACTICS_BARE = frozenset({
    "simp", "rw", "rcases", "aesop", "linarith", "norm_num", "field_simp",
    "funext", "congr",
})

COMMON_ABBREVIATIONS = frozenset({
    "e.g", "i.e", "a.e", "w.r.t", "s.t", "c.f",
})

MATH_STYLE_COMMANDS = frozenset({
    r"\mathbb", r"\mathcal", r"\mathfrak", r"\mathrm", r"\mathbf", r"\mathit",
    r"\mathsf", r"\operatorname", r"\text", r"\textbf", r"\textit",
    r"\left", r"\right", r"\big", r"\Big", r"\bigg", r"\Bigg",
    r"\displaystyle", r"\textstyle", r"\scriptstyle", r"\limits", r"\nolimits",
    r"\quad", r"\qquad",
})

_FENCED_CODE = re.compile(r"```[^\n]*\n[\s\S]*?```|~~~[^\n]*\n[\s\S]*?~~~")
_INLINE_CODE = re.compile(r"`([^`\n]+)`")
_BLOCK_MATH = re.compile(r"\$\$[\s\S]*?\$\$")
_INLINE_MATH = re.compile(r"(?<!\\)\$(?!\s)([^$\n]+?)(?<!\s)(?<!\\)\$")
_MD_LINK = re.compile(r"\[([^\]]+)\]\([^)]+\)")
_BARE_URL = re.compile(r"https?://\S+")
_HEADING = re.compile(r"(?m)^#{1,6}\s+")
_TOKEN_RE = re.compile(r"[A-Za-z_][A-Za-z0-9_']*(?:\.[A-Za-z_][A-Za-z0-9_']*)*")
_CAMEL_CASE = re.compile(r"[a-z][A-Z]")
_MATH_ATOM_RE = re.compile(r"\\[A-Za-z]+|[A-Za-z]+|[0-9]+")


def excluded_target_names(declarations):
    """Return qualified and suffix/short names for required target declarations."""
    excluded = set()
    for name in declarations or ():
        if not isinstance(name, str) or not name:
            continue
        parts = name.split(".")
        for i in range(len(parts)):
            excluded.add(".".join(parts[i:]))
    return excluded


def _is_bare_lean_identifier(token):
    if "." in token:
        return token.lower() not in COMMON_ABBREVIATIONS
    if "_" in token and len(token) > 1:
        return True
    if _CAMEL_CASE.search(token):
        return True
    return token in LEAN_TACTICS_BARE


def prose_density_counts(body, declarations=()):
    """Return (prose_tokens, lean_id_tokens) for a Markdown informalization body."""
    excluded = excluded_target_names(declarations)
    text = body or ""
    if text.startswith("---\n"):
        parts = text.split("---\n", 2)
        if len(parts) == 3:
            text = parts[2]
    text = _HEADING.sub("", text)
    text = _MD_LINK.sub(r"\1", text)
    text = _BARE_URL.sub(" ", text)

    prose_tokens = 0
    lean_tokens = 0

    def take_fenced(match):
        nonlocal lean_tokens
        lines = match.group(0).splitlines()[1:-1]
        for token in _TOKEN_RE.findall("\n".join(lines)):
            if token in excluded:
                continue
            if len(token) > 1:
                lean_tokens += 1
        return " "

    text = _FENCED_CODE.sub(take_fenced, text)

    def take_inline_code(match):
        nonlocal prose_tokens, lean_tokens
        for token in _TOKEN_RE.findall(match.group(1)):
            if token in excluded:
                continue
            if len(token) > 1 or token in LEAN_TACTICS_CODE:
                lean_tokens += 1
            else:
                prose_tokens += 1
        return " "

    text = _INLINE_CODE.sub(take_inline_code, text)

    def take_math(match):
        nonlocal prose_tokens
        for atom in _MATH_ATOM_RE.findall(match.group(0)):
            if atom not in MATH_STYLE_COMMANDS:
                prose_tokens += 1
        return " "

    text = _BLOCK_MATH.sub(take_math, text)
    text = _INLINE_MATH.sub(take_math, text)

    for token in _TOKEN_RE.findall(text):
        if token in excluded:
            continue
        if _is_bare_lean_identifier(token):
            lean_tokens += 1
        else:
            prose_tokens += 1

    return prose_tokens, lean_tokens


def compute_prose_density(body, declarations=()):
    """Return rounded prose density percentage in 0..100."""
    prose_tokens, lean_tokens = prose_density_counts(body, declarations)
    total = prose_tokens + lean_tokens
    if total == 0:
        return 100
    return round(100 * prose_tokens / total)
