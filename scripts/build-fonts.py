#!/usr/bin/env python3
"""Subset the self-hosted Chinese fonts into small woff2 slices ordered by study sequence.

Why: one full Noto Serif SC weight is ~1.5 MB. With slices + unicode-range the browser only downloads
the characters a screen actually shows (first screen: core + the most frequent HSK1 characters).

Run from FE/ (needs `pip install fonttools brotli`); the output is committed, the web build never runs this:

    curl -s https://<api>/bundle -o /tmp/bundle.json
    python3 scripts/build-fonts.py --bundle /tmp/bundle.json

Without --bundle the character list of the previous run (charset.json) is reused.
Writes src/assets/fonts/{*.woff2, han.css, charset.json, OFL.txt}; src/fonts.css imports han.css.

Layering (later @font-face rules win when unicode-ranges overlap, so priority slices come last):
last-resort blocks -> other known characters -> traditional -> components -> HSK 7-9, 6 .. 2
-> HSK1 parts -> HSK1 (rarer) -> HSK1 (most frequent) -> core (ASCII, punctuation, app chrome).
Glyph outlines are copied unchanged from the @fontsource files.
"""
from __future__ import annotations

import argparse
import io
import json
import re
import shutil
import sys
from pathlib import Path

from fontTools import subset
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'src'
OUT = SRC / 'assets' / 'fonts'
MODULES = ROOT / 'node_modules' / '@fontsource'
CONTENT = ROOT.parent / 'data-tools' / 'content'  # read-only, optional

# (css family, fontsource package, weight, file name prefix)
FACES = [
    ('Noto Serif SC', 'noto-serif-sc', 400, 'sc400'),
    ('Noto Serif SC', 'noto-serif-sc', 700, 'sc700'),
    ('Ma Shan Zheng', 'ma-shan-zheng', 400, 'brush'),
]
# Pinyin tone marks that the latin + vietnamese files of the UI fonts lack (ǎ, ī, ǚ ...). Without
# these a syllable is drawn with two different fonts.
PINYIN = 'āǎēěīǐōǒūǔǖǘǚǜńňǹḿ'
PINYIN_FACES = [
    ('Be Vietnam Pro', 'be-vietnam-pro', [400, 500, 600]),
    ('Noto Serif', 'noto-serif', [500, 700]),
]
# Glyphs of the first paint that are not study characters (logo, mode chooser). The characters on the
# error pages join them, so those pages render offline from the precached core slice.
CHROME_HAN = '漢字卡聲拼'
CHROME_FILES = ['errors/*.ts*', 'components/ShellStates.tsx', 'flashcard/ModeChooser.tsx']
CHUNK = 320  # characters per slice beyond HSK1
HSK1_FIRST = 120  # what "Hôm nay" and the start of the list show
BLOCKS = [(0x2E80, 0x4DFF)] + [(a, min(a + 0x7FF, 0x9FFF)) for a in range(0x4E00, 0xA000, 0x800)] + [(0xF900, 0xFFEF), (0x20000, 0x3FFFF)]


def is_han(c: str) -> bool:
    o = ord(c)
    return 0x2E80 <= o <= 0x2FDF or 0x31C0 <= o <= 0x31EF or 0x3400 <= o <= 0x9FFF or 0xF900 <= o <= 0xFAFF or 0x20000 <= o <= 0x3FFFF


def han(text: str) -> list[str]:
    return [c for c in text if is_han(c)]


def is_core(cp: int) -> bool:
    """ASCII, Latin-1 marks, general punctuation, arrows, CJK punctuation and full-width punctuation."""
    if 0xFF01 <= cp <= 0xFF5E:
        return not (0xFF10 <= cp <= 0xFF19 or 0xFF21 <= cp <= 0xFF3A or 0xFF41 <= cp <= 0xFF5A)
    return 0x20 <= cp <= 0x7E or 0xA0 <= cp <= 0xBF or 0x2010 <= cp <= 0x2044 or 0x2190 <= cp <= 0x2199 or 0x3000 <= cp <= 0x303F


# --- characters -----------------------------------------------------------------------------------

