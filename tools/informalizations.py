"""Compile contributed Markdown into an inert HTML fragment with native MathML."""

import json
import re
import unicodedata
from functools import lru_cache
from html import escape, unescape
from html.parser import HTMLParser
from urllib.parse import urlsplit
from xml.etree import ElementTree

import mistune
import nh3
from latex2mathml import commands as latex_commands
from latex2mathml.converter import Converter
from latex2mathml.symbols_parser import convert_symbol
from mistune.plugins.math import math, math_in_list, math_in_quote


class InformalizationRenderer(mistune.HTMLRenderer):
    def inline_math(self, text):
        return render_math(text, "inline")

    def block_math(self, text):
        return render_math(text, "block") + "\n"

    def image(self, text, url, title=None):
        # Images would fetch an unreviewed asset on every visit. Keep the caption and link.
        return self.link(text or "Image", url, title)


# The Mathematical Alphanumeric Symbols block leaves holes for older letters in
# Letterlike Symbols. The UCD font decomposition gives the base (also for Greek
# variants and digits). Prefer the mathematical block when both blocks encode it.
@lru_cache(maxsize=1)
def mathematical_alphabets():
    styles = ("sans-serif-bold-italic", "sans-serif-italic", "bold-italic",
              "sans-serif-bold", "sans-serif", "bold-script", "bold-fraktur",
              "double-struck", "monospace", "fraktur", "script", "bold", "italic")
    prefixes = [(style.replace("-", " ").upper().replace("SANS SERIF", "SANS-SERIF")
                 .replace("DOUBLE STRUCK", "DOUBLE-STRUCK") + " ", style) for style in styles]
    table = {}
    for start, end in ((0x2100, 0x2150), (0x1D400, 0x1D800)):
        for cp in range(start, end):
            glyph = chr(cp)
            decomposition = unicodedata.decomposition(glyph).split()
            if len(decomposition) != 2 or decomposition[0] != "<font>":
                continue
            name = unicodedata.name(glyph).removeprefix("MATHEMATICAL ")
            name = name.replace("BLACK-LETTER ", "FRAKTUR ")
            # These five italic double-struck symbols are a separate alphabet.
            if name.startswith("DOUBLE-STRUCK ITALIC "):
                continue
            for prefix, style in prefixes:
                if name.startswith(prefix):
                    table[style, chr(int(decomposition[1], 16))] = glyph
                    break
    table.update({("bold-sans-serif", ch): glyph for (style, ch), glyph in table.items()
                  if style == "sans-serif-bold"})
    table["italic", "h"] = "ℎ"
    return table


def styled_text(variant, text):
    chars = []
    for char in text:
        glyph = mathematical_alphabets().get((variant, char))
        if glyph is None and char.isalpha():
            raise ValueError(f"No Unicode {variant} character for {char!r} (U+{ord(char):04X})")
        chars.append(glyph or char)
    return "".join(chars)


class MathConverter(Converter):
    def _convert_command(self, node, parent, font=None):
        if node.token == r"\binom" or (
            node.token in latex_commands.MATRICES and parent.tag in ("msub", "msup", "msubsup")
        ):
            # latex2mathml emits two fences and a body as siblings. Together
            # they are one operand when the construct carries a script.
            parent = ElementTree.SubElement(parent, "mrow")
        super()._convert_command(node, parent, font)


def render_math(text, display):
    try:
        return convert_math(text, display)
    except Exception as error:
        # Report the token Mistune actually rendered, including for errors raised
        # while serializing deeply nested MathML. Some TeX exceptions have no message.
        formula = text.replace("\r", r"\r").replace("\n", r"\n")
        reason = type(error).__name__
        if str(error):
            reason += f": {error}"
        raise ValueError(f"cannot render formula `{formula}` ({reason})") from error


_OPERATORNAME_CMD = re.compile(r"(?<!\\)((?:\\\\)*)(\\operatorname(?:withlimits|\*)?)(?![a-zA-Z])")


