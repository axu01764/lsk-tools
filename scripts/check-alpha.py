"""Check all product assets for missing alpha, duplicate files and cropped edges."""
import hashlib
import json
from pathlib import Path

import cv2
import numpy as np

root = Path(__file__).resolve().parents[1]
products = json.loads((root / "src/products.json").read_text(encoding="utf-8"))
seen = set()
issues = []
for product in products:
    path = root / "public" / product["image"].lstrip("/")
    if not path.is_file():
        issues.append((product["id"], "missing file"))
        continue
    digest = hashlib.sha256(path.read_bytes()).digest()
    if digest in seen:
        issues.append((product["id"], "duplicate image"))
    seen.add(digest)
    image = cv2.imread(str(path), cv2.IMREAD_UNCHANGED)
    if image is None or image.ndim != 3 or image.shape[2] != 4:
        issues.append((product["id"], "missing alpha"))
        continue
    alpha = image[:, :, 3]
    ratio = float((alpha > 120).mean())
    edges = (alpha[:, 0], alpha[:, -1], alpha[0], alpha[-1])
    edge_pixels = sum(int(np.count_nonzero(side > 150)) for side in edges)
    if ratio < .025 or ratio > .91 or edge_pixels > 12:
        issues.append((product["id"], round(ratio, 3), edge_pixels))
print(len(seen), "unique images evaluated. Inspect:", issues)
if issues:
    raise SystemExit(1)
