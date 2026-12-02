"""Unit tests for the pinned RH Lean Explorer module link join."""

import hashlib
import json
import sqlite3
import tempfile
import unittest
from pathlib import Path

import soumya_links


def _write_fixture(root: Path, files, *, source_commit="40e56bab"):
    c_payload = {
        "cluster": "k0677",
        "source_commit": source_commit,
        "files": files,
    }
    raw = json.dumps(c_payload).encode("utf-8")
    (root / "k0677.json").write_bytes(raw)
    (root / "index.json").write_text(
        json.dumps({"source_commit": source_commit, "clusters": [{"id": "k0677"}]}),
        encoding="utf-8",
    )
    digest = hashlib.sha256(b"k0677\0" + hashlib.sha256(raw).digest()).hexdigest()
    return digest


class SoumyaLinksTests(unittest.TestCase):
    def setUp(self):
        self.db = sqlite3.connect(":memory:")
        self.db.execute("CREATE TABLE modules (path TEXT NOT NULL, package TEXT NOT NULL)")
        self.db.executemany(
            "INSERT INTO modules VALUES (?, 'riemann-hypothesis')",
            [("src/Main.lean",), ("src/Formalism/SatakeDualWeyl/Statement.lean",)],
        )

    def tearDown(self):
        self.db.close()

    def test_joins_dotted_modules_and_strips_trailing_period(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            sha = _write_fixture(
                root,
                [
                    {
                        "module": "Formalism.SatakeDualWeyl.Statement",
                        "page": "https://riemannhypothesissolved.com/cluster/k0677-main/lean/#Statement",
                        "line": "States the dual Weyl identity.",
                    },
                    {
                        "module": "Main",
                        "page": "https://riemannhypothesissolved.com/cluster/k0677-main/lean/#Main",
                        "line": "Collects the five headline theorems.",
                    },
                ],
            )
            rows = soumya_links.audit(root, self.db, expected_sha=sha)
            self.assertEqual(
                rows,
                [
                    (
                        "k0677",
                        "src/Formalism/SatakeDualWeyl/Statement.lean",
                        "https://riemannhypothesissolved.com/cluster/k0677-main/lean/#Statement",
                        "States the dual Weyl identity",
                    ),
                    (
                        "k0677",
                        "src/Main.lean",
                        "https://riemannhypothesissolved.com/cluster/k0677-main/lean/#Main",
                        "Collects the five headline theorems",
                    ),
                ],
            )

    def test_rejects_digest_mismatch_unknown_module_or_unanchored_url(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            sha = _write_fixture(
                root,
                [
                    {
                        "module": "Main",
                        "page": "https://riemannhypothesissolved.com/cluster/k0677-main/lean/#Main",
                        "line": "Main file.",
                    }
                ],
            )
            with self.assertRaisesRegex(ValueError, "digest mismatch"):
                soumya_links.audit(root, self.db, expected_sha="0" * 64)

            sha_unknown = _write_fixture(
                root,
                [
                    {
                        "module": "Missing.Module",
                        "page": "https://riemannhypothesissolved.com/cluster/k0677-main/lean/#Missing",
                        "line": "Missing.",
                    }
                ],
            )
            with self.assertRaisesRegex(ValueError, "unknown RH module"):
                soumya_links.audit(root, self.db, expected_sha=sha_unknown)

            sha_no_frag = _write_fixture(
                root,
                [
                    {
                        "module": "Main",
                        "page": "https://riemannhypothesissolved.com/cluster/k0677-main/lean/",
                        "line": "No fragment.",
                    }
                ],
            )
            with self.assertRaisesRegex(ValueError, "Unexpected RH Lean Explorer page URL"):
                soumya_links.audit(root, self.db, expected_sha=sha_no_frag)
            self.assertEqual(len(sha), 64)


if __name__ == "__main__":
    unittest.main()
