import re,json,sys,glob,collections
mode=sys.argv[1]
cnt=collections.defaultdict(list)
for f in glob.glob(f'unlighthouse-{mode}/reports/**/lighthouse.html',recursive=True):
    t=open(f,encoding='utf8').read()
    m=re.search(r'window\.__LIGHTHOUSE_JSON__ = (\{.*?\});</script>',t,re.S)
    d=json.loads(m.group(1))
    for k,c in d['categories'].items():
        for r in c['auditRefs']:
            a=d['audits'][r['id']]
            if a['score'] is not None and a['score']<0.9 and a['scoreDisplayMode'] in('binary','numeric') and r['weight']>0:
                cnt[(k,r['id'])].append((f.split('reports')[1][:40],a.get('displayValue','')))
for k,v in sorted(cnt.items(),key=lambda x:-len(x[1])): print(k,len(v),v[0])
