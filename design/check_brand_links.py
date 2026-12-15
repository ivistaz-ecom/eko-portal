"""Check that every Brand Assets download link answers (run on the server or any machine with internet).

    python3 design/check_brand_links.py

Reads design/data/brand-assets.json and sends a HEAD request to each Space URL; prints the ones that fail.
"""
import json
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

items = json.loads((Path(__file__).parent / "data" / "brand-assets.json").read_text(encoding="utf-8"))["items"]
urls = sorted({f["url"] for files in items.values() for f in files if f["url"].startswith("http")})


def head(url: str) -> tuple[str, str]:
    try:
        with urllib.request.urlopen(urllib.request.Request(url, method="HEAD"), timeout=20) as r:
            return url, str(r.status)
    except Exception as e:  # noqa: BLE001 - report any failure
        return url, f"FAIL {getattr(e, 'code', '')} {e}"


with ThreadPoolExecutor(8) as ex:
    res = list(ex.map(head, urls))
bad = [(u, s) for u, s in res if s != "200"]
print(f"{len(urls) - len(bad)} of {len(urls)} links OK")
for u, s in bad:
    print(" ", s, u)
sys.exit(1 if bad else 0)
