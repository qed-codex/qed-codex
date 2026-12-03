"""Import a Dragoman round-trip verification bundle (2A/3A) into a package ledger."""

import argparse
import hashlib
import json
import re
import sqlite3
import sys
from pathlib import Path
from unittest.mock import patch

import informalizations
import math_scan
from check_informalization_pr import InvalidInformalization, note_key, read_note
from source_registry import directory_proof


_SINGLE_LINE_CODE = re.compile(r"`+[^`\n]+?`+")
_TOKEN = re.compile(
    r"(?P<code>`+[^`\n]+?`+)"
    r"|(?:\\\\)+"
    r"|(?<!\\)\$\$(?P<dd>(?:\\\\|\\.|[^\\$])*?)\$\$"
    r"|\\\[(?P<br>(?:\\\\|\\.|[^\\])*?)\\\]"
    r"|\\\((?P<pr>(?:\\\\|\\.|[^\\])*?)\\\)",
    re.S,
)


def _clean_math_backticks(inner: str) -> str:
    """Convert backticked Lean identifiers inside math delimiters into TeX text/roman spans."""
    inner = re.sub(r"\\text\{`([^`\n]+)`\}", lambda m: r"\text{" + m.group(1) + "}", inner)
    return re.sub(
        r"`([^`\n]+)`",
        lambda m: r"\mathrm{" + re.sub(r"(?<!\\)_", r"\\_", m.group(1)) + "}",
        inner,
    )


def normalize_dragoman_markdown(text: str) -> str:
    """Normalize Dragoman account headings and LaTeX math delimiters for Mistune."""
    text = text.replace("\r\n", "\n").replace("\r", "\n")
    lines = text.split("\n")
    for idx, line in enumerate(lines):
        if line.strip():
            if re.match(r"^(?:#{2,6}\s+Setting|Setting\.?)\s*$", line):
                lines[idx] = "# Setting"
            else:
                lead = re.match(r"^Setting\.\s+(\S.*)$", line)
                if lead:
                    lines[idx] = "# Setting\n\n" + lead.group(1)
            break
    text = "\n".join(lines)

    def _replace_token(match):
        if match.group("code") is not None:
            return match.group("code")
        if match.group("dd") is not None:
            inner = match.group("dd")
            if "\n" in inner:
                return "\n\n$$\n" + inner.strip() + "\n$$\n\n"
            return match.group(0)
        if match.group("br") is not None:
            inner = _clean_math_backticks(match.group("br")).strip()
            return "\n\n$$\n" + inner + "\n$$\n\n"
        if match.group("pr") is not None:
            inner = _clean_math_backticks(match.group("pr"))
            inner = re.sub(r"\s*\n\s*", " ", inner.strip())
            return "$" + inner + "$"
        return match.group(0)

    normalized = _TOKEN.sub(_replace_token, text)
    return re.sub(r"\n{3,}", "\n\n", normalized)


