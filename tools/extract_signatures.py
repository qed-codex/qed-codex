#!/usr/bin/env python3
"""Extract kernel-elaborated Lean 4 declaration signatures into deterministic JSONL.

Given a compiled Lean 4 project directory (--lean-root) and a set of target
declarations (from a QED Codex SQLite database via --db, or a JSONL/TSV file
via --targets), this helper runs a self-contained Lean 4 metaprogram under
`lake env lean --run` and writes `packages/<pkg>/signatures.jsonl` sorted by
`(module, name)`.
"""

from __future__ import annotations

import argparse
import json
import sqlite3
import subprocess
import sys
import tempfile
from collections import defaultdict
from pathlib import Path
from typing import Iterable


LEAN_EXTRACTOR_SOURCE = r'''import Lean

open Lean Meta PrettyPrinter

private def constKind : ConstantInfo → String
  | .axiomInfo _  => "axiom"
  | .defnInfo _   => "def"
  | .thmInfo _    => "theorem"
  | .opaqueInfo _ => "opaque"
  | .quotInfo _   => "quot"
  | .inductInfo _ => "inductive"
  | .ctorInfo _   => "constructor"
  | .recInfo _    => "recursor"

private def formatLevelParams (ps : List Name) : String :=
  if ps.isEmpty then ""
  else ".{" ++ ", ".intercalate (ps.map toString) ++ "}"

private def formatSignature (env : Environment) (declName : Name) : IO (Option String) := do
  let some ci := env.find? declName | return none
  let opts := Options.empty
    |>.setBool `pp.all false
    |>.setBool `pp.explicit false
    |>.setBool `pp.universes false
    |>.setBool `pp.proofs false
  let ctx : Core.Context := {
    fileName := "<extract_signatures>"
    fileMap := default
    options := opts
  }
  let state : Core.State := { env := env }
  let action : MetaM String := do
    let fmt ← ppExpr ci.type
    return fmt.pretty
  match ← (action.run'.run ctx state).toIO' with
  | .ok typeStr =>
    let header := s!"{constKind ci} {declName}{formatLevelParams ci.levelParams} :"
    return some s!"{header} {typeStr}"
  | .error _ =>
    return none

private structure ModuleBatch where
  module : String
  lean_module : String
  declarations : Array String
  deriving FromJson

private structure BatchManifest where
  modules : Array ModuleBatch
  deriving FromJson

private def parseName (s : String) : Name :=
  (s.splitOn ".").foldl (fun acc part => Name.str acc part) Name.anonymous

def main (args : List String) : IO Unit := do
  let some manifestPath := args.head?
    | throw <| IO.userError "Usage: extract_signatures.lean <manifest.json>"
  let raw ← IO.FS.readFile manifestPath
  let json ← IO.ofExcept (Json.parse raw)
  let manifest ← IO.ofExcept (fromJson? (α := BatchManifest) json)
  initSearchPath (← findSysroot)
  let imports := manifest.modules.map fun m => { module := parseName m.lean_module : Import }
  if imports.isEmpty then
    return
  let env ← importModules imports {} (trustLevel := 1024)
  for modEntry in manifest.modules do
    for declStr in modEntry.declarations do
      let declName := parseName declStr
      if let some sig ← formatSignature env declName then
        let obj := Json.mkObj [
          ("module", Json.str modEntry.module),
          ("name", Json.str declStr),
          ("signature", Json.str sig)
        ]
        IO.println obj.compress
'''


def build_lean_extractor_source() -> str:
    """Return the self-contained Lean 4 metaprogram source."""
    return LEAN_EXTRACTOR_SOURCE


def module_path_to_lean_name(module_path: str, source_root: str = "src/") -> str:
    """Convert a repository-relative Lean file path to a dotted Lean module name."""
    normalized = module_path.replace("\\", "/")
    if source_root and normalized.startswith(source_root):
        normalized = normalized[len(source_root):]
    if normalized.endswith(".lean"):
        normalized = normalized[:-len(".lean")]
    normalized = normalized.strip("/")
    if not normalized:
        raise ValueError(f"Cannot derive Lean module name from {module_path!r}")
    return normalized.replace("/", ".")


