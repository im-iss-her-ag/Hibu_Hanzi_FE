"""python3 thay.py N <<'E'  — thay cả dòng cảnh trong canh/hN.txt theo chữ đầu dòng"""
import sys, re, os
n = sys.argv[1]; p = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'canh', f'h{n}.txt')
moi = {l.split('|')[0]: l for l in sys.stdin.read().splitlines() if l.strip()}
ls = open(p, encoding='utf8').read().split('\n'); thay = set()
for i, l in enumerate(ls):
    c = l.split('|')[0]
    if c in moi: ls[i] = moi[c]; thay.add(c)
for c, l in moi.items():
    if l.count('|') != 4: print('SAI CỘT', c, l.count('|'))
print('đã thay', len(thay), 'thiếu', set(moi) - thay)
open(p, 'w', encoding='utf8').write('\n'.join(ls))
