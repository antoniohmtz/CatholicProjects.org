#!/usr/bin/env python3
"""Resize approved saint art for self-hosting. Does not invent image metadata."""

from __future__ import annotations

import json
import os
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = Path("/cursor/stores/bot/saint-images")
OUT = ROOT / "public" / "saints" / "art"
SKIP = {
    "francis-of-assisi-fallback",
    "therese-of-lisieux",  # provenance recheck; keep the no-image hero
    "carlo-acutis",
    "padre-pio",
}

# Crop boxes are fractions of the original frame: left, top, width, height.
CROPS = {
    # Exclude the skull and crucifix at the left edge. Keep Francis's face.
    "francis-of-assisi": (0.21, 0.0, 0.79, 1.0),
    # Exclude the books and skull at the lower left. Keep Anthony's face and the Child.
    "anthony-of-padua": (0.0, 0.0, 1.0, 0.78),
    # Tall panel: keep the upper figure, including halo, face, violin, and hands.
    "genesius": (0.0, 0.0, 1.0, 0.62),
}

MAX_LONG = 1600
MAX_BYTES = 350 * 1024


def probe(path: Path) -> tuple[int, int]:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-select_streams",
            "v:0",
            "-show_entries",
            "stream=width,height",
            "-of",
            "csv=p=0",
            str(path),
        ],
        text=True,
    ).strip()
    width, height = out.split(",")
    return int(width), int(height)


def encode(src: Path, dest: Path, crop: tuple[float, float, float, float] | None) -> None:
    width, height = probe(src)
    filters: list[str] = []
    if crop:
        left, top, crop_w, crop_h = crop
        x = int(round(width * left))
        y = int(round(height * top))
        w = max(2, int(round(width * crop_w)))
        h = max(2, int(round(height * crop_h)))
        w -= w % 2
        h -= h % 2
        filters.append(f"crop={w}:{h}:{x}:{y}")
        width, height = w, h
    long_side = max(width, height)
    if long_side > MAX_LONG:
        if width >= height:
            filters.append(f"scale={MAX_LONG}:-2")
        else:
            filters.append(f"scale=-2:{MAX_LONG}")
    vf = ",".join(filters) if filters else "null"

    dest.parent.mkdir(parents=True, exist_ok=True)
    quality = 3
    while quality <= 8:
        subprocess.check_call(
            [
                "ffmpeg",
                "-y",
                "-i",
                str(src),
                "-vf",
                vf,
                "-q:v",
                str(quality),
                "-update",
                "1",
                "-frames:v",
                "1",
                str(dest),
            ],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        if dest.stat().st_size <= MAX_BYTES:
            return
        quality += 1
    raise SystemExit(f"{dest.name} is still {dest.stat().st_size} bytes after compression")


def main() -> None:
    records = json.loads((SOURCE / "images.json").read_text())
    OUT.mkdir(parents=True, exist_ok=True)
    written = []
    for record in records:
        slug = record["slug"]
        if slug in SKIP or record.get("status") != "found":
            continue
        src = SOURCE / f"{slug}.jpg"
        if not src.exists():
            raise SystemExit(f"missing source image {src}")
        dest = OUT / f"{slug}.jpg"
        encode(src, dest, CROPS.get(slug))
        written.append((slug, dest.stat().st_size, probe(dest)))
    for slug, size, dims in written:
        print(f"{slug:28} {dims[0]}x{dims[1]}  {size // 1024}KB")
    print(f"wrote {len(written)} images to {OUT}")


if __name__ == "__main__":
    main()
