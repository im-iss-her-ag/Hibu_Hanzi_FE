"""python3 trung.py [mức=0.6] : tìm cảnh giống nhau quá mức trong cả năm cấp (so bộ vai + đồ, bỏ vị trí)"""
import sys,os,re,collections
O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','canh',''); M=float(sys.argv[1]) if len(sys.argv)>1 else .6
CHUNG={'mohoi','lapl','bui','songam','tialua','zzz','gio','khoinho','xu','tim','la','tuyet'}
D={}
for L in '12345':
    p=O+f'h{L}.txt'
    if not os.path.exists(p): continue
    for l in open(p,encoding='utf8'):
        q=l.rstrip('\n').split('|')
        if len(q)<5: continue
        t=collections.Counter()
        for tk in (q[2]+' '+q[3]).split():
            tk=re.sub(r'^[\d,-]+:','',tk); do='*' in tk; tk=re.split(r'[@~]',tk)[0]; tk=re.sub(r'[_^!<*]|\^\d+|#\w+','',tk)
            if tk.startswith('M.'):
                a=tk.split('+'); t[a[0]]+=1
                for x in a[1:]: t['+'+x]+=1
            elif tk and tk!='=' and tk not in CHUNG: t[tk]+=1
        D[(L,q[0])]=(t,q[4])
K=list(D); inv=collections.defaultdict(set)
for k in K:
    for x in D[k][0]: inv[x].add(k)
xem=set()
for k in K:
    a=D[k][0]; na=sum(a.values())
    ung=set().union(*[inv[x] for x in a if len(inv[x])<40]) if a else set()
    for j in ung:
        if j<=k or (k,j) in xem: continue
        xem.add((k,j)); b=D[j][0]; nb=sum(b.values()); g=sum((a&b).values()); h=sum((a|b).values())
        if h and g/h>=M: print(f'{g/h:.2f} H{k[0]} {k[1]} | H{j[0]} {j[1]} :: {" ".join(a)}  ||  {" ".join(b)}\n     {D[k][1]}\n     {D[j][1]}')