def rewrite_compound_operators(text):
    """Rewrite \\operatorname{...} with non-letter content so latex2mathml omits empty <mo/>."""
    parts = []
    pos = 0
    while True:
        match = _OPERATORNAME_CMD.search(text, pos)
        if not match:
            parts.append(text[pos:])
            break
        parts.append(text[pos:match.start()])
        parts.append(match.group(1))
        idx = match.end()
        while idx < len(text) and text[idx].isspace():
            idx += 1
        if idx < len(text) and text[idx] == "{":
            depth = 1
            end = idx + 1
            while end < len(text) and depth > 0:
                if text[end] == "\\" and end + 1 < len(text):
                    end += 2
                    continue
                if text[end] == "{":
                    depth += 1
                elif text[end] == "}":
                    depth -= 1
                end += 1
            if depth == 0:
                inner = rewrite_compound_operators(text[idx + 1:end - 1])
                if not re.fullmatch(r"[A-Za-z]+", inner):
                    parts.append(r"\mathop{\mathrm{" + inner + "}}")
                else:
                    parts.append(match.group(2) + "{" + inner + "}")
                pos = end
                continue
        parts.append(match.group(2))
        pos = match.end()
    return "".join(parts)


def convert_math(text, display):
    text = text.replace("\r\n", "\n").replace("\r", "\n")
    # Control-space (\<newline>) and line-break \\<newline> can emit literal '\\\n' tokens
    # unless normalized to a trailing space.
    text = re.sub(r"\\[ \t]*\n", r"\\ ", text)
    # The tokenizer accepts a braced operator name. TeX also accepts a single
    # letter as its argument, e.g. the norm operator in \operatorname N.
    text = re.sub(r"(?<!\\)((?:\\\\)*\\operatorname(?:withlimits|\*)?)(?![a-zA-Z])\s*([A-Za-z])",
                  r"\1{\2}", text)
    # latex2mathml parses a leading [...] after \begin{cases}/\begin{aligned} as a vertical
    # alignment option ([t]/[c]/[b]). Insert an empty group {} when '[' begins math content.
    text = re.sub(
        r"(\\begin\{(?:cases|aligned|alignedat|gathered)\}[ \t]*\n?[ \t]*)(?=\[(?![tcb]\s*\]))",
        r"\1{}",
        text,
    )
    text = rewrite_compound_operators(text)
    tree = MathConverter(display=display).convert_to_element(text)
    for elem in tree.iter():
        if elem.tag == "merror":
            raise ValueError("MathML conversion produced an merror")
        if elem.tag in ("msub", "msup", "msubsup") and len(elem) >= 1:
            base = elem[0]
            if base.tag == "mi" and not (base.text or "") and not len(base):
                base.tag = "mrow"
        if elem.tag == "mo" and len(elem):
            # An mo is a token and cannot contain presentation markup. Keep a
            # named operator as a single token, and a compound operator as a row.
            leaves = [n for n in elem.iter() if not len(n)]
            if all((n.tag == "mo" or n.tag == "mi" and n.get("mathvariant") == "normal")
                   and (n.text or "").isalpha() for n in leaves):
                elem.text = "".join(n.text for n in leaves)
                del elem[:]
            else:
                elem.tag = "mrow"
        if elem.text:
            # The converter stores numeric references as literal text in its tree.
            elem.text = unescape(elem.text)
            if elem.tag == "mtext" and "\\" in elem.text:
                # TeX control-space (\ ) inside \text{...} is an ordinary space.
                elem.text = re.sub(r"\\([ \xa0])", r"\1", elem.text)
            if elem.tag == "mo" and elem.get("minsize") and elem.text.startswith("\\"):
                symbol = convert_symbol(elem.text)
                if symbol:
                    elem.text = chr(int(symbol, 16))
            variant = elem.get("mathvariant")
            if variant and variant != "normal":
                elem.text = styled_text(variant, elem.text)
                del elem.attrib["mathvariant"]
    return ElementTree.tostring(tree, encoding="unicode", short_empty_elements=False)


_STASHED_BLOCK_PATTERN = r"^ {0,3}QEDGENBLOCKMATH(?P<stashed_block_idx>\d+)END[ \t]*(?:\n|$)"
_STASHED_INLINE_PATTERN = (
    r"QEDGENBLOCKMATH(?P<stashed_disp_idx>\d+)END|"
    r"QEDGENINLINEMATH(?P<stashed_inline_idx>\d+)END"
)


def _parse_stashed_block_math(block, m, state):
    tex = state.env["stashed_math"][int(m.group("stashed_block_idx"))]
    state.append_token({"type": "block_math", "raw": tex})
    return m.end()


def _parse_stashed_inline_math(inline, m, state):
    disp_idx = m.group("stashed_disp_idx")
    if disp_idx is not None:
        tex = state.env["stashed_math"][int(disp_idx)]
        state.append_token({"type": "block_math", "raw": tex})
        return m.end()
    tex = state.env["stashed_math"][int(m.group("stashed_inline_idx"))]
    state.append_token({"type": "inline_math", "raw": tex})
    return m.end()


