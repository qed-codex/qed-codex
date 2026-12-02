"""Unit tests for Dragoman round-trip origin rules and 2A/3A bundle import."""

import hashlib
import json
import sqlite3
import tempfile
import unittest
from pathlib import Path

from check_informalization_pr import InvalidInformalization, parse_note
import import_dragoman_bundle


class DragomanImportTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.root = Path(self.tmp.name)
        self.db_path = self.root / "test.sqlite3"
        with sqlite3.connect(self.db_path) as db:
            db.execute("CREATE TABLE modules (id INTEGER PRIMARY KEY, path TEXT NOT NULL, package TEXT NOT NULL)")
            db.execute("CREATE TABLE declarations (id INTEGER PRIMARY KEY, module INTEGER NOT NULL, name TEXT NOT NULL, package TEXT NOT NULL)")
            db.execute("INSERT INTO modules VALUES (1, 'src/ModA.lean', 'riemann-hypothesis')")
            db.execute("INSERT INTO declarations VALUES (10, 1, 'ModA.thm1', 'riemann-hypothesis')")
            db.execute("INSERT INTO declarations VALUES (11, 1, 'ModA.thm2', 'riemann-hypothesis')")
        self.proof_spec = {
            "packages": {
                "riemann-hypothesis": {
                    "commit": "4" * 40,
                    "sourceRoot": "src/",
                    "hasDeclarationIndex": True,
                }
            }
        }

    def tearDown(self):
        self.tmp.cleanup()

    def test_dragoman_roundtrip_requires_maintainer_and_valid_roundtrip_counts(self):
        rt = {
            "grader_revision": "4193f440a716e6c6",
            "rebuild_sha256": "a" * 64,
            "reformalizer": "deepseek/deepseek-v4.1-flash-1017",
            "total": 3,
            "undecided": 1,
            "verified": 2,
            "wrong": 0,
        }
        meta = {
            "module": "src/ModA.lean",
            "declarations": ["ModA.thm1", "ModA.thm2"],
            "author": "dial481",
            "writer": "claude-opus-5-5",
            "origin": "dragoman-roundtrip",
            "source_commit": "4" * 40,
            "license": "CC-BY-4.0",
            "roundtrip": rt,
        }
        raw = ("---\n" + json.dumps(meta) + "\n---\n# Setting\n\nProse with $x + y$.\n").encode("utf-8")
        # Public non-maintainer PRs cannot self-claim dragoman-roundtrip
        with self.assertRaisesRegex(InvalidInformalization, "maintainer"):
            parse_note(raw, maintainer=False)
        parsed = parse_note(raw, maintainer=True)
        self.assertEqual(parsed["kind"], "ai")
        self.assertEqual(parsed["roundtrip"]["verified"], 2)
        self.assertEqual(parsed["roundtrip"]["undecided"], 1)

        # Inconsistent counts (verified + undecided + wrong != total) must fail
        bad_rt = {**rt, "total": 99}
        bad_raw = ("---\n" + json.dumps({**meta, "roundtrip": bad_rt}) + "\n---\n# Setting\n\nProse.\n").encode("utf-8")
        with self.assertRaisesRegex(InvalidInformalization, "roundtrip"):
            parse_note(bad_raw, maintainer=True)

    def test_2a_and_3a_bundle_import_separates_undecided_and_human_reviews(self):
        bundle = self.root / "bundle"
        (bundle / "modules").mkdir(parents=True)
        md_bytes = b"# Setting\n\nSection D1 covers `ModA.thm1` and $a^2 + b^2$.\n"
        asha = hashlib.sha256(md_bytes).hexdigest()
        (bundle / "modules" / "ModA.md").write_bytes(md_bytes)
        (bundle / "modules" / "ModA.json").write_text(json.dumps({
            "origin": "dragoman-roundtrip",
            "license": "CC-BY-4.0",
            "project_commit": "4" * 40,
            "module": "ModA",
            "module_sha256": "b" * 64,
            "account_sha256": asha,
            "rebuild_sha256": "c" * 64,
            "grader_revision": "4193f440a716e6c6",
            "models": {
                "informalizer": "deepseek/deepseek-v4.1-flash-1017",
                "reformalizer": "deepseek/deepseek-v4.1-flash-1017",
            },
            "module_verified": False,
            "counts": {"verified": 1, "undecided": 1, "wrong": 0, "total": 2},
            "verified_declarations": [{"name": "ModA.thm1", "kind": "theorem"}],
            "undecided_declarations": [{"name": "ModA.thm2", "kind": "theorem"}],
            "wrong_declarations": [],
            "human_reviews": [],
        }), encoding="utf-8")
        (bundle / "batch.json").write_text(json.dumps({
            "origin": "dragoman-roundtrip",
            "project_commit": "4" * 40,
            "grader_revision": "4193f440a716e6c6",
            "modules": [{
                "module": "ModA",
                "account_path": "modules/ModA.md",
                "record_path": "modules/ModA.json",
            }],
        }), encoding="utf-8")

        pkgs_out = self.root / "packages"
        res_strict = import_dragoman_bundle.import_bundle(
            bundle, package="riemann-hypothesis", database=self.db_path,
            out_packages_dir=pkgs_out, only_fully_verified=True, proof_spec=self.proof_spec,
        )
        self.assertEqual(res_strict["written_count"], 0)
        self.assertEqual(res_strict["skipped_count"], 1)

        res_partial = import_dragoman_bundle.import_bundle(
            bundle, package="riemann-hypothesis", database=self.db_path,
            out_packages_dir=pkgs_out, only_fully_verified=False, proof_spec=self.proof_spec,
        )
        self.assertEqual(res_partial["written_count"], 1)
        note_file = Path(pkgs_out) / "riemann-hypothesis" / "informalizations" / "src/ModA.lean" / "dial481--deepseek-deepseek-v4-1-flash-1017.md"
        self.assertTrue(note_file.is_file())
        parsed = parse_note(note_file.read_bytes(), maintainer=True)
        self.assertEqual(parsed["declarations"], ["ModA.thm1"])  # 3A: ONLY correct declarations
        self.assertEqual(parsed["kind"], "ai")  # 2A: no human review -> kind='ai'
        self.assertEqual(parsed["roundtrip"]["undecided"], 1)


if __name__ == "__main__":
    unittest.main()