def _validate_rendered_note(full_note, rel_note):
    """Run read_note plus strict MathML and unrendered-delimiter checks."""
    expressions = []
    orig_render_math = informalizations.render_math

    def capture(tex, display):
        expressions.append(tex)
        return orig_render_math(tex, display)

    with patch.object(informalizations, "render_math", capture):
        rendered = read_note(full_note, maintainer=True, path=Path("packages") / rel_note)

    stripped_md = _SINGLE_LINE_CODE.sub("", rendered.body)
    stripped_md = re.sub(r"(?<!\\)\$\$(?:\\\\|\\.|[^\\$])*?\$\$", "", stripped_md, flags=re.S)
    stripped_md = re.sub(r"(?<!\\)\$(?:\\\\|\\.|[^\\$\n])+?(?<!\\)\$", "", stripped_md)
    for delim in (r"\(", r"\)", r"\[", r"\]"):
        if delim in stripped_md:
            raise ValueError(f"Unrendered LaTeX delimiter {delim!r} remains in Markdown")

    prose_no_code = re.sub(r"<code\b[^>]*>.*?</code>", "", rendered.html, flags=re.S)
    prose_no_math = re.sub(r"<math\b[^>]*>.*?</math>", "", prose_no_code, flags=re.S)
    if r"\(" in prose_no_math or r"\[" in prose_no_math:
        raise ValueError("Unrendered LaTeX delimiters remain outside <code> tags")
    raw_tex = re.search(r"\\[A-Za-z]+", prose_no_math)
    if raw_tex:
        raise ValueError(f"Unrendered TeX command {raw_tex.group(0)!r} remains in HTML prose")

    formulas = math_scan.FORMULA.findall(rendered.html)
    if len(formulas) != len(expressions):
        raise ValueError(f"Rendered formula count mismatch ({len(formulas)} vs {len(expressions)})")
    for markup, tex in zip(formulas, expressions, strict=True):
        if "`" in markup:
            raise ValueError("Unescaped backtick inside rendered MathML")
        issues, nulls = math_scan.inspect(markup)
        wanted = re.findall(r"\\(left|right)\s*\.", tex)
        directions = ["prefix" if x == "left" else "postfix" for x in wanted]
        if nulls != directions:
            issues = [*issues, ("null-delimiter", "does not match source")]
        if issues:
            raise ValueError(f"MathML audit failed: {issues}")


def resolve_module_path(mod_name, spec, known_paths):
    rel = mod_name.replace(".", "/") + ".lean"
    candidates = []
    src_root = spec.get("sourceRoot", "")
    if src_root:
        candidates.append(src_root.rstrip("/") + "/" + rel)
    candidates.append(rel)
    for cand in candidates:
        if cand in known_paths:
            return cand
    raise ValueError(f"Cannot resolve Dragoman module {mod_name!r} in package paths")


