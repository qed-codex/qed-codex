"""Print approved local parity inputs and their native reference results."""
import json
import sys
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "tools"))
from informalizations import render_informalization
import yaml

source = "https://example.org/a/b/note.md"
samples = [
    ("Prose, **bold**, list\n\n1. one\n2. two\n\n> Quote\n\n# Heading", source),
    ("| A | B |\n|---|---|\n| $x$ | `$z$` |", source),
    (r"$$" + "\n" + r"\frac{\binom{n}{k}}{\sqrt{x}} + \operatorname N \mathbb{R}" + "\n$$", source),
    ("- Inline $x^2$\n\n> $y$\n\n```\n$x$\n```", source),
    ("[back](../ref#here) ![image](a.png) <button disabled>text</button>", source),
    (r"$\mathbb{\alpha}$", source), (r"$\right)$", source),
    ("CRLF\r\n\r\nUnicode ℝ — 漢字 & <mark>", source), ("a" * 255000, source),
]
# Include representative public original entries. Permission-only text stays with its ledger entry.
records = sorted(ROOT.glob("packages/*/informalizations/**/*.md"))
added = set()
for p in records:
    if len(added) >= 32:
        break
    parts = p.read_text().split("---\n", 2)
    if len(parts) != 3 or len(parts[2]) > 32000:
        continue
    meta = yaml.safe_load(parts[1])
    if meta["origin"] not in ("generated", "wrote") or meta["license"] != "CC-BY-4.0":
        continue
    key = (p.parts[-2], meta['writer'])
    if key in added:
        continue
    added.add(key)
    samples.append((parts[2], meta.get("source") or "https://github.com/qed-codex/qed-codex/blob/main/" + quote(p.relative_to(ROOT).as_posix())))
for body, source in samples:
    try:
        expected = {"html": render_informalization(body, source)}
    except ValueError as e:
        expected = {"error": str(e)}
    print(json.dumps(dict(body=body, source=source, expected=expected)))
