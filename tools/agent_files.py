"""Write the static reading guide and ledger index alongside the pre-rendered pages."""

import hashlib
import json
import os
import subprocess
from pathlib import Path
from urllib.parse import quote, urlsplit

from check_informalization_pr import note_key


def _normalize_git_url(url):
    text = url.strip().rstrip("/")
    if text.endswith(".git"):
        text = text[:-4]
    if text.startswith("git@") and ":" in text:
        host, path = text[4:].split(":", 1)
        return f"{host.lower()}/{path.lstrip('/')}"
    parsed = urlsplit(text)
    if parsed.hostname:
        return f"{parsed.hostname.lower()}/{parsed.path.lstrip('/')}"
    return text.lower()


def resolve_ledger_revision(ledger=Path("packages"), *, cwd=None):
    # A change to a template or report does not change the raw Markdown addresses.
    revision = subprocess.check_output(
        ["git", "log", "-1", "--format=%H", "--", ledger], text=True, cwd=cwd
    ).strip()
    status = subprocess.check_output([
        "git", "status", "--porcelain=v1", "-z", "--no-renames", "--untracked-files=all",
        "--", ledger,
    ], cwd=cwd)
    drafts = {os.fsdecode(record[3:]) for record in status.split(b"\0") if record}
    return revision, drafts


def _ref_exists(ref, *, cwd=None):
    return subprocess.run(
        ["git", "rev-parse", "--verify", "--quiet", ref],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
        cwd=cwd,
    ).returncode == 0


def verify_ledger_revision_pushed(revision, repository, drafts=(), *, cwd=None):
    if not revision:
        raise ValueError("Could not resolve a committed ledger revision for packages/.")
    if drafts:
        listed = ", ".join(sorted(drafts))
        raise ValueError(
            f"Production packaging requires committed, pushed ledger files; uncommitted changes under packages/: {listed}. "
            "Pass --allow-unpushed-ledger-commit for local rehearsal."
        )
    target = _normalize_git_url(repository)
    remotes = subprocess.check_output(["git", "remote", "-v"], text=True, cwd=cwd)
    matching_remotes = []
    for line in remotes.splitlines():
        parts = line.split()
        if len(parts) >= 3 and parts[2] == "(fetch)" and _normalize_git_url(parts[1]) == target:
            if parts[0] not in matching_remotes:
                matching_remotes.append(parts[0])

    candidate_refs = [f"refs/remotes/{name}/main" for name in matching_remotes if _ref_exists(f"refs/remotes/{name}/main", cwd=cwd)]
    if not candidate_refs:
        for fallback in ("refs/remotes/public/main", "refs/remotes/origin/public-main"):
            if _ref_exists(fallback, cwd=cwd):
                candidate_refs.append(fallback)
                break
    if not candidate_refs:
        raise ValueError(
            f"Cannot verify that pinned ledger commit {revision} is pushed: no public remote ref "
            "(public/main or origin/public-main) exists locally. Fetch the public remote or pass "
            "--allow-unpushed-ledger-commit for local rehearsal."
        )
    for ref in candidate_refs:
        result = subprocess.run(
            ["git", "merge-base", "--is-ancestor", revision, ref],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            cwd=cwd,
        )
        if result.returncode == 0:
            return ref
    raise ValueError(
        f"Pinned ledger commit {revision} is not pushed to {', '.join(candidate_refs)}. "
        "Push the ledger commit to the public repository before production packaging, "
        "or pass --allow-unpushed-ledger-commit for local rehearsal."
    )


def write_agent_files(db, stage, proof, settings, samples, module_pages, base_url, catalogue, *, require_pushed=False):
    repository = settings["repository"].rstrip("/")
    ledger = Path("packages")
    revision, drafts = resolve_ledger_revision(ledger)
    if require_pushed:
        verify_ledger_revision_pushed(revision, repository, drafts)
    raw_root = "https://raw.githubusercontent.com" + urlsplit(repository).path
    site_root = (base_url or settings["base_url"]).rstrip("/")
    entries = []
    for row in db.execute("""
        SELECT m.package, m.path AS module, i.writer, i.kind, i.origin, i.author,
               i.license, i.copyright, i.license_source, i.notice, i.changes, i.source_commit, i.declarations_json, i.roundtrip_json, i.prose_density
        FROM informalizations AS i JOIN modules AS m ON i.module = m.id
        WHERE i.entry_type='informalization'
        ORDER BY m.package, m.path, i.submitted_order, i.author, i.writer
    """):
        entry = dict(row)
        package, module = entry["package"], entry["module"]
        key = note_key(entry["author"], entry["writer"])
        file = ledger / package / "informalizations" / module / (key + ".md")
        entry["declarations"] = json.loads(entry.pop("declarations_json"))
        rt_raw = entry.pop("roundtrip_json", None)
        if rt_raw:
            entry["roundtrip"] = json.loads(rt_raw)
        if entry.get("prose_density") is None:
            entry.pop("prose_density", None)
        entry["page"] = site_root + module_pages[package, module] + "#informalization-" + quote(key)
        if entry["license"] != "with-permission":
            # An uncommitted local draft has a prospective main address until it lands.
            ref = "refs/heads/main" if file.as_posix() in drafts else revision
            entry["markdown"] = f"{raw_root}/{ref}/{quote(file.as_posix())}"
        entry["sha256"] = hashlib.sha256(file.read_bytes()).hexdigest()
        entries.append(entry)
    (stage / "informalizations.json").write_text(
        json.dumps(entries, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )

    sample_links = "\n".join(
        f"- [{s['value'].rsplit('/', 1)[-1]}](/sample/{s['package']}/{s['id']}/) ({s['type']})"
        for s in samples
    )
    proof_links = "\n".join(
        f"- [{item.get('markdownTitle', item['title'])}]({item['source']}) — {item.get('listCredit', item['credit'])}. "
        f"Commit `{item['commit']}`. Licence: {item['license'] or 'none stated in the pinned source'}."
        for item in catalogue
    )
    guide = Path("tools/templates/llms.txt").read_text(encoding="utf-8")
    (stage / "llms.txt").write_text(
        guide.format(**proof, ledger_revision=revision, contact=settings["contact_email"], sample_links=sample_links, proof_links=proof_links),
        encoding="utf-8",
    )
    join_guide = Path("tools/templates/join.txt").read_text(encoding="utf-8")
    (stage / "join.txt").write_text(
        join_guide.format(
            **proof,
            site_root=site_root,
            contact=settings["contact_email"],
            proof_links=proof_links,
        ),
        encoding="utf-8",
    )