def load_targets_from_db(
    db_path: Path,
    package: str,
    modules: list[str] | None = None,
    decls: list[str] | None = None,
) -> dict[str, list[str]]:
    """Read target declarations grouped by module path from a QED Codex SQLite database."""
    module_filter = set(modules) if modules else None
    decl_filter = set(decls) if decls else None
    grouped: dict[str, list[str]] = defaultdict(list)
    with sqlite3.connect(f"{db_path.resolve().as_uri()}?mode=ro", uri=True) as db:
        rows = db.execute(
            """
            SELECT m.path, d.name
            FROM declarations d
            JOIN modules m ON m.id = d.module
            WHERE d.package = ?
            ORDER BY m.path, d.name
            """,
            (package,),
        )
        for mod_path, decl_name in rows:
            if module_filter is not None and mod_path not in module_filter:
                continue
            if decl_filter is not None and decl_name not in decl_filter:
                continue
            grouped[mod_path].append(decl_name)
    return dict(grouped)


def load_targets_from_file(targets_path: Path) -> dict[str, list[str]]:
    """Load target (module, name) pairs from a JSONL or two-column TSV file."""
    grouped: dict[str, set[str]] = defaultdict(set)
    with targets_path.open(encoding="utf-8") as handle:
        for lineno, raw in enumerate(handle, 1):
            line = raw.strip()
            if not line or line.startswith("#"):
                continue
            if line.startswith("{"):
                item = json.loads(line)
                mod_path = item.get("module")
                decl_name = item.get("name")
            else:
                parts = line.split("\t")
                if len(parts) < 2:
                    raise ValueError(f"Expected TSV or JSONL at {targets_path}:{lineno}")
                mod_path, decl_name = parts[0].strip(), parts[1].strip()
            if not isinstance(mod_path, str) or not mod_path or not isinstance(decl_name, str) or not decl_name:
                raise ValueError(f"Invalid target entry at {targets_path}:{lineno}")
            grouped[mod_path].add(decl_name)
    return {mod: sorted(names) for mod, names in sorted(grouped.items())}


def write_signatures_jsonl(records: Iterable[dict[str, str]], out_path: Path) -> int:
    """Validate, sort deterministically by (module, name), and write signatures.jsonl."""
    by_key: dict[tuple[str, str], str] = {}
    for row in records:
        module = row.get("module")
        name = row.get("name")
        signature = row.get("signature")
        if (
            not isinstance(module, str) or not module
            or not isinstance(name, str) or not name
            or not isinstance(signature, str) or not signature.strip()
        ):
            raise ValueError(f"Invalid signature record: {row!r}")
        key = (module, name)
        if key in by_key:
            raise ValueError(f"Duplicate signature record for {key}")
        by_key[key] = signature

    out_path.parent.mkdir(parents=True, exist_ok=True)
    lines = [
        json.dumps(
            {"module": module, "name": name, "signature": by_key[(module, name)]},
            ensure_ascii=False,
            separators=(",", ":"),
        )
        for module, name in sorted(by_key)
    ]
    out_path.write_text("".join(line + "\n" for line in lines), encoding="utf-8")
    return len(lines)


def extract_batch(
    lean_root: Path,
    batch: list[tuple[str, str, list[str]]],
    *,
    lake: str = "lake",
    timeout: int = 300,
) -> list[dict[str, str]]:
    """Run the Lean metaprogram for one batch of modules and return extracted records."""
    with tempfile.TemporaryDirectory() as tmp:
        tmp_dir = Path(tmp)
        script_path = tmp_dir / "extract_signatures.lean"
        manifest_path = tmp_dir / "manifest.json"
        script_path.write_text(build_lean_extractor_source(), encoding="utf-8")
        manifest = {
            "modules": [
                {"module": mod_path, "lean_module": lean_mod, "declarations": decls}
                for mod_path, lean_mod, decls in batch
            ]
        }
        manifest_path.write_text(json.dumps(manifest, ensure_ascii=False), encoding="utf-8")
        proc = subprocess.run(
            [lake, "env", "lean", "--run", str(script_path), str(manifest_path)],
            cwd=lean_root,
            capture_output=True,
            text=True,
            timeout=timeout,
            check=False,
        )
        if proc.returncode != 0:
            raise RuntimeError(
                f"Lean signature extraction failed (exit {proc.returncode}): {proc.stderr.strip()}"
            )
        results: list[dict[str, str]] = []
        for raw in proc.stdout.splitlines():
            line = raw.strip()
            if not line or not line.startswith("{"):
                continue
            item = json.loads(line)
            if {"module", "name", "signature"} <= item.keys():
                results.append(
                    {
                        "module": item["module"],
                        "name": item["name"],
                        "signature": item["signature"],
                    }
                )
        return results