def import_bundle(bundle_dir, *, package, database, out_packages_dir, author="dial481",
                  only_fully_verified=False, proof_spec=None):
    bundle_dir = Path(bundle_dir)
    out_packages_dir = Path(out_packages_dir)
    proof = proof_spec or directory_proof()
    if package not in proof["packages"]:
        raise ValueError(f"Unknown QED Codex package {package!r}")
    spec = proof["packages"][package]
    expected_commit = spec["commit"]

    batch = json.loads((bundle_dir / "batch.json").read_text(encoding="utf-8"))
    if batch.get("origin") != "dragoman-roundtrip":
        raise ValueError(f"Expected Dragoman bundle origin 'dragoman-roundtrip', got {batch.get('origin')!r}")
    if batch.get("project_commit") != expected_commit:
        raise ValueError(
            f"Bundle commit {batch.get('project_commit')!r} differs from {package} pin {expected_commit!r}"
        )

    has_decl_index = bool(spec.get("hasDeclarationIndex", True))
    with sqlite3.connect(Path(database).resolve().as_uri() + "?mode=ro", uri=True) as db:
        mod_ids = {
            path: mid
            for mid, path in db.execute("SELECT id, path FROM modules WHERE package=?", (package,))
        }
        indexed_decls_by_mid = {}
        if has_decl_index:
            for mid, dname in db.execute("SELECT module, name FROM declarations WHERE package=?", (package,)):
                indexed_decls_by_mid.setdefault(mid, set()).add(dname)

    written = []
    skipped = []
    for item in batch.get("modules", []):
        rec = json.loads((bundle_dir / item["record_path"]).read_text(encoding="utf-8"))
        md_bytes = (bundle_dir / item["account_path"]).read_bytes()
        if hashlib.sha256(md_bytes).hexdigest() != rec["account_sha256"]:
            raise ValueError(f"Account SHA-256 mismatch for {rec['module']}")
        counts = rec["counts"]
        if only_fully_verified and not rec.get("module_verified"):
            skipped.append({"module": rec["module"], "reason": "not_fully_verified"})
            continue
        if counts["total"] <= 0 or counts["verified"] <= 0:
            skipped.append({"module": rec["module"], "reason": "zero_verified_declarations"})
            continue

        mod_path = resolve_module_path(rec["module"], spec, mod_ids)
        mid = mod_ids[mod_path]
        writer = rec["models"]["informalizer"]
        if not writer or not isinstance(writer, str):
            raise ValueError(f"Missing informalizer model name in {rec['module']}")

        # Rule 2A: human prose review is optional and separate from kernel verification.
        reviews = rec.get("human_reviews") or []
        has_approved_review = any(isinstance(r, dict) and r.get("verdict") == "approved" for r in reviews)
        kind = "ai-reviewed-by-human" if has_approved_review else "ai"

        # Rule 3A: headline declarations list ONLY `correct` (verified) declarations;
        # `not_decided` (undecided) and `wrong` are recorded separately in `roundtrip`.
        verified_names = [d["name"] for d in rec.get("verified_declarations", [])]
        if has_decl_index:
            known_decls = indexed_decls_by_mid.get(mid, set())
            declarations = [n for n in verified_names if n in known_decls]
        else:
            declarations = []

        roundtrip_meta = {
            "grader_revision": rec["grader_revision"],
            "rebuild_sha256": rec["rebuild_sha256"],
            "reformalizer": rec["models"]["reformalizer"],
            "total": int(counts["total"]),
            "undecided": int(counts["undecided"]),
            "verified": int(counts["verified"]),
            "wrong": int(counts["wrong"]),
        }
        meta = {
            "module": mod_path,
            "declarations": declarations,
            "author": author,
            "writer": writer,
            "origin": "dragoman-roundtrip",
            "kind": kind,
            "source_commit": expected_commit,
            "license": "CC-BY-4.0",
            "roundtrip": roundtrip_meta,
        }
        front_lines = ["---"]
        for k, v in meta.items():
            front_lines.append(f"{k}: {json.dumps(v, ensure_ascii=False, sort_keys=True)}")
        front_lines.append("---")
        body_text = normalize_dragoman_markdown(md_bytes.decode("utf-8")).strip() + "\n"
        full_note = ("\n".join(front_lines) + "\n\n" + body_text).encode("utf-8")

        rel_note = Path(package) / "informalizations" / mod_path / (note_key(author, writer) + ".md")
        # Validate note structure, MathML rendering, and delimiter completeness before writing
        try:
            _validate_rendered_note(full_note, rel_note)
        except (InvalidInformalization, ValueError):
            skipped.append({"module": rec["module"], "reason": "mathml_or_note_validation_failed"})
            continue

        dest = out_packages_dir / rel_note
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_bytes(full_note)
        written.append({
            "module": mod_path,
            "note": str(Path("packages") / rel_note),
            "verified": counts["verified"],
            "undecided": counts["undecided"],
            "wrong": counts["wrong"],
            "total": counts["total"],
            "kind": kind,
        })

    return {
        "package": package,
        "source_commit": expected_commit,
        "grader_revision": batch.get("grader_revision"),
        "written_count": len(written),
        "skipped_count": len(skipped),
        "written": written,
        "skipped": skipped,
    }


def main(argv=None):
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("bundle", type=Path, help="Directory produced by 'dragoman export'")
    cli.add_argument("--package", default="riemann-hypothesis", help="Target QED Codex package key")
    cli.add_argument("--database", type=Path, default=Path("build/rh.sqlite3"))
    cli.add_argument("--packages-dir", type=Path, default=Path("packages"))
    cli.add_argument("--author", default="dial481", help="Submitting GitHub handle")
    cli.add_argument("--only-fully-verified", action="store_true")
    args = cli.parse_args(argv)
    summary = import_bundle(
        args.bundle,
        package=args.package,
        database=args.database,
        out_packages_dir=args.packages_dir,
        author=args.author,
        only_fully_verified=args.only_fully_verified,
    )
    print(json.dumps(summary, indent=2, sort_keys=True))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
