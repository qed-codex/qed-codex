"""Assemble self-hosted preview dependencies before running the static packager."""
import argparse
import base64
import csv
import hashlib
import io
import json
import os
import subprocess
import tarfile
import tempfile
import zipfile
from pathlib import Path
from urllib.request import urlopen

CORE = "https://github.com/pyodide/pyodide/releases/download/314.0.8/pyodide-core-314.0.8.tar.bz2"
SDIST = "https://files.pythonhosted.org/packages/45/45/2e8cb0c4dcb3ce1e8a66469d8367199a3db20555dfbad862c3c3187cf402/nh3-0.3.8.tar.gz"
WHEELS = {
    "https://files.pythonhosted.org/packages/2c/f7/021d590d52c1ac28e3290311776854c6a1c927fa3fb4b25ce74caf937a3d/mistune-3.4.0-py3-none-any.whl":
        "d03cec4c8620f21517a996d82d14f3b59c30d79bda2cc6c56bd32b839f18ce6b",
    "https://files.pythonhosted.org/packages/07/30/b8bcfb01a2514cb7554a048ed52883de276e66d757c3cc535a3c29eb9e98/latex2mathml-3.81.1-py3-none-any.whl":
        "c337668441b71c819b6733905a8058ba9a9d767bae11a0c5fdacb3aff31361bd",
}


def fetch(url, digest):
    with urlopen(url, timeout=120) as response:
        data = response.read()
    if hashlib.sha256(data).hexdigest() != digest:
        raise ValueError(f"Distribution checksum mismatch for {url}")
    return data


def build_sanitizer(folder):
    data = fetch(SDIST, "5c5a315abc2e9d5d78ce1ba6b592a1ef8cbc7e535dfb1e641966768e87870fe3")
    with tarfile.open(fileobj=io.BytesIO(data)) as tar:
        tar.extractall(folder, filter="data")
    cargo = Path(os.getenv("CARGO_HOME", Path.home() / ".cargo")).resolve()
    env = dict(os.environ, SOURCE_DATE_EPOCH="1704067200", RUSTUP_TOOLCHAIN="1.93.0",
               CARGO_ENCODED_RUSTFLAGS="\x1f".join(["-Clink-arg=-sSIDE_MODULE=2",
                   f"--remap-path-prefix={cargo}=cargo", f"--remap-path-prefix={folder}=source"]))
    subprocess.run(["pyodide", "build", folder / "nh3-0.3.8", "--outdir", folder], env=env, check=True)
    wheel, = folder.glob("nh3-0.3.8-*_wasm32.whl")
    return wheel


def portable_wheel(wheel, out):
    # Cargo identifies a local package by an absolute file URI. Preserve the
    # dependency graph under the released package identity in every reference.
    records = []
    with zipfile.ZipFile(wheel) as source, zipfile.ZipFile(out, "w") as target:
        def store(name, data):
            entry = zipfile.ZipInfo(name, date_time=(2024, 1, 1, 0, 0, 0))
            entry.compress_type = zipfile.ZIP_DEFLATED
            target.writestr(entry, data)

        for name in sorted(source.namelist()):
            if name.endswith(".dist-info/RECORD"):
                continue
            data = source.read(name)
            if name.endswith(".cyclonedx.json"):
                bom = json.loads(data)
                local = bom["metadata"]["component"]["bom-ref"]
                if local.startswith("path+file:"):
                    # Match the complete identifier, including references to its targets.
                    text = json.dumps(bom).replace(local, "pkg:cargo/nh3@0.3.8")
                    bom = json.loads(text)
                bom.pop("serialNumber", None)
                bom["metadata"].pop("timestamp", None)
                data = json.dumps(bom, sort_keys=True, separators=(",", ":")).encode()
            store(name, data)
            digest = base64.urlsafe_b64encode(hashlib.sha256(data).digest()).decode().rstrip("=")
            records.append((name, "sha256=" + digest, len(data)))
        record = "nh3-0.3.8.dist-info/RECORD"
        table = io.StringIO(newline="")
        csv.writer(table).writerows([*records, (record, "", "")])
        store(record, table.getvalue().encode())


def prepare(out, wheel):
    out = out.resolve()
    if out.exists():
        raise FileExistsError(f"Choose a fresh renderer directory: {out}")
    out.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=out.parent) as tmp:
        folder = Path(tmp)
        runtime = folder / "runtime"
        runtime.mkdir()
        archive = fetch(CORE, "ff3e5f9d9bc8e98ff30b99515535fc24d375994f47a978c61975d653e162ca37")
        with tarfile.open(fileobj=io.BytesIO(archive)) as tar:
            for name in ["pyodide.mjs", "pyodide.asm.mjs", "pyodide.asm.wasm", "python_stdlib.zip", "pyodide-lock.json"]:
                (runtime / name).write_bytes(tar.extractfile("pyodide/" + name).read())
        for name, url, digest in [
            ("LICENSE-pyodide", "https://raw.githubusercontent.com/pyodide/pyodide/314.0.8/LICENSE",
             "1f256ecad192880510e84ad60474eab7589218784b9a50bc7ceee34c2b91f1d5"),
            ("LICENSE-python", "https://raw.githubusercontent.com/python/cpython/v3.14.2/LICENSE",
             "b0e25a78cffb43f4d92de8b61ccfa1f1f98ecbc22330b54b5251e7b6ba010231"),
        ]:
            (runtime / name).write_bytes(fetch(url, digest))
        for url, digest in WHEELS.items():
            (runtime / url.rsplit("/", 1)[1]).write_bytes(fetch(url, digest))
        wheel = wheel or build_sanitizer(folder)
        if wheel.name != "nh3-0.3.8-cp39-abi3-pyemscripten_2026_0_wasm32.whl":
            raise ValueError("Expected the nh3 0.3.8 Pyodide 2026.0 wheel")
        portable_wheel(wheel, runtime / wheel.name)
        lockfile = runtime / "pyodide-lock.json"
        lock = json.loads(lockfile.read_bytes())
        lock["packages"] = {}
        for path in sorted(runtime.glob("*.whl")):
            package, version, *_ = path.name.split("-")
            lock["packages"][package] = dict(name=package, version=version, file_name=path.name,
                package_type="package", install_dir="site", depends=[], imports=[package], unvendored_tests=False,
                sha256=hashlib.sha256(path.read_bytes()).hexdigest())
        lockfile.write_text(json.dumps(lock, sort_keys=True) + "\n")
        runtime.rename(out)


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("out", type=Path)
    cli.add_argument("--nh3-wheel", type=Path, help="Reuse a wheel built with the pinned cross toolchain")
    args = cli.parse_args()
    prepare(args.out, args.nh3_wheel)