def extract_signatures(
    lean_root: Path,
    targets_by_module: dict[str, list[str]],
    *,
    source_root: str = "src/",
    batch_size: int = 25,
    lake: str = "lake",
    timeout: int = 300,
) -> list[dict[str, str]]:
    """Extract signatures for all target modules in batches."""
    if batch_size < 1:
        raise ValueError("batch_size must be at least 1")
    ordered_items = [
        (mod_path, module_path_to_lean_name(mod_path, source_root), sorted(set(decls)))
        for mod_path, decls in sorted(targets_by_module.items())
        if decls
    ]
    all_records: list[dict[str, str]] = []
    for start in range(0, len(ordered_items), batch_size):
        batch = ordered_items[start : start + batch_size]
        all_records.extend(extract_batch(lean_root, batch, lake=lake, timeout=timeout))
    return all_records


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--lean-root",
        type=Path,
        required=True,
        help="Path to the compiled Lean 4 project directory.",
    )
    source_group = parser.add_mutually_exclusive_group(required=True)
    source_group.add_argument(
        "--db",
        type=Path,
        help="Path to a QED Codex SQLite database to read target declarations from.",
    )
    source_group.add_argument(
        "--targets",
        type=Path,
        help="Path to a JSONL or TSV file of target (module, name) pairs.",
    )
    parser.add_argument(
        "--package",
        default="riemann-hypothesis",
        help="Package name to query when reading targets from --db (default: riemann-hypothesis).",
    )
    parser.add_argument(
        "--source-root",
        default="src/",
        help="Leading source folder stripped when converting file paths to Lean module names (default: src/).",
    )
    parser.add_argument(
        "--module",
        action="append",
        dest="modules",
        help="Optional module path filter (may be repeated).",
    )
    parser.add_argument(
        "--decl",
        action="append",
        dest="decls",
        help="Optional declaration name filter (may be repeated).",
    )
    parser.add_argument(
        "--batch-size",
        type=int,
        default=25,
        help="Number of Lean modules to import per batch (default: 25).",
    )
    parser.add_argument(
        "--timeout",
        type=int,
        default=300,
        help="Timeout in seconds per Lean batch (default: 300).",
    )
    parser.add_argument(
        "--lake",
        default="lake",
        help="Path or name of the lake executable (default: lake).",
    )
    parser.add_argument(
        "--out",
        type=Path,
        required=True,
        help="Output path for deterministic signatures.jsonl.",
    )
    return parser


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    if args.db is not None:
        targets = load_targets_from_db(
            args.db, args.package, modules=args.modules, decls=args.decls
        )
    else:
        targets = load_targets_from_file(args.targets)
        if args.modules:
            allowed_mods = set(args.modules)
            targets = {m: ds for m, ds in targets.items() if m in allowed_mods}
        if args.decls:
            allowed_decls = set(args.decls)
            targets = {
                m: [d for d in ds if d in allowed_decls]
                for m, ds in targets.items()
            }
            targets = {m: ds for m, ds in targets.items() if ds}
    records = extract_signatures(
        args.lean_root,
        targets,
        source_root=args.source_root,
        batch_size=args.batch_size,
        lake=args.lake,
        timeout=args.timeout,
    )
    count = write_signatures_jsonl(records, args.out)
    print(f"Wrote {count} signatures to {args.out}", file=sys.stderr)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
