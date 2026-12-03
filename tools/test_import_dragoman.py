"""Unit tests for Dragoman round-trip origin rules and 2A/3A bundle import."""

import hashlib
import json
import re
import sqlite3
import tempfile
import unittest
from pathlib import Path

import informalizations
import math_scan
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

        # 0/0 and zero-verified roundtrip records must fail
        for zero_rt in (
            {**rt, "total": 0, "verified": 0, "undecided": 0, "wrong": 0},
            {**rt, "total": 2, "verified": 0, "undecided": 2, "wrong": 0},
        ):
            zero_raw = ("---\n" + json.dumps({**meta, "roundtrip": zero_rt}) + "\n---\n# Setting\n\nProse.\n").encode("utf-8")
            with self.assertRaisesRegex(InvalidInformalization, "at least one declaration"):
                parse_note(zero_raw, maintainer=True)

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

    def _write_bundle(self, bundle, entries):
        (bundle / "modules").mkdir(parents=True, exist_ok=True)
        mods = []
        for idx, (mod_name, md_text, counts, verified_decls) in enumerate(entries):
            md_bytes = md_text.encode("utf-8")
            rec_name = f"mod_{idx}.json"
            md_name = f"mod_{idx}.md"
            (bundle / "modules" / md_name).write_bytes(md_bytes)
            (bundle / "modules" / rec_name).write_text(json.dumps({
                "origin": "dragoman-roundtrip",
                "license": "CC-BY-4.0",
                "project_commit": "4" * 40,
                "module": mod_name,
                "module_sha256": "b" * 64,
                "account_sha256": hashlib.sha256(md_bytes).hexdigest(),
                "rebuild_sha256": "c" * 64,
                "grader_revision": "4193f440a716e6c6",
                "models": {
                    "informalizer": "deepseek/deepseek-v4.1-flash-1017",
                    "reformalizer": "deepseek/deepseek-v4.1-flash-1017",
                },
                "module_verified": counts["verified"] == counts["total"] and counts["total"] > 0,
                "counts": counts,
                "verified_declarations": verified_decls,
                "undecided_declarations": [],
                "wrong_declarations": [],
                "human_reviews": [],
            }), encoding="utf-8")
            mods.append({"module": mod_name, "account_path": f"modules/{md_name}", "record_path": f"modules/{rec_name}"})
        (bundle / "batch.json").write_text(json.dumps({
            "origin": "dragoman-roundtrip",
            "project_commit": "4" * 40,
            "grader_revision": "4193f440a716e6c6",
            "modules": mods,
        }), encoding="utf-8")

    def test_0_0_and_unrenderable_or_math_scan_failures_are_skipped(self):
        bundle = self.root / "bundle_skip"
        self._write_bundle(bundle, [
            ("ModA", "## Setting\n\nEmpty module.\n", {"verified": 0, "undecided": 0, "wrong": 0, "total": 0}, []),
            ("ModA", "## Setting\n\nBad TeX \\(\\ker(art_i_Q)\\).\n", {"verified": 1, "undecided": 0, "wrong": 0, "total": 1}, [{"name": "ModA.thm1"}]),
            ("ModA", "## Setting\n\nBad mtext $\\text{bad\\_name}$.\n", {"verified": 1, "undecided": 0, "wrong": 0, "total": 1}, [{"name": "ModA.thm1"}]),
            ("ModA", "# Setting\n\nRaw TeX \\mathrm{foo} in prose.\n", {"verified": 1, "undecided": 0, "wrong": 0, "total": 1}, [{"name": "ModA.thm1"}]),
            ("ModA", "# Setting\n\n\\[\n`unmatched_backtick(x)\n\\]\n", {"verified": 1, "undecided": 0, "wrong": 0, "total": 1}, [{"name": "ModA.thm1"}]),
        ])
        pkgs_out = self.root / "packages_skip"
        res = import_dragoman_bundle.import_bundle(
            bundle, package="riemann-hypothesis", database=self.db_path,
            out_packages_dir=pkgs_out, proof_spec=self.proof_spec,
        )
        self.assertEqual(res["written_count"], 0)
        self.assertEqual([s["reason"] for s in res["skipped"]], [
            "zero_verified_declarations",
            "mathml_or_note_validation_failed",
            "mathml_or_note_validation_failed",
            "mathml_or_note_validation_failed",
            "mathml_or_note_validation_failed",
        ])

    def test_normalize_dragoman_markdown_and_rendered_mathml(self):
        bundle = self.root / "bundle_norm"
        md_text = (
            "## Setting\r\n\r\n"
            "Inline \\(x + y\\) and code `\\(keep_me\\)`.\r\n\r\n"
            "\\[\r\n"
            "\\begin{aligned}\r\n"
            "a &= b \\\\\r\n"
            "c &= \\operatorname{Measure.haarScalarFactor}(x)\r\n"
            "\\end{aligned}\r\n"
            "\\]\r\n\r\n"
            "\\[\r\n"
            "\\text{`Subgroup.zpowers c`} = 1 \\land `my_id` = 0\r\n"
            "\\]\r\n"
        )
        self._write_bundle(bundle, [
            ("ModA", md_text, {"verified": 1, "undecided": 0, "wrong": 0, "total": 1}, [{"name": "ModA.thm1"}]),
        ])
        pkgs_out = self.root / "packages_norm"
        res = import_dragoman_bundle.import_bundle(
            bundle, package="riemann-hypothesis", database=self.db_path,
            out_packages_dir=pkgs_out, proof_spec=self.proof_spec,
        )
        self.assertEqual(res["written_count"], 1)
        note_file = pkgs_out / "riemann-hypothesis" / "informalizations" / "src/ModA.lean" / "dial481--deepseek-deepseek-v4-1-flash-1017.md"
        _, _, body = note_file.read_text(encoding="utf-8").split("---\n", 2)
        self.assertTrue(body.lstrip().startswith("# Setting\n"))
        self.assertIn("$x + y$", body)
        self.assertIn("`\\(keep_me\\)`", body)
        self.assertIn("$$\n\\begin{aligned}", body)
        self.assertIn(r"\text{Subgroup.zpowers c} = 1 \land \mathrm{my\_id} = 0", body)

        html = informalizations.render_informalization(body, "https://example.org/note.md")
        self.assertIn("<code>\\(keep_me\\)</code>", html)
        prose_only = re.sub(r"<code\b[^>]*>.*?</code>", "", html, flags=re.S)
        prose_no_math = re.sub(r"<math\b[^>]*>.*?</math>", "", prose_only, flags=re.S)
        self.assertNotIn(r"\(", prose_only)
        self.assertNotIn(r"\[", prose_only)
        self.assertIsNone(re.search(r"\\[A-Za-z]+", prose_no_math))
        formulas = math_scan.FORMULA.findall(html)
        self.assertEqual(len(formulas), 3)
        for markup in formulas:
            self.assertNotIn("`", markup)
            self.assertEqual(math_scan.inspect(markup), ([], []))

    def test_bare_setting_heading_normalization(self):
        self.assertEqual(
            import_dragoman_bundle.normalize_dragoman_markdown("Setting\n\nBody.\n"),
            "# Setting\n\nBody.\n",
        )
        self.assertEqual(
            import_dragoman_bundle.normalize_dragoman_markdown("Setting. Ambient text.\n"),
            "# Setting\n\nAmbient text.\n",
        )



    def test_multi_writer_tier1_bundle_imports_distinct_notes_for_same_module(self):
        bundle = self.root / "bundle_multi"
        (bundle / "modules").mkdir(parents=True, exist_ok=True)
        mods = []
        for stem, writer, body in (
            ("ModA", "deepseek/deepseek-v4.1-flash-1017", "# Setting\n\nFirst model account for $x + 1$.\n"),
            ("ModA--claude-sonnet-5-5", "claude-sonnet-5-5", "# Setting\n\nSecond model account for $x + 1$.\n"),
        ):
            raw = body.encode("utf-8")
            (bundle / "modules" / f"{stem}.md").write_bytes(raw)
            (bundle / "modules" / f"{stem}.json").write_text(json.dumps({
                "origin": "dragoman-roundtrip",
                "license": "CC-BY-4.0",
                "project_commit": "4" * 40,
                "module": "ModA",
                "module_sha256": "b" * 64,
                "account_sha256": hashlib.sha256(raw).hexdigest(),
                "rebuild_sha256": "c" * 64,
                "grader_revision": "4193f440a716e6c6",
                "models": {
                    "informalizer": writer,
                    "reformalizer": "deepseek/deepseek-v4.1-flash-1017",
                },
                "module_verified": True,
                "counts": {"verified": 1, "undecided": 0, "wrong": 0, "total": 1},
                "verified_declarations": [{"name": "ModA.thm1"}],
                "undecided_declarations": [],
                "wrong_declarations": [],
                "human_reviews": [],
            }), encoding="utf-8")
            mods.append({
                "module": "ModA",
                "model": writer,
                "account_path": f"modules/{stem}.md",
                "record_path": f"modules/{stem}.json",
            })
        (bundle / "batch.json").write_text(json.dumps({
            "origin": "dragoman-roundtrip",
            "project_commit": "4" * 40,
            "grader_revision": "4193f440a716e6c6",
            "modules": mods,
        }), encoding="utf-8")
        pkgs_out = self.root / "packages_multi"
        res = import_dragoman_bundle.import_bundle(
            bundle, package="riemann-hypothesis", database=self.db_path,
            out_packages_dir=pkgs_out, proof_spec=self.proof_spec,
        )
        self.assertEqual(res["written_count"], 2)
        mod_dir = pkgs_out / "riemann-hypothesis" / "informalizations" / "src/ModA.lean"
        self.assertTrue((mod_dir / "dial481--deepseek-deepseek-v4-1-flash-1017.md").is_file())
        self.assertTrue((mod_dir / "dial481--claude-sonnet-5-5.md").is_file())


if __name__ == "__main__":
    unittest.main()