def _stashed_math_plugin(md):
    md.block.register("stashed_block_math", _STASHED_BLOCK_PATTERN, _parse_stashed_block_math, before="list")
    md.block.insert_rule(md.block.block_quote_rules, "stashed_block_math", before="list")
    md.block.insert_rule(md.block.list_rules, "stashed_block_math", before="list")
    md.inline.register("stashed_inline_math", _STASHED_INLINE_PATTERN, _parse_stashed_inline_math, before="escape")


MARKDOWN = mistune.create_markdown(
    renderer=InformalizationRenderer(escape=True),
    plugins=["table", math, math_in_list, math_in_quote],
)

MARKDOWN_GENERATED = mistune.create_markdown(
    renderer=InformalizationRenderer(escape=True),
    plugins=["table", math, math_in_list, math_in_quote, _stashed_math_plugin],
)

_INLINE_DOLLAR = re.compile(r"\$(?!\$)(?!\s)(?:[^$\\\n]|\\.)+?\$(?!\d)")
_FENCE_OPEN = re.compile(r"^(?:[ \t]*>[ \t]?)* {0,3}(`{3,}|~{3,})")
_LIST_ITEM = re.compile(r"^(?:[ \t]*>[ \t]?)*[ \t]*(?:[-*+]|\d+[.)])[ \t]+")
_BQ_PREFIX = re.compile(r"^(?:[ \t]*>[ \t]?)+")
_BROKEN_DOLLAR_LINE = re.compile(r"(?m)^[ \t]*(?:[=-]+[ \t]*$|[-*+](?:[ \t]|$))")


def _stash_generated_math(text):
    """Extract \\(...\\), \\[...\\], and Mistune-breaking $$...$$ before Markdown parsing.

    Leaves fenced code blocks, top-level indented code blocks, inline code spans,
    Lean declaration marker tokens, and healthy $...$/$$...$$ untouched. Never
    matches a delimiter preceded by a backslash (such as \\\\[2ex] row spacing).
    """
    out = []
    stashed = []
    n = len(text)
    i = 0
    at_line_start = True
    prev_blank = True
    in_list = False
    in_fence = None
    in_indented_code = False

    while i < n:
        if at_line_start:
            line_end = text.find("\n", i)
            if line_end == -1:
                line_end = n
            line = text[i:line_end]
            step = line_end + (1 if line_end < n else 0)
            line_with_nl = text[i:step]

            if in_fence is not None:
                out.append(line_with_nl)
                stripped = _BQ_PREFIX.sub("", line).lstrip(" ")
                fch, flen = in_fence
                if stripped.startswith(fch * flen) and not stripped.lstrip(fch).strip():
                    in_fence = None
                i = step
                at_line_start = True
                prev_blank = False
                continue

            if in_indented_code:
                if not line.strip() or line.startswith("    ") or line.startswith("\t"):
                    out.append(line_with_nl)
                    i = step
                    at_line_start = True
                    continue
                in_indented_code = False

            if not line.strip():
                out.append(line_with_nl)
                i = step
                at_line_start = True
                prev_blank = True
                continue

            fm = _FENCE_OPEN.match(line)
            if fm:
                fence = fm.group(1)
                if fence[0] == "~" or "`" not in line[fm.end():]:
                    in_fence = (fence[0], len(fence))
                    out.append(line_with_nl)
                    i = step
                    at_line_start = True
                    prev_blank = False
                    continue

            if _LIST_ITEM.match(line):
                in_list = True
            elif not line[0].isspace() and not line.startswith(">"):
                in_list = False

            if prev_blank and not in_list and (line.startswith("    ") or line.startswith("\t")):
                in_indented_code = True
                out.append(line_with_nl)
                i = step
                at_line_start = True
                prev_blank = False
                continue

            prev_blank = False
            at_line_start = False

        ch = text[i]
        if ch == "\n":
            out.append("\n")
            i += 1
            at_line_start = True
            continue

        if ch == "`":
            j = i
            while j < n and text[j] == "`":
                j += 1
            ticks = j - i
            k = j
            found = -1
            while k < n:
                pos = text.find("`" * ticks, k)
                if pos == -1:
                    break
                before_ok = pos == 0 or text[pos - 1] != "`"
                after_ok = pos + ticks >= n or text[pos + ticks] != "`"
                if before_ok and after_ok:
                    found = pos + ticks
                    break
                k = pos + 1
            if found != -1:
                out.append(text[i:found])
                at_line_start = text[found - 1] == "\n"
                i = found
            else:
                out.append(text[i:j])
                i = j
            continue

        if ch == "$" and i + 1 < n and text[i + 1] == "$" and (i == 0 or text[i - 1] != "\\"):
            j = i + 2
            found = -1
            while j < n:
                if text[j] == "\\" and j + 1 < n:
                    j += 2
                    continue
                if text[j] == "$" and j + 1 < n and text[j + 1] == "$":
                    found = j + 2
                    break
                j += 1
            if found != -1:
                inner = text[i + 2:found - 2]
                # Rescue multi-line $$...$$ blocks that Mistune's block/paragraph parser breaks:
                # either a lone =/+/- line inside, or content on the opening $$ line with closing \n$$.
                if "\n" in inner and (
                    _BROKEN_DOLLAR_LINE.search(inner)
                    or (re.match(r"[ \t]*\S", inner) and re.search(r"\n[ \t]*$", inner))
                ):
                    clean_inner = re.sub(r"(?m)^[ \t]*>[ \t]?", "", inner)
                    idx = len(stashed)
                    stashed.append(clean_inner)
                    out.append(f"QEDGENBLOCKMATH{idx}END")
                    i = found
                    continue
                out.append(text[i:found])
                i = found
                continue

        if ch == "$" and (i == 0 or text[i - 1] != "\\"):
            dm = _INLINE_DOLLAR.match(text, i)
            if dm:
                out.append(dm.group(0))
                i = dm.end()
                continue

        if ch == "\\" and i + 1 < n and text[i + 1] in ("(", "[") and (i == 0 or text[i - 1] != "\\"):
            opener = text[i + 1]
            closer = ")" if opener == "(" else "]"
            kind = "INLINE" if opener == "(" else "BLOCK"
            j = i + 2
            found = -1
            while j < n:
                if text[j] == "\\" and j + 1 < n:
                    if text[j + 1] == closer:
                        found = j + 2
                        break
                    j += 2
                    continue
                j += 1
            if found != -1:
                inner = text[i + 2:found - 2]
                if kind == "BLOCK" and "\n" in inner:
                    inner = re.sub(r"(?m)^[ \t]*>[ \t]?", "", inner)
                idx = len(stashed)
                stashed.append(inner)
                out.append(f"QEDGEN{kind}MATH{idx}END")
                i = found
                continue

        out.append(ch)
        i += 1

    return "".join(out), stashed