def bundle_charset(path: Path) -> dict:
    """What the fonts must cover, taken from a saved /bundle response."""
    b = json.loads(path.read_text(encoding='utf-8'))
    level: dict[str, int] = {}

    def put(c: str, lv: int) -> None:
        level[c] = min(lv, level.get(c, 99))

    for c in b['characters']:
        put(c['hanzi'], c.get('hsk3Level') or 8)
    for w in b['words']:
        for c in han(w['word']):
            put(c, w.get('hsk3Level') or 8)
    trad: dict[str, int] = {}
    for row in b['characters'] + b['words']:
        t = row.get('traditional')
        if t:
            for c in han(t):
                trad[c] = min(row.get('hsk3Level') or 8, trad.get(c, 99))
    parts: dict[str, int] = {}
    for c in b['characters']:
        for p in c.get('parts', []) + ([c['radical']] if c.get('radical') else []):
            for ch in han(p):
                parts[ch] = min(c.get('hsk3Level') or 8, parts.get(ch, 99))
    other = sorted(set(han(json.dumps(b, ensure_ascii=False))))
    return {'level': level, 'trad': trad, 'parts': parts, 'other': ''.join(other)}


def source_text() -> tuple[str, str]:
    """(Han characters in components, Han characters in other sources and content notes)."""
    tsx: list[str] = []
    data: list[str] = []
    for p in sorted(SRC.rglob('*.tsx')):
        tsx += han(p.read_text(encoding='utf-8'))
    for p in sorted(SRC.rglob('*.ts')):
        data += han(p.read_text(encoding='utf-8'))
    if CONTENT.is_dir():
        for p in sorted(CONTENT.glob('*.txt')):
            data += han(p.read_text(encoding='utf-8'))
    return ''.join(dict.fromkeys(tsx)), ''.join(dict.fromkeys(data))


def frequency() -> dict[str, int]:
    src = (SRC / 'core' / 'data' / 'charFrequency.ts').read_text(encoding='utf-8')
    order = re.search(r"const ORDER = '([^']+)'", src)
    if not order:
        sys.exit('charFrequency.ts: ORDER string not found')
    return {c: i for i, c in enumerate(order.group(1))}


def plan_slices(cs: dict) -> list[tuple[str, str]]:
    """[(name, characters)] from highest to lowest priority, without overlaps."""
    rank = frequency()
    taken: set[str] = set()
    slices: list[tuple[str, str]] = []

    def add(name: str, chars, size: int = 0) -> None:
        fresh = [c for c in dict.fromkeys(chars) if c not in taken and is_han(c)]
        taken.update(fresh)
        if not fresh:
            return
        if not size or len(fresh) <= size * 1.3:
            slices.append((name, ''.join(fresh)))
            return
        for i in range(0, len(fresh), size):
            slices.append((f'{name}-{i // size + 1}', ''.join(fresh[i:i + size])))

    def ordered(table: dict[str, int], keep=lambda lv: True):
        return sorted((c for c, lv in table.items() if keep(lv)), key=lambda c: (table[c], rank.get(c, 10**6), c))

    chrome = list(CHROME_HAN)
    for pattern in CHROME_FILES:
        for p in sorted(SRC.glob(pattern)):
            if '.test.' not in p.name:
                chrome += han(p.read_text(encoding='utf-8'))
    add('core', chrome)
    level = cs['level']
    h1 = ordered(level, lambda lv: lv == 1)
    add('h1a', h1[:HSK1_FIRST])
    add('h1b', h1[HSK1_FIRST:])
    add('h1p', ordered(cs['parts'], lambda lv: lv <= 2))
    for lv in (2, 3, 4, 5, 6, 7):
        add(f'h{lv}', ordered(level, lambda x, lv=lv: x == lv), CHUNK)
    tsx, data = source_text()
    components = han((SRC / 'core' / 'data' / 'components.ts').read_text(encoding='utf-8'))
    add('comp', ordered(cs['parts']) + components, CHUNK)
    add('trad', ordered(cs['trad']), CHUNK)
    add('rest', ordered(level) + list(tsx) + list(cs['other']) + list(data), CHUNK)
    return slices


# --- fonts ----------------------------------------------------------------------------------------

def files_for(package: str, weight: int) -> list[Path]:
    d = MODULES / package / 'files'
    main = d / f'{package}-chinese-simplified-{weight}-normal.woff2'
    extra = sorted(d.glob(f'{package}-[0-9]*-{weight}-normal.woff2'), key=lambda p: p.name)
    return [main, *extra]


