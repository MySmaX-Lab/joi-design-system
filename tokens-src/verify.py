import json, re
fig = json.load(open('figma_resolved.json'))
css = open('out/tokens.css').read()
decl = dict(re.findall(r'^\s*(--[a-z0-9-]+):\s*([^;]+);', css, re.M))
def res_css(n, d=0):
    v = decl[n].strip()
    m = re.fullmatch(r'var\((--[a-z0-9-]+)\)', v)
    return res_css(m.group(1), d+1) if m else v
def norm(v):
    m = re.fullmatch(r'rgb\((\d+) (\d+) (\d+) / ([\d.]+)\)', v)
    if m: return '#%02x%02x%02x@%s' % (int(m[1]), int(m[2]), int(m[3]), round(float(m[4]), 2))
    if v.endswith('px'): x = float(v[:-2]); return int(x) if x.is_integer() else x
    return v
bad = []
for k, fv in fig['vars'].items():
    n = re.fullmatch(r'var\((--[a-z0-9-]+)\)', k).group(1)
    if n not in decl: bad.append(('missing', n)); continue
    cv = norm(res_css(n))
    if isinstance(fv, float) and fv.is_integer(): fv = int(fv)
    if cv != fv: bad.append((n, cv, fv))
print('CSS vs Figma variables:', len(fig['vars']), 'checked, mismatches:', bad)
extra = [n for n in decl if n.startswith('--') and 'var(' + n + ')' not in fig['vars'] and not n.startswith(('--font', '--shadow'))]
print('CSS-only vars (not in Figma):', extra)
# shadows
for s in fig['shadows']:
    name, spec = s.split('|'); x, y, b, sp, c = spec.split(',')
    col, a = c.split('@')
    exp = f"{x}px {y}px {b}px {sp}px rgb({int(col[1:3],16)} {int(col[3:5],16)} {int(col[5:7],16)} / {float(a):g})"
    got = decl['--' + name.replace('/', '-')]
    print('shadow', name, 'OK' if got == exp else f'MISMATCH {got} != {exp}')
# JSON alias + name checks
tok = json.load(open('out/tokens.json'))
def walk(t, p=()):
    for k, v in t.items():
        if k.startswith('$'): continue
        assert not set('{}.') & set(k), ('bad name', p + (k,))
        if isinstance(v, dict) and '$value' in v: yield p + (k,), v
        elif isinstance(v, dict): yield from walk(v, p + (k,))
leaves = dict(walk(tok))
def get(path): 
    t = tok
    for k in path.split('.'): t = t[k]
    assert '$value' in t; return t
unres = []
for p, v in leaves.items():
    vals = [v['$value']] if isinstance(v['$value'], str) else [x for x in (v['$value'].values() if isinstance(v['$value'], dict) else []) if isinstance(x, str)]
    for s in vals:
        m = re.fullmatch(r'\{(.+)\}', s)
        if m:
            try: get(m.group(1))
            except Exception: unres.append((p, s))
    if v.get('$type') == 'color' and isinstance(v['$value'], dict):
        assert all(0 <= c <= 1 for c in v['$value']['components'])
print('JSON tokens:', len(leaves), 'unresolved aliases:', unres)
