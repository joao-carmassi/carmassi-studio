import json,sys
d=json.load(open(sys.argv[1]))
rows=d['routes'] if 'routes' in d else d
def f(r):
    c=r['categories'];m=r['metrics']
    g=lambda k:round(c[k]['score']*100)
    return g('performance'),g('accessibility'),g('best-practices'),g('seo'),round(m['largest-contentful-paint']['numericValue']),round(m['cumulative-layout-shift']['numericValue'],3),round(m['total-blocking-time']['numericValue'])
out={}
for r in (rows if isinstance(rows,list) else [dict(path=k,**v) for k,v in rows.items()]):
    out[r['path']]=f(r)
if len(sys.argv)>2:
    json.dump(out,open(sys.argv[2],'w'))
for p,v in sorted(out.items()): print(p,*v)