def master_font(package: str, weight: int) -> tuple[bytes, set[int]]:
    """One font with every glyph of the package: the simplified file plus what only the numbered
    Google slices have (traditional forms, rare components). Returns (sfnt bytes, main codepoints)."""
    main_path, *extra = files_for(package, weight)
    font = TTFont(main_path)
    cmap = dict(font.getBestCmap())
    main_cps = set(cmap)
    order = list(font.getGlyphOrder())
    glyf, hmtx = font['glyf'], font['hmtx']
    vmtx = font['vmtx'] if 'vmtx' in font else None
    added = 0
    glyph_count = len(order)
    for path in extra:
        src = TTFont(path)
        new = {cp: g for cp, g in src.getBestCmap().items() if cp not in cmap and (0x2E80 <= cp <= 0x9FFF or 0xF900 <= cp <= 0xFAFF or 0xFF00 <= cp <= 0xFFEF or cp >= 0x20000)}
        if not new:
            continue
        glyph_set = src.getGlyphSet()
        for cp, gname in sorted(new.items()):
            if glyph_count >= 0xFFFF:
                break
            rec = DecomposingRecordingPen(glyph_set)
            glyph_set[gname].draw(rec)
            pen = TTGlyphPen(None)
            rec.replay(pen)
            name = f'u{cp:05X}x'
            glyf.glyphs[name] = pen.glyph()
            order.append(name)
            hmtx.metrics[name] = src['hmtx'].metrics[gname]
            if vmtx is not None:
                vmtx.metrics[name] = src['vmtx'].metrics[gname] if 'vmtx' in src else (font['head'].unitsPerEm, 0)
            cmap[cp] = name
            glyph_count += 1
            added += 1
    font.setGlyphOrder(order)
    glyf.glyphOrder = order
    for table in font['cmap'].tables:
        if not table.isUnicode():
            continue
        if table.format == 4:
            table.cmap = {cp: g for cp, g in cmap.items() if cp <= 0xFFFF}
        else:
            table.cmap = dict(cmap)
    if 'post' in font:
        font['post'].formatType = 3.0
    # Vertical metrics and layout tables are not used for horizontal Han text and would need the
    # appended glyphs too.
    for tag in ('vhea', 'vmtx', 'BASE', 'STAT', 'GSUB'):
        if tag in font:
            del font[tag]
    buf = io.BytesIO()
    font.flavor = None
    font.save(buf)
    print(f'  {package} {weight}: {len(main_cps)} + {added} glyphs')
    return buf.getvalue(), main_cps


def write_subset(data: bytes, cps: list[int], path: Path) -> int:
    opts = subset.Options()
    opts.flavor = 'woff2'
    opts.name_IDs = ['*']
    opts.notdef_outline = True
    opts.hinting = True
    font = subset.load_font(io.BytesIO(data), opts)
    s = subset.Subsetter(opts)
    s.populate(unicodes=cps)
    s.subset(font)
    subset.save_font(font, path, opts)
    return path.stat().st_size


def ranges(cps: list[int], filler=lambda cp: False) -> str:
    """CSS unicode-range. `filler(cp)` marks code points that may be claimed without harm (a later,
    higher priority rule owns them), which lets neighbouring ranges merge and keeps the CSS small."""
    out: list[list[int]] = []
    for cp in sorted(cps):
        if out and all(filler(x) for x in range(out[-1][1] + 1, cp)) and cp - out[-1][1] <= 64:
            out[-1][1] = cp
        else:
            out.append([cp, cp])
    return ','.join(f'U+{a:X}' if a == b else f'U+{a:X}-{b:X}' for a, b in out)


def face(family: str, weight: int, file: str, unicode_range: str) -> str:
    return (f"@font-face{{font-family:'{family}';font-style:normal;font-weight:{weight};font-display:swap;"
            f"src:url(./{file}) format('woff2');unicode-range:{unicode_range}}}\n")


