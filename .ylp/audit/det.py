import re,json,sys
f=sys.argv[1]; ids=sys.argv[2:]
t=open(f,encoding='utf8').read()
d=json.loads(re.search(r'window\.__LIGHTHOUSE_JSON__ = (\{.*?\});</script>',t,re.S).group(1))
for i in ids:
    a=d['audits'][i]; print('##',i,a.get('displayValue',''))
    for it in a.get('details',{}).get('items',[])[:8]:
        print('  ',json.dumps(it)[:420])
