"""Unit tests for Lean signature extraction and database loading."""

import json
import sqlite3
import tempfile
import unittest
from pathlib import Path

from build import apply_signatures, load_signatures
from extract_signatures import (
    build_lean_extractor_source,
    load_targets_from_db,
    load_targets_from_file,
    module_path_to_lean_name,
    write_signatures_jsonl,
)
from fixtures import bind_numbered, parameters
from verify import query_plans


class SignatureExtractionTests(unittest.TestCase):
    def test_module_path_to_lean_name(self):
        self.assertEqual(
            module_path_to_lean_name("src/Foo/Bar/Baz.lean"),
            "Foo.Bar.Baz",
        )
        self.assertEqual(
            module_path_to_lean_name("Zeta23/Main.lean", source_root=""),
            "Zeta23.Main",
        )
        with self.assertRaises(ValueError):
            module_path_to_lean_name("src/.lean")

    def test_write_signatures_jsonl_is_deterministic_and_validated(self):
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp) / "packages" / "demo" / "signatures.jsonl"
            records = [
                {"module": "src/B.lean", "name": "B.z", "signature": "theorem B.z : True"},
                {"module": "src/A.lean", "name": "A.y", "signature": "def A.y : ℕ"},
                {"module": "src/A.lean", "name": "A.x", "signature": "theorem A.x : ∀ n, n = n"},
            ]
            count = write_signatures_jsonl(records, out)
            self.assertEqual(count, 3)
            lines = out.read_text(encoding="utf-8").splitlines()
            parsed = [json.loads(line) for line in lines]
            self.assertEqual(
                [(r["module"], r["name"]) for r in parsed],
                [("src/A.lean", "A.x"), ("src/A.lean", "A.y"), ("src/B.lean", "B.z")],
            )
            self.assertIn("∀ n, n = n", lines[0])

            with self.assertRaises(ValueError):
                write_signatures_jsonl(
                    [
                        {"module": "src/A.lean", "name": "A.x", "signature": "def A.x : Nat"},
                        {"module": "src/A.lean", "name": "A.x", "signature": "def A.x : Nat"},
                    ],
                    out,
                )

            with self.assertRaises(ValueError):
                write_signatures_jsonl(
                    [{"module": "src/A.lean", "name": "A.x", "signature": "   "}],
                    out,
                )

    def test_load_targets_from_db_and_file(self):
        with tempfile.TemporaryDirectory() as tmp:
            tmp_dir = Path(tmp)
            db_path = tmp_dir / "test.sqlite3"
            with sqlite3.connect(db_path) as db:
                db.executescript(Path("tools/schema.sql").read_text(encoding="utf-8"))
                db.execute(
                    "INSERT INTO modules(id,path,project,package) VALUES(1,'src/A.lean',1,'pkg1')"
                )
                db.execute(
                    "INSERT INTO modules(id,path,project,package) VALUES(2,'src/B.lean',1,'pkg2')"
                )
                db.execute(
                    "INSERT INTO declarations(id,module,name,kind,kernel_mask,package) "
                    "VALUES(1,1,'A.t1','theorem',1,'pkg1')"
                )
                db.execute(
                    "INSERT INTO declarations(id,module,name,kind,kernel_mask,package) "
                    "VALUES(2,1,'A.t2','def',0,'pkg1')"
                )
                db.execute(
                    "INSERT INTO declarations(id,module,name,kind,kernel_mask,package) "
                    "VALUES(3,2,'B.t1','theorem',1,'pkg2')"
                )
            self.assertEqual(
                load_targets_from_db(db_path, "pkg1"),
                {"src/A.lean": ["A.t1", "A.t2"]},
            )
            self.assertEqual(
                load_targets_from_db(db_path, "pkg1", decls=["A.t2"]),
                {"src/A.lean": ["A.t2"]},
            )

            targets_file = tmp_dir / "targets.jsonl"
            targets_file.write_text(
                '{"module":"src/B.lean","name":"B.b"}\n'
                'src/A.lean\tA.a\n',
                encoding="utf-8",
            )
            self.assertEqual(
                load_targets_from_file(targets_file),
                {"src/A.lean": ["A.a"], "src/B.lean": ["B.b"]},
            )

    def test_lean_extractor_source_is_self_contained(self):
        src = build_lean_extractor_source()
        self.assertIn("import Lean", src)
        self.assertIn("importModules", src)
        self.assertIn("ppExpr", src)


