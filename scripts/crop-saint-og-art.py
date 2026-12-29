#!/usr/bin/env python3
"""Crop saint share-image sources to the figure boxes in saintOgCrops.ts."""

from __future__ import annotations

import re
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "public/images/saint-stories/og-art"
OUT = SRC / "figures"
CROPS = ROOT / "app/catholic-saint-stories/_lib/saintOgCrops.ts"

SOURCE_FILES = {
    "francis-of-assisi": "francis-of-assisi.jpg",
    "rita-of-cascia": "rita-of-cascia.jpg",
    "anthony-of-padua": "anthony-of-padua.jpg",
    "juan-diego": "juan-diego.jpg",
    "joseph": "joseph.jpg",
    "mary-mother-of-god": "mary-mother-of-god.jpg",
    "our-lady-of-guadalupe": "our-lady-of-guadalupe.jpg",
    "michael-the-archangel": "michael-the-archangel.jpg",
    "therese-of-lisieux": "therese-of-lisieux.jpg",
    "carlo-acutis": "carlo-acutis.jpg",
    "padre-pio": "padre-pio.jpg",
    "pier-giorgio-frassati": "pier-giorgio-frassati.jpg",
    "maximilian-kolbe": "maximilian-kolbe.jpg",
    "genesius": "genesius.jpg",
    "margaret-mary-alacoque": "margaret-mary-alacoque.jpg",
    "sebastian": "sebastian.jpg",
    "vincent-de-paul": "vincent-de-paul.jpg",
    "damien-of-molokai": "damien-of-molokai.jpg",
    "fulton-sheen": "fulton-sheen.jpg",
}


def load_crops() -> dict[str, dict[str, float]]:
    text = CROPS.read_text()
    crops: dict[str, dict[str, float]] = {}
    for match in re.finditer(
        r'(?:"([^"]+)"|([A-Za-z0-9-]+)):\s*\{\s*top:\s*([0-9.]+),\s*left:\s*([0-9.]+),\s*width:\s*([0-9.]+),\s*height:\s*([0-9.]+)\s*\}',
        text,
    ):
        slug = match.group(1) or match.group(2)
        crops[slug] = {
            "top": float(match.group(3)),
            "left": float(match.group(4)),
            "width": float(match.group(5)),
            "height": float(match.group(6)),
        }
    return crops


def main() -> None:
    crops = load_crops()
    OUT.mkdir(parents=True, exist_ok=True)
    missing = [slug for slug in SOURCE_FILES if slug not in crops]
    if missing:
        raise SystemExit(f"missing crop boxes: {missing}")
    for slug, filename in SOURCE_FILES.items():
        source = SRC / filename
        if not source.exists():
            raise SystemExit(f"missing source art: {source}")
        crop = crops[slug]
        image = Image.open(source).convert("RGB")
        width, height = image.size
        left = int(round(crop["left"] / 100 * width))
        top = int(round(crop["top"] / 100 * height))
        right = int(round((crop["left"] + crop["width"]) / 100 * width))
        bottom = int(round((crop["top"] + crop["height"]) / 100 * height))
        figure = image.crop((left, top, right, bottom))
        figure.save(OUT / f"{slug}.jpg", quality=90, optimize=True)
        print(f"{slug}: {figure.size}")


if __name__ == "__main__":
    main()
