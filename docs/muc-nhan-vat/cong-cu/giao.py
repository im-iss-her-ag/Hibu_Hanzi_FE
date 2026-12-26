"""Xuất đề bài riêng cho từng người từ giao-viec-11.md và nhom-chu.md.  python3 cong-cu/giao.py V7   hoặc   python3 cong-cu/giao.py tatca"""
import os, re, sys
G = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TAM = '/tmp/claude-1000/s/063817514659/scratchpad'
gv = open(f'{G}/giao-viec-11.md').read()
kb = open(f'{G}/../muc-dien/nhom-chu.md').read().split('# Để sau')[0]
BANG = {m[1]: (m[2].strip(), m[3].strip(), m[4], m[5]) for m in re.finditer(r'^\| (V\d+) \| ([^|]+) \| (\S+) \| `([^`]+)` \| (\d) \|', gv, re.M)}
chung = gv.split('<!-- CHUNG -->')[1].split('<!-- HET CHUNG -->')[0].strip()
rieng = {m[1]: m[2].strip() for m in re.finditer(r'^### (V\d+)\. (.*?)(?=^### V|\Z)', gv, re.M | re.S)}
dong, y = {}, {}
for k in re.split(r'\n(?=## \d+\. )', kb)[1:]:
    so = re.match(r'## (\d+)\. ([^\n(]+)', k); y[so[1]] = (so[2].strip(), re.search(r'\*\*Ý chung:\*\* (.+)', k))
    for m in re.finditer(r'^- \*\*(.)\*\* .+$', k, re.M): dong[m[1]] = (so[1], m[0])
def xuat(v):
    ten, chu, tep, dot = BANG[v]; nhom = sorted({dong[c][0] for c in chu}, key=int)
    r = [f'# Đề bài của {v}: {ten}', f'Bạn vẽ {len(chu)} chữ **{chu}**, chỉ sửa tệp `{tep}` (đã tạo sẵn, đã được nạp). Thư mục làm việc: `{G}`. Thư mục tạm: `{TAM}/{v}/`.',
         '## A. Kịch bản của chủ dự án (nguyên văn)', *[f'**Ý chung nhóm {n}, {y[n][0]}:** {y[n][1][1] if y[n][1] else ""}' for n in nhom], '\n'.join(f'{dong[c][1]}  _(nhóm {dong[c][0]})_' for c in chu),
         '## B. Quyết định của main cho phần này', rieng[v], '# Phần chung cho mọi người', chung,
         '## 10. Ai vẽ gì\n\n' + '\n'.join(f'- {k}: {a}, `{t}`, đợt {d}' + (' (đã xong hoặc đang làm trước bạn, dùng lại được)' if d < dot else '') for k, (a, c, t, d) in BANG.items() if k != v)]
    if '<!-- BAI HOC -->' in gv: r.append(gv.split('<!-- BAI HOC -->')[1].strip())
    os.makedirs(f'{TAM}/{v}', exist_ok=True); p = f'{TAM}/{v}/de-bai.md'; open(p, 'w').write('\n\n'.join(r) + '\n'); return p, sum(map(len, r))
if __name__ == '__main__':
    al = ''.join(b[1] for b in BANG.values()); tat = [c for c, (n, _) in dong.items() if int(n) >= 28]
    assert len(al) == len(set(al)) == len(tat) == 340 and set(al) == set(tat), (len(al), set(al) ^ set(tat))
    assert set(BANG) == set(rieng), set(BANG) ^ set(rieng)
    for v in (BANG if sys.argv[1] == 'tatca' else sys.argv[1:]): print(*xuat(v))
