"""Sinh chu.js (nét chữ và danh sách nhóm) từ muc-dien/nhom-chu.md và muc-dien/du-lieu. Chạy: python3 sinh-chu.py [số nhóm cuối]"""
import json, re, sys, os
G = os.path.dirname(os.path.abspath(__file__)) + '/../../muc-dien/'
CUOI = int(sys.argv[1]) if len(sys.argv) > 1 else 53
NGHIA = {'妇': 'người vợ, phụ nữ', '儿': 'con trai, con nhỏ', '家': 'gia đình, nhà', '您': 'ông, bà, ngài (kính trọng)', '它': 'nó (con vật, đồ vật)'}
HV = {'亲': 'thân', '咱': 'cha', '索': 'tác'}
# Chữ chỉ dùng làm hình trong cảnh (chưa có cảnh riêng), vẽ bằng DO_CANH.chuHan
THEM = '好吗爱是火车大小天月日明光前中国水吃学上下不夜思静'
d = {}
for i in range(1, 6):
    for l in open(G + f'du-lieu/h{i}.js', encoding='utf8'):
        l = l.strip().rstrip(',')
        if l.startswith('{"c":"'): j = json.loads(l); d[j['c']] = j
s = open(G + 'nhom-chu.md', encoding='utf8').read(); N = []; L = []
for m in re.split(r'\n## (?=\d+\. )', s)[1:]:
    so, ten = re.match(r'(\d+)\. (.*?) \(', m).groups()
    if int(so) > CUOI: continue
    # Từ phần 40 kịch bản không ghi H1 đến H5
    q = re.findall(r'^- \*\*(.)\*\* ([^·]+) · ([^·→]+?)(?: · H(\d))? →', m, re.M); N.append({'so': int(so), 'ten': ten, 'chu': ''.join(c for c, *_ in q)})
    for c, py, n, h in q: L.append(f'  {c}: ' + json.dumps({'py': d[c]['py'], 'hv': HV.get(c, d[c]['hv']), 'n': NGHIA.get(c, n.strip()), 'net': d[c]['net']}, ensure_ascii=False) + ',')
open(G + '../muc-nhan-vat/chu.js', 'w', encoding='utf8').write('/* Sinh bằng cong-cu/sinh-chu.py, đừng sửa tay. py: pinyin, hv: âm Hán Việt, n: nghĩa, net: đường nét (ô 1024, lật trục y quanh 900). */\nconst CHU = {\n' + '\n'.join(L) + '\n}\n/** Các hàng nút trên trang xem. */\nconst NHOM = ' + json.dumps(N, ensure_ascii=False) + '\n/** Nét của những chữ chỉ dùng làm hình trong cảnh. */\nconst NET_THEM = ' + json.dumps({c: d[c]['net'] for c in THEM}, ensure_ascii=False) + '\n')
print(len(L), [(n['so'], len(n['chu'])) for n in N])
