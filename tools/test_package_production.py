import subprocess
import tempfile
import unittest
from pathlib import Path
from unittest import mock

import package as pkg
from agent_files import resolve_ledger_revision, verify_ledger_revision_pushed

REPO_URL = "https://github.com/qed-codex/qed-codex"


def _git(cwd, *args):
    return subprocess.check_output(
        ["git", *args],
        cwd=cwd,
        text=True,
        stderr=subprocess.DEVNULL,
        env={
            "GIT_AUTHOR_NAME": "dial481",
            "GIT_AUTHOR_EMAIL": "248182468+dial481@users.noreply.github.com",
            "GIT_COMMITTER_NAME": "dial481",
            "GIT_COMMITTER_EMAIL": "248182468+dial481@users.noreply.github.com",
            "PATH": "/usr/bin:/bin",
        },
    ).strip()


def _init_repo(root, remote_name="public", branch="main"):
    remote = root / "remote.git"
    work = root / "work"
    _git(root, "init", "--bare", str(remote))
    _git(root, "init", "-b", branch, str(work))
    _git(work, "remote", "add", remote_name, str(remote))
    (work / "packages" / "demo").mkdir(parents=True)
    (work / "packages" / "demo" / "note.md").write_text("initial\n", encoding="utf-8")
    _git(work, "add", "packages/demo/note.md")
    _git(work, "commit", "-m", "Initial ledger note")
    _git(work, "push", "-u", remote_name, branch)
    return work, remote


class ProductionPackagingTests(unittest.TestCase):
    def test_pushed_ledger_commit_passes_and_unpushed_fails_closed(self):
        with tempfile.TemporaryDirectory() as tmp:
            work, _ = _init_repo(Path(tmp), remote_name="public", branch="main")
            revision, drafts = resolve_ledger_revision(cwd=work)
            self.assertEqual(drafts, set())
            matched_ref = verify_ledger_revision_pushed(revision, REPO_URL, drafts, cwd=work)
            self.assertEqual(matched_ref, "refs/remotes/public/main")

            # Add an unpushed commit touching packages/
            (work / "packages" / "demo" / "note.md").write_text("updated\n", encoding="utf-8")
            _git(work, "add", "packages/demo/note.md")
            _git(work, "commit", "-m", "Unpushed ledger edit")
            unpushed_rev, drafts = resolve_ledger_revision(cwd=work)
            self.assertNotEqual(unpushed_rev, revision)
            with self.assertRaisesRegex(ValueError, "--allow-unpushed-ledger-commit"):
                verify_ledger_revision_pushed(unpushed_rev, REPO_URL, drafts, cwd=work)

            # After pushing to public/main, verification succeeds again
            _git(work, "push", "public", "main")
            self.assertEqual(
                verify_ledger_revision_pushed(unpushed_rev, REPO_URL, drafts, cwd=work),
                "refs/remotes/public/main",
            )

    def test_uncommitted_packages_draft_fails_closed(self):
        with tempfile.TemporaryDirectory() as tmp:
            work, _ = _init_repo(Path(tmp), remote_name="public", branch="main")
            (work / "packages" / "demo" / "draft.md").write_text("draft\n", encoding="utf-8")
            revision, drafts = resolve_ledger_revision(cwd=work)
            self.assertEqual(drafts, {"packages/demo/draft.md"})
            with self.assertRaisesRegex(ValueError, "uncommitted changes under packages/"):
                verify_ledger_revision_pushed(revision, REPO_URL, drafts, cwd=work)

    def test_fallback_to_origin_public_main_when_public_remote_absent(self):
        with tempfile.TemporaryDirectory() as tmp:
            work, _ = _init_repo(Path(tmp), remote_name="origin", branch="public-main")
            revision, drafts = resolve_ledger_revision(cwd=work)
            self.assertEqual(
                verify_ledger_revision_pushed(revision, REPO_URL, drafts, cwd=work),
                "refs/remotes/origin/public-main",
            )

            (work / "packages" / "demo" / "note.md").write_text("local only\n", encoding="utf-8")
            _git(work, "add", "packages/demo/note.md")
            _git(work, "commit", "-m", "Local ledger commit")
            unpushed_rev, drafts = resolve_ledger_revision(cwd=work)
            with self.assertRaisesRegex(ValueError, "refs/remotes/origin/public-main"):
                verify_ledger_revision_pushed(unpushed_rev, REPO_URL, drafts, cwd=work)

    def test_missing_public_remote_refs_fails_closed(self):
        with tempfile.TemporaryDirectory() as tmp:
            work = Path(tmp) / "standalone"
            _git(Path(tmp), "init", "-b", "main", str(work))
            (work / "packages" / "demo").mkdir(parents=True)
            (work / "packages" / "demo" / "note.md").write_text("standalone\n", encoding="utf-8")
            _git(work, "add", "packages/demo/note.md")
            _git(work, "commit", "-m", "Standalone ledger commit")
            revision, drafts = resolve_ledger_revision(cwd=work)
            with self.assertRaisesRegex(ValueError, "no public remote ref"):
                verify_ledger_revision_pushed(revision, REPO_URL, drafts, cwd=work)

    def test_package_enforces_pushed_commit_in_production_and_skips_with_opt_out_or_preview(self):
        with tempfile.TemporaryDirectory() as tmp:
            fake_db = Path(tmp) / "fake.sqlite3"
            out = Path(tmp) / "out"
            with mock.patch.object(pkg, "resolve_ledger_revision", return_value=("deadbeef" * 5, set())), \
                 mock.patch.object(pkg, "verify_ledger_revision_pushed", side_effect=ValueError("unpushed")) as check:
                # Production (base_url set, opt-out False) fails closed before opening DB
                with self.assertRaisesRegex(ValueError, "unpushed"):
                    pkg.package(fake_db, out, base_url="https://qedcodex.org")
                check.assert_called_once()

                # With allow_unpushed_ledger_commit=True, check is bypassed (fails later on missing DB)
                check.reset_mock()
                with self.assertRaises(Exception) as ctx:
                    pkg.package(fake_db, out, base_url="https://qedcodex.org", allow_unpushed_ledger_commit=True)
                self.assertNotIn("unpushed", str(ctx.exception))
                check.assert_not_called()

                # Preview mode (base_url=None) bypasses check (fails later on missing DB)
                with self.assertRaises(Exception) as ctx:
                    pkg.package(fake_db, out, base_url=None, preview_probe=True)
                self.assertNotIn("unpushed", str(ctx.exception))
                check.assert_not_called()

    def test_headers_include_hsts_without_preload(self):
        prod_headers = pkg.build_headers()
        self.assertIn("  Strict-Transport-Security: max-age=31536000; includeSubDomains\n", prod_headers)
        self.assertNotIn("preload", prod_headers)
        self.assertNotIn("/probe", prod_headers)

        preview_headers = pkg.build_headers(preview_probe=True)
        self.assertIn("  Strict-Transport-Security: max-age=31536000; includeSubDomains\n", preview_headers)
        self.assertIn("/probe\n  X-Robots-Tag: noindex\n", preview_headers)
        self.assertIn("/probe.html\n  X-Robots-Tag: noindex\n", preview_headers)


if __name__ == "__main__":
    unittest.main()
