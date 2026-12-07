"""Fraunces trimmed for the web (26/11/2026).

Next downloads the full variable Fraunces: weight 100–900, optical size 9–144 and SOFT 0–100
(117 KB regular and 145 KB italic, latin subset). The site uses weight 400–600, optical size
around 36–60 and a fixed SOFT 50 (the brand's "tamed" Fraunces). This script pins SOFT at 50
and limits weight and optical size: the same design in ~50 KB and ~62 KB, which on mobile lets
the hero illustration (LCP) arrive sooner.

Usage (requires fonttools and brotli: `pip install fonttools brotli`):
  python3 scripts/instance-fonts.py <fraunces-latin.woff2> <fraunces-latin-italic.woff2>

The source fonts are the "latin" subset from Google Fonts (the ones next/font/google used to download).
Writes src/lib/fonts/fraunces-latin.woff2 and src/lib/fonts/fraunces-latin-italic.woff2.
"""
import sys
from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

LIMITS = {"SOFT": 50, "wght": (400, 600), "opsz": (18, 72)}
OUT = Path(__file__).resolve().parent.parent / "src" / "lib" / "fonts"


def instance(src: str, name: str) -> None:
    font = instancer.instantiateVariableFont(TTFont(src), LIMITS)
    font.flavor = "woff2"
    dest = OUT / name
    font.save(dest)
    print(f"✓ {dest.name}: {dest.stat().st_size // 1024} KB")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    OUT.mkdir(parents=True, exist_ok=True)
    instance(sys.argv[1], "fraunces-latin.woff2")
    instance(sys.argv[2], "fraunces-latin-italic.woff2")
