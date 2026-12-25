"""python3 kiem.py 2 3 : kiểm chỉ số nét, nét bị bỏ sót, câu tả dài, trùng vật chính"""
import sys,json,re,collections
import os
O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','')
for L in sys.argv[1:]:
    ds={}
    for l in open(O+f'du-lieu/h{L}.js',encoding='utf8'):
        if l.startswith('{'): d=json.loads(l.rstrip().rstrip(',')); ds[d['c']]=d
    dai=[];son=collections.Counter()
    for c,d in ds.items():
        if not d.get('v'): continue
        n=len(d['net']); ke=0; phu=set()
        for tk in d['v'].split():
            m=re.match(r'([\d,-]+):',tk)
            if m:
                for x in m[1].split(','):
                    a,*b=x.split('-'); r=range(int(a),int(b[0] if b else a)+1)
                    for i in r:
                        if i>=n: print(L,c,'nét',i,'>=',n)
                        if i in phu: print(L,c,'trùng nét',i)
                        phu.add(i)
            else:
                if ke>=len(d['m']): print(L,c,'thừa vai',tk); continue
                o=set(d['m'][ke][1])
                if o&phu: print(L,c,'vai',tk,'giành nét đã có vai:',sorted(o&phu),'(ghi rõ chỉ số nét)')
                phu|=o; ke+=1
        thieu=[i for i in range(n) if i not in phu]
        if thieu and ':' not in d['v'].split('+')[0]: print(L,c,'nét không có vai (giữ nguyên):',thieu)
        so=len(d['t'].split())
        if so>27: dai.append(f'{c}{so}')
        do=len(re.findall(r'\*|#son',d['v']+d['x']))
        if do==0 and '$r' : son['không đỏ:'+c]+=1
        if do>1: son['nhiều đỏ:'+c]+=1
    print('H'+L,'câu dài',dai); print(' ',' '.join(son))