class SignatureBuildTests(unittest.TestCase):
    def test_load_and_apply_signatures_populates_matching_rows_only(self):
        with tempfile.TemporaryDirectory() as tmp:
            pkg_root = Path(tmp) / "packages"
            self.assertEqual(load_signatures(pkg_root), {})

            write_signatures_jsonl(
                [
                    {
                        "module": "src/Demo.lean",
                        "name": "Demo.thm1",
                        "signature": "theorem Demo.thm1 : True",
                    }
                ],
                pkg_root / "pkg-a" / "signatures.jsonl",
            )
            write_signatures_jsonl(
                [
                    {
                        "module": "src/Demo.lean",
                        "name": "Demo.thm1",
                        "signature": "theorem Demo.thm1 : 1 = 1",
                    }
                ],
                pkg_root / "pkg-b" / "signatures.jsonl",
            )

            loaded = load_signatures(pkg_root)
            self.assertEqual(
                loaded,
                {
                    ("pkg-a", "src/Demo.lean", "Demo.thm1"): "theorem Demo.thm1 : True",
                    ("pkg-b", "src/Demo.lean", "Demo.thm1"): "theorem Demo.thm1 : 1 = 1",
                },
            )

            queries = json.loads(Path("site/queries.json").read_text(encoding="utf-8"))
            with sqlite3.connect(":memory:") as db:
                db.executescript(Path("tools/schema.sql").read_text(encoding="utf-8"))
                db.executescript(
                    """
                    CREATE INDEX decl_by_module ON declarations(module,start);
                    CREATE INDEX trace_by_decl ON trace(declaration) WHERE declaration IS NOT NULL;
                    CREATE INDEX imports_by_dependency ON imports(dependency);
                    CREATE INDEX disputes_by_module ON disputes(module);
                    """
                )
                db.execute(
                    "INSERT INTO modules(id,path,project,package) VALUES(1,'src/Demo.lean',1,'pkg-a')"
                )
                db.execute(
                    "INSERT INTO modules(id,path,project,package) VALUES(2,'src/Demo.lean',1,'pkg-b')"
                )
                db.execute(
                    "INSERT INTO declarations VALUES(1,1,'Demo.thm1',1,5,'theorem',1,'pkg-a',NULL)"
                )
                db.execute(
                    "INSERT INTO declarations VALUES(2,1,'Demo.thm2',6,9,'def',0,'pkg-a',NULL)"
                )
                db.execute(
                    "INSERT INTO declarations VALUES(3,2,'Demo.thm1',1,5,'theorem',1,'pkg-b',NULL)"
                )
                db.executemany(
                    "INSERT INTO shortnames VALUES(?,?,?,?,?)",
                    [
                        ("demo", "Demo", "module", 1, "pkg-a"),
                        ("thm1", "Demo.thm1", "declaration", 1, "pkg-a"),
                        ("thm1", "Demo.thm1", "declaration", 3, "pkg-b"),
                    ],
                )

                updated = apply_signatures(db, loaded)
                self.assertEqual(updated, 2)

                rows = db.execute(
                    "SELECT id, signature FROM declarations ORDER BY id"
                ).fetchall()
                self.assertEqual(
                    rows,
                    [
                        (1, "theorem Demo.thm1 : True"),
                        (2, None),
                        (3, "theorem Demo.thm1 : 1 = 1"),
                    ],
                )

                # Verify site/queries.json returns signature on module and declaration queries.
                mod_args = parameters("module", "src/Demo.lean", 0, "pkg-a", "src/")
                members = db.execute(
                    *bind_numbered(queries["module"]["members"], mod_args)
                ).fetchall()
                self.assertEqual(
                    members,
                    [("Demo.thm1", "theorem Demo.thm1 : True"), ("Demo.thm2", None)],
                )

                decl_args = parameters("declaration", "Demo.thm1", 0, "pkg-a")
                decl_rows = db.execute(
                    *bind_numbered(queries["declaration"]["declarations"], decl_args)
                ).fetchall()
                self.assertEqual(decl_rows[0][-1], "theorem Demo.thm1 : True")

                head_rows = db.execute(
                    *bind_numbered(queries["declarationHead"]["declarations"], decl_args)
                ).fetchall()
                self.assertEqual(head_rows[0][-1], "theorem Demo.thm1 : True")

                db.execute(
                    "INSERT INTO signatures(module,name,signature) VALUES(1,'Demo.thm1','theorem Demo.thm1 : True')"
                )
                sig_rows = db.execute(
                    *bind_numbered(queries["module"]["signatures"], mod_args)
                ).fetchall()
                self.assertEqual(sig_rows, [("Demo.thm1", "theorem Demo.thm1 : True")])

                plans = query_plans(db, queries, 0)
                self.assertIn("module.members", plans)
                self.assertIn("module.signatures", plans)
                self.assertIn("declaration.declarations", plans)
                self.assertIn("declarationHead.declarations", plans)

    def test_load_signatures_rejects_duplicates(self):
        with tempfile.TemporaryDirectory() as tmp:
            pkg_root = Path(tmp) / "packages"
            sig_file = pkg_root / "pkg-a" / "signatures.jsonl"
            sig_file.parent.mkdir(parents=True)
            sig_file.write_text(
                '{"module":"src/A.lean","name":"A.x","signature":"def A.x : Nat"}\n'
                '{"module":"src/A.lean","name":"A.x","signature":"def A.x : Nat"}\n',
                encoding="utf-8",
            )
            with self.assertRaises(ValueError):
                load_signatures(pkg_root)


if __name__ == "__main__":
    unittest.main()
