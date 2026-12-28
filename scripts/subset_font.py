"""Rebuild assets/chaogang.woff from the Noto Sans SC variable font.

Usage:
  python -m pip install fonttools
  python scripts/subset_font.py /path/to/NotoSansSC-VF.ttf

Default source path is the Lemo-Opuscar film font used by the channel; pass any
Noto Sans SC variable TTF as the first argument on another machine.
"""
from pathlib import Path
import sys
from fontTools import subset

ROOT = Path(__file__).resolve().parent.parent
SRC = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT.parent.parent / "tools/lemo-opuscar/films/shoudao-20261228/fonts/NotoSansSC-VF.ttf"

chars = set()
for p in [ROOT / "index.html", *list((ROOT / "src").glob("*.js"))]:
    chars.update(p.read_text(encoding="utf-8"))
chars.update('0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz，。！？：；、（）「」『』《》“”‘’…—·×→←↑↓↗↘●○✓✔★☆ №％%+-=/\\|_#@&*[]{}<>~`^$"\'')
text = "".join(sorted(c for c in chars if ord(c) >= 32 and c not in "\n\r\t"))

opts = subset.Options()
opts.flavor = "woff"
opts.layout_features = ["*"]
opts.notdef_outline = True
opts.drop_tables += ["FFTM"]
font = subset.load_font(str(SRC), opts)
subsetter = subset.Subsetter(options=opts)
subsetter.populate(text=text)
subsetter.subset(font)
out = ROOT / "assets/chaogang.woff"
out.parent.mkdir(exist_ok=True)
subset.save_font(font, str(out), opts)
print(f"chars={len(text)} bytes={out.stat().st_size} -> {out}")
