#!/usr/bin/env python3
"""Audit a curated training folder and its explicitly named holdout images."""

import argparse
import hashlib
import json
import sys
from io import BytesIO
from pathlib import Path

from PIL import Image, ImageOps


IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}


def audit_dataset(directory, holdouts):
    files = sorted(
        (file for file in directory.iterdir()
         if file.is_file() and file.suffix.lower() in IMAGE_EXTENSIONS),
        key=lambda file: file.name,
    )
    names = {file.name for file in files}
    missing = holdouts - names
    if missing:
        raise ValueError(f"Holdout image not found: {', '.join(sorted(missing))}")
    if not holdouts or not (names - holdouts):
        raise ValueError("Use at least one named holdout and one training image.")

    seen_pixels = {}
    images = []
    for file in files:
        file_bytes = file.read_bytes()
        try:
            with Image.open(BytesIO(file_bytes)) as original:
                if getattr(original, "n_frames", 1) != 1:
                    raise ValueError(f"Expected a still image: {file.name}")
                image = ImageOps.exif_transpose(original).convert("RGBA")
                width, height = image.size
                pixels = hashlib.sha256(f"{width}x{height}:".encode("ascii"))
                pixels.update(image.tobytes())
        except OSError as error:
            raise ValueError(f"Cannot decode image {file.name}: {error}") from error

        pixel_digest = pixels.hexdigest()
        if pixel_digest in seen_pixels:
            raise ValueError(
                f"Exact visual duplicate: {file.name} and {seen_pixels[pixel_digest]}"
            )
        seen_pixels[pixel_digest] = file.name
        images.append({
            "file": file.name,
            "width": width,
            "height": height,
            "sha256": hashlib.sha256(file_bytes).hexdigest(),
            "split": "holdout" if file.name in holdouts else "train",
        })

    return {"count": len(images), "train": len(images) - len(holdouts),
            "holdout": len(holdouts), "images": images}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path, help="Curated image directory")
    parser.add_argument("--holdout", action="append", required=True, metavar="FILENAME",
                        help="Reserve this image for evaluation. Repeat for each holdout.")
    args = parser.parse_args()
    try:
        audit = audit_dataset(args.directory, set(args.holdout))
    except (OSError, ValueError) as error:
        print(f"Dataset audit failed: {error}", file=sys.stderr)
        return 1
    print(json.dumps(audit, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
