#!/usr/bin/env python3
"""Bring the version, size and SHA-256 on every page up to the latest release.

Run it after an app ships:  python3 tools/update_releases.py
It reads the latest release of each app from the GitHub API, writes releases.json
and rewrites every element marked data-rel="<app>.<field>". ShadowCore also appears
in assets/js/site.js. With --offline it only applies releases.json to the pages.
Read each page afterwards: a new version can change what the text says.
"""
from __future__ import annotations

import json
import os
import re
import sys
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "releases.json")


def fetch(repo: str) -> dict:
    url = f"https://api.github.com/repos/CoreJBH/{repo}/releases/latest"
    with urllib.request.urlopen(url, timeout=30) as answer:
        release = json.load(answer)
    apk = next(a for a in release["assets"] if a["name"].endswith(".apk"))
    if not str(apk.get("digest", "")).startswith("sha256:"):
        raise SystemExit(f"{repo}: GitHub gives no SHA-256 for {apk['name']}")
    return {"repo": repo, "tag": release["tag_name"], "file": apk["name"], "size": apk["size"],
            "sha256": apk["digest"].split(":", 1)[1], "published": release["published_at"][:10]}


def fields(r: dict) -> dict:
    n = r["size"]
    return {
        "href": f"https://github.com/CoreJBH/{r['repo']}/releases/download/{r['tag']}/{r['file']}",
        "tag": r["tag"], "file": r["file"], "sha256": r["sha256"], "bytes": f"{n:,}",
        "mb": f"{n / 1e6:.1f} MB" if n >= 1e6 else f"{round(n / 1e3)} KB",
    }


def apply(text: str, data: dict) -> str:
    for app, release in data.items():
        f = fields(release)
        text = re.sub(rf'(<a [^>]*href=")[^"]*("[^>]*data-rel="{app}\.href")',
                      lambda m: m[1] + f["href"] + m[2], text)
        for key in ("tag", "file", "sha256", "bytes", "mb"):
            text = re.sub(rf'(data-rel="{app}\.{key}">)[^<]*(<)', lambda m: m[1] + f[key] + m[2], text)
    return text


def main() -> int:
    with open(DATA, encoding="utf-8") as fh:
        data = json.load(fh)
    if "--offline" not in sys.argv:
        data = {app: fetch(r["repo"]) for app, r in data.items()}
        with open(DATA, "w", encoding="utf-8") as fh:
            json.dump(data, fh, indent=2)
            fh.write("\n")
    pages = [os.path.join(ROOT, "index.html")] + [os.path.join(ROOT, a, "index.html") for a in data]
    for page in pages:
        old = open(page, encoding="utf-8").read()
        new = apply(old, data)
        if new != old:
            open(page, "w", encoding="utf-8").write(new)
            print("updated", os.path.relpath(page, ROOT))
    script = os.path.join(ROOT, "assets", "js", "site.js")
    old = open(script, encoding="utf-8").read()
    f = fields(data["shadowcore"])
    new = re.sub(r'https://github\.com/CoreJBH/shadowcore/releases/download/[^"]+', f["href"], old)
    new = re.sub(r"Download v[0-9.]+", "Download " + f["tag"], new)
    if new != old:
        open(script, "w", encoding="utf-8").write(new)
        print("updated assets/js/site.js")
    for app, r in data.items():
        print(f"{app:11} {r['tag']:9} {r['file']}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