PROSE_TAGS = set(
    "h1 h2 h3 h4 h5 h6 p em strong a blockquote ul ol li code pre hr br table thead tbody tr th td span".split()
)
MATH_TAGS = set(
    "math mrow mi mn mo mtext mspace ms mfrac msqrt mroot msup msub msubsup "
    "mover munder munderover mtable mtr mtd mstyle mphantom mpadded menclose "
    "mmultiscripts mprescripts none".split()
)
ATTRIBUTES = {
    "a": {"href", "title"}, "ol": {"start"}, "span": {"data-lean-decl"},
    "math": {"display"}, "mi": {"mathvariant"}, "mstyle": {"mathvariant", "displaystyle", "scriptlevel"},
    "mo": {"stretchy", "fence", "separator", "form", "minsize", "maxsize", "movablelimits", "largeop", "accent"},
    "mover": {"accent"}, "munder": {"accentunder"}, "munderover": {"accent", "accentunder"},
    "mspace": {"width", "height", "depth"}, "mtable": {"columnalign", "rowalign"},
    "mtd": {"columnalign", "columnspan", "rowspan"}, "mfrac": {"linethickness"},
    "menclose": {"notation"},
}


_LEAN_DECL_MARKER = re.compile(r'(?m)^<!--\s*lean:\s*([^\s<>"&]+)\s*-->[ \t]*\r?$')


def extract_lean_markers(body):
    """Return declaration names from standalone <!-- lean: ... --> markers in order."""
    return _LEAN_DECL_MARKER.findall(body)


def missing_signature_markers(body, expected_declarations):
    """Return sorted signature declarations missing from a marker-annotated informalization."""
    markers = extract_lean_markers(body)
    if not markers:
        return []
    expected = set(expected_declarations)
    if not expected:
        return []
    suffix_counts = {}
    suffix_target = {}
    for name in expected:
        parts = name.split(".")
        for idx in range(1, len(parts)):
            suffix = ".".join(parts[idx:])
            suffix_counts[suffix] = suffix_counts.get(suffix, 0) + 1
            suffix_target[suffix] = name
    covered = set()
    for raw in markers:
        name = raw.strip()
        if name in expected:
            covered.add(name)
        elif suffix_counts.get(name) == 1:
            covered.add(suffix_target[name])
    return sorted(expected - covered)


