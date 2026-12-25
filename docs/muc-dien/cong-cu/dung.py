#!/usr/bin/env python3
"""Sinh dữ liệu cho xem.html và bản đọc h1..h5.md từ kịch bản canh/h*.txt.
Dùng: python3 cong-cu/dung.py [cấp ...]   (mặc định: mọi cấp đã có kịch bản)"""
import json, os, re, sys
G = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def doc(L):
    s = open(f'{G}/du-lieu/h{L}.js', encoding='utf8').read()
    return json.loads(s[s.index('] = ') + 4:])
def ghi(L, ds):
    open(f'{G}/du-lieu/h{L}.js', 'w', encoding='utf8').write(f'(window.DL ??= {{}})[{L}] = [\n' + ',\n'.join(json.dumps(d, ensure_ascii=False, separators=(',', ':')) for d in ds) + '\n]\n')
def canh(L):
    r = {}
    for i, l in enumerate(open(f'{G}/canh/h{L}.txt', encoding='utf8'), 1):
        c = l.rstrip('\n').split('|')
        if len(c) != 5: sys.exit(f'h{L}.txt dòng {i}: cần 5 cột, có {len(c)}: {l[:60]}')
        if c[0] in r: sys.exit(f'h{L}.txt dòng {i}: trùng chữ {c[0]}')
        if c[1] not in 'BDG': sys.exit(f'h{L}.txt dòng {i}: phần phải là B, D hoặc G')
        r[c[0]] = c
    return r
PHAN = {'B': 'Biểu tượng', 'D': 'Dịch nghĩa', 'G': 'Giải thích'}
if __name__ == '__main__':
    for L in map(int, sys.argv[1:] or [x for x in '12345' if os.path.exists(f'{G}/canh/h{x}.txt')]):
        ds, k = doc(L), canh(L)
        thieu = [d['c'] for d in ds if d['c'] not in k]; du = set(k) - {d['c'] for d in ds}
        if thieu or du: print(f'H{L}: thiếu {len(thieu)} {"".join(thieu)[:80]} | dư {"".join(du)}')
        for d in ds:
            if d['c'] in k: _, d['p'], d['v'], d['x'], d['t'] = k[d['c']]
        ghi(L, ds)
        md = [f'# H{L}: kịch bản {len(k)} chữ\n', f'Sinh tự động từ `canh/h{L}.txt` bằng `dung.py`. Sửa kịch bản ở tệp gốc, không sửa tệp này.\n']
        for p in 'BDG':
            n = [d for d in ds if d.get('p') == p]
            if not n: continue
            md += [f'\n## Mực {PHAN[p].lower()} ({len(n)} chữ)\n', '| Chữ | Đọc | Nghĩa | Mảnh | Cảnh diễn |', '|---|---|---|---|---|']
            md += [f"| {d['c']} | {d['py']}, {d['hv']} | {d['n']} | {' '.join(m[0] for m in d['m'])} | {d['t']} |" for d in n]
        open(f'{G}/h{L}.md', 'w', encoding='utf8').write('\n'.join(md) + '\n')
        print(f'H{L}: {len(k)} cảnh', {p: sum(1 for d in ds if d.get('p') == p) for p in 'BDG'})