def licence() -> str:
    head = ('Fonts in this folder are subsets of fonts distributed under the SIL Open Font License 1.1\n'
            '(made by scripts/build-fonts.py, outlines unchanged):\n\n'
            '- Noto Serif SC: (c) 2017-2024 Adobe (http://www.adobe.com/)\n'
            '- Ma Shan Zheng: Copyright 2018 The MaShanZheng Project Authors (https://github.com/googlefonts/mashanzheng)\n'
            '- Noto Serif: Copyright 2022 The Noto Project Authors (https://github.com/notofonts/latin-greek-cyrillic)\n'
            '- Be Vietnam Pro: Copyright 2021 The Be Vietnam Pro Project Authors (https://github.com/bettergui/BeVietnamPro)\n\n')
    text = (MODULES / 'ma-shan-zheng' / 'LICENSE').read_text(encoding='utf-8')
    start = text.find('-----------')
    return head + text[start:]


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('--bundle', type=Path, help='saved GET /bundle response')
    args = ap.parse_args()

    charset_path = OUT / 'charset.json'
    if args.bundle:
        cs = bundle_charset(args.bundle)
    elif charset_path.exists():
        cs = json.loads(charset_path.read_text(encoding='utf-8'))
    else:
        sys.exit('first run needs --bundle')

    shutil.rmtree(OUT, ignore_errors=True)
    OUT.mkdir(parents=True)
    charset_path.write_text(json.dumps(cs, ensure_ascii=False, sort_keys=True, separators=(',', ':')) + '\n', encoding='utf-8')
    (OUT / 'OFL.txt').write_text(licence(), encoding='utf-8')

    slices = plan_slices(cs)
    known = {ord(c) for _, chars in slices for c in chars}
    css: dict[tuple[str, str], str] = {}  # (slice, face) -> rule
    order: list[str] = []  # slice names, lowest priority first

    for family, package, weight, prefix in FACES:
        data, main_cps = master_font(package, weight)
        have = set(TTFont(io.BytesIO(data)).getBestCmap())
        claimed: set[int] = set()  # owned by a higher priority slice
        total = 0

        def emit(name: str, cps: list[int], unicode_range: str) -> None:
            nonlocal total
            file = f'{prefix}-{name}.woff2'
            total += write_subset(data, cps, OUT / file)
            css[(name, prefix)] = face(family, weight, file, unicode_range)
            if name not in order:
                order.append(name)

        planned: list[tuple[str, list[int]]] = []
        for name, chars in slices:
            cps = [ord(c) for c in chars if ord(c) in have]
            if name == 'core':
                cps += [cp for cp in have if is_core(cp)]
            if cps:
                planned.append((name, sorted(set(cps))))
        for name, cps in planned:
            # A code point missing from this font may be swallowed by a range only if the app never
            # shows it, otherwise the slice would be downloaded just to find nothing in it.
            emit(name, cps, ranges(cps, lambda cp: cp in claimed or (cp not in have and cp not in known)))
            claimed.update(cps)

        # Last resort: everything else, same typeface, in code point blocks declared first.
        leftover = sorted(have - claimed)
        blocks: list[tuple[str, list[int], str]] = []
        for i, (a, b) in enumerate(BLOCKS):
            cps = [cp for cp in leftover if a <= cp <= b]
            if cps:
                blocks.append((f'x{i:02d}', cps, f'U+{a:X}-{b:X}'))
        misc = [cp for cp in leftover if not any(a <= cp <= b for a, b in BLOCKS)]
        if misc:
            blocks.append(('xmisc', misc, ranges(misc, lambda cp: cp in claimed or cp not in have)))
        for name, cps, unicode_range in blocks:
            emit(name, cps, unicode_range)
        print(f'  {prefix}: {total / 1e6:.2f} MB in total')

    priority = ['rest', 'trad', 'comp', 'h7', 'h6', 'h5', 'h4', 'h3', 'h2', 'h1p', 'h1b', 'h1a', 'core']

    def key(name: str) -> tuple[int, str]:
        if name.startswith('x'):
            return (-1, name)
        return (priority.index(name.split('-')[0]), name)

    out = ['/* Generated by scripts/build-fonts.py, do not edit. Licence: OFL.txt. */\n']
    for name in sorted(order, key=key):
        # The three faces of a slice stay together so the repeated ranges compress well.
        out += [css[(name, prefix)] for *_, prefix in FACES if (name, prefix) in css]

    for family, package, weights in PINYIN_FACES:
        for weight in weights:
            source = MODULES / package / 'files' / f'{package}-latin-ext-{weight}-normal.woff2'
            have = TTFont(source).getBestCmap()
            cps = sorted(ord(c) for c in PINYIN if ord(c) in have)
            font = TTFont(source)
            font.flavor = None
            buf = io.BytesIO()
            font.save(buf)
            file = f'pinyin-{package}-{weight}.woff2'
            write_subset(buf.getvalue(), cps, OUT / file)
            out.append(face(family, weight, file, ranges(cps)))

    (OUT / 'han.css').write_text(''.join(out), encoding='utf-8')
    files = list(OUT.glob('*.woff2'))
    print(f'{len(files)} files, {sum(f.stat().st_size for f in files) / 1e6:.2f} MB, han.css {(OUT / "han.css").stat().st_size / 1e3:.0f} KB')


if __name__ == '__main__':
    main()