def check_marker_completeness(body, expected_declarations, *, module, note=None):
    """Raise ValueError if a marker-annotated page omits any declaration in signatures.jsonl."""
    missing = missing_signature_markers(body, expected_declarations)
    if missing:
        location = f"{note} ({module})" if note else module
        listed = ", ".join(missing)
        raise ValueError(
            f"Incomplete <!-- lean: ... --> markers in {location}: "
            f"missing {len(missing)} declaration(s) from signatures.jsonl: {listed}"
        )


def render_informalization(body, source_url, *, origin=None):
    """Resolve Markdown links where the informalization was written, then sanitize its HTML."""
    source = urlsplit(source_url)
    if source.scheme not in ("http", "https") or not source.hostname:
        raise ValueError("An informalization's source must be an absolute HTTP(S) URL")
    markers = []

    def _stash_marker(match):
        token = f"QEDLEANDECLMARKER{len(markers)}END"
        markers.append((token, match.group(1)))
        return f"\n\n{token}\n\n"

    marked_body = _LEAN_DECL_MARKER.sub(_stash_marker, body)
    if origin == "generated":
        stashed_body, stashed_math = _stash_generated_math(marked_body)
        if stashed_math:
            state = MARKDOWN_GENERATED.block.state_cls()
            state.env["stashed_math"] = stashed_math
            rendered, _ = MARKDOWN_GENERATED.parse(stashed_body, state)
        else:
            rendered = MARKDOWN(marked_body)
    else:
        rendered = MARKDOWN(marked_body)
    for token, decl_name in markers:
        rendered = rendered.replace(
            f"<p>{token}</p>",
            f'<span data-lean-decl="{escape(decl_name, quote=True)}"></span>',
        )
    cleaner = nh3.Cleaner(
        tags=PROSE_TAGS | MATH_TAGS,
        attributes=ATTRIBUTES,
        url_schemes={"https", "http"},
        url_relative=("rewrite_with_base", source_url),
    )
    return cleaner.clean(rendered)


_UNRENDERED_MATH = re.compile(r"\\[\(\)\[\]]|\\[A-Za-z]{2,}|\$")


class _VisibleProseExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self._skip = 0
        self.chunks = []

    def handle_starttag(self, tag, attrs):
        if tag in ("code", "pre", "math", "script", "style"):
            self._skip += 1

    def handle_endtag(self, tag):
        if tag in ("code", "pre", "math", "script", "style") and self._skip > 0:
            self._skip -= 1

    def handle_data(self, data):
        if self._skip == 0:
            self.chunks.append(data)


def find_unrendered_math(html):
    """Return (token, snippet) pairs for raw LaTeX delimiters, commands, or $ in visible prose."""
    parser = _VisibleProseExtractor()
    parser.feed(html)
    parser.close()
    visible = "".join(parser.chunks)
    hits = []
    for match in _UNRENDERED_MATH.finditer(visible):
        start = max(0, match.start() - 25)
        end = min(len(visible), match.end() + 35)
        snippet = visible[start:end].replace("\n", " ")
        hits.append((match.group(0), snippet))
    return hits


def check_no_unrendered_math(html, *, location=""):
    """Raise ValueError if rendered HTML shows raw LaTeX or stray $ outside code/math."""
    hits = find_unrendered_math(html)
    if hits:
        sample = "; ".join(f"{tok!r} in {snip!r}" for tok, snip in hits[:3])
        prefix = f"Unrendered LaTeX in {location}: " if location else "Unrendered LaTeX: "
        raise ValueError(f"{prefix}{len(hits)} hit(s) ({sample})")


def agreement_json(note, agreements, ledger_hashes):
    """Store agreement with identified versions of other informalizations of this module."""
    if not isinstance(agreements, dict):
        raise ValueError(f"agrees_with must map handle--writer-slug keys to SHA-256 digests in {note}")
    current = {}
    for author, digest in agreements.items():
        key = (note.parent, author)
        if author == note.stem:
            raise ValueError(f"Invalid agrees_with reference to {author!r} in {note}")
        if key in ledger_hashes and ledger_hashes[key] == digest:
            current[author] = digest
    return json.dumps(current, ensure_ascii=False, sort_keys=True, separators=(",", ":"))
