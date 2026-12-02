"""Join pinned RH Lean Explorer cluster file readings to original RH module paths."""

import argparse
import csv
import hashlib
import json
import sqlite3
import sys
from pathlib import Path
from urllib.parse import urlsplit

BUNDLE_SHA = "9de6e089e2427fa8064c4c95e3499840f6858876102a3af183ea06a6db3a8159"
SOURCE_COMMIT = "40e56bab"
AUTHOR = "Soumya Sharma"
EXPECTED_HOST = "riemannhypothesissolved.com"


def load_clusters(directory, expected_sha=BUNDLE_SHA):
    index_path = Path(directory) / "index.json"
    index_data = json.loads(index_path.read_text(encoding="utf-8"))
    if index_data.get("source_commit") != SOURCE_COMMIT:
        raise ValueError(f"Expected source_commit {SOURCE_COMMIT!r}, got {index_data.get('source_commit')!r}")
    digest = hashlib.sha256()
    clusters = []
    for entry in sorted(index_data.get("clusters", []), key=lambda item: item["id"]):
        cid = entry["id"]
        raw = (Path(directory) / f"{cid}.json").read_bytes()
        digest.update(cid.encode("utf-8") + b"\0" + hashlib.sha256(raw).digest())
        payload = json.loads(raw.decode("utf-8"))
        if payload.get("source_commit") != SOURCE_COMMIT:
            raise ValueError(f"Cluster {cid} has source_commit {payload.get('source_commit')!r}")
        clusters.append((cid, payload))
    actual_sha = digest.hexdigest()
    if expected_sha is not None and actual_sha != expected_sha:
        raise ValueError(f"Pinned RH Lean Explorer bundle digest mismatch: {actual_sha} != {expected_sha}")
    return clusters


def audit(directory, db, *, expected_sha=BUNDLE_SHA):
    clusters = load_clusters(directory, expected_sha=expected_sha)
    known_paths = {
        path for (path,) in db.execute("SELECT path FROM modules WHERE package='riemann-hypothesis'")
    }
    seen_pairs = set()
    rows = []
    for cid, payload in clusters:
        for item in payload.get("files", []):
            mod_name = item.get("module", "").strip()
            mod_path = "src/" + mod_name.replace(".", "/") + ".lean"
            if mod_path not in known_paths:
                raise ValueError(f"Cluster {cid} cites unknown RH module {mod_path}")
            url = item.get("page", "").strip()
            parsed = urlsplit(url)
            if (
                parsed.scheme != "https"
                or parsed.hostname != EXPECTED_HOST
                or not parsed.path.startswith("/cluster/")
                or not parsed.fragment
            ):
                raise ValueError(f"Unexpected RH Lean Explorer page URL in {cid}: {url!r}")
            label = " ".join(item.get("line", "").split()).rstrip(".")
            if not label:
                raise ValueError(f"Empty summary line for {mod_path} in {cid}")
            pair = (mod_path, url)
            if pair in seen_pairs:
                raise ValueError(f"Duplicate RH Lean Explorer link {pair}")
            seen_pairs.add(pair)
            rows.append((cid, mod_path, url, label))
    return sorted(rows, key=lambda r: (r[1], r[2]))


def main(argv=None):
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("directory", type=Path, help="Directory holding index.json and k*.json snapshots")
    cli.add_argument("database", type=Path, help="Compiled rh.sqlite3 database")
    cli.add_argument("--links-ledger", action="store_true", help="Emit proofs/rh/links.tsv columns")
    args = cli.parse_args(argv)
    with sqlite3.connect(args.database.resolve().as_uri() + "?mode=ro", uri=True) as db:
        rows = audit(args.directory, db)
    out = csv.writer(sys.stdout, delimiter="\t", lineterminator="\n")
    if args.links_ledger:
        out.writerow(["module", "author", "url", "declaration", "label"])
        for _, mod_path, url, label in rows:
            out.writerow([mod_path, AUTHOR, url, "", label])
    else:
        out.writerow(["cluster", "module", "url", "label"])
        out.writerows(rows)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
