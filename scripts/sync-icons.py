"""Figma Components 페이지의 Icon/* · Logo/* 컴포넌트 SVG로 scripts/figma-icons.json을 갱신하고 icons.tsx를 다시 만들어요.

두 가지 길이 있어요.
  1) 토큰으로:   FIGMA_TOKEN=… npm run sync:icons
     토큰 권한(scope)은 file_content:read 하나면 돼요. 라이브러리 '게시'가 필요 없어요.
     (예전에 쓰던 /components API는 게시된 컴포넌트만 돌려줘서 바꿨어요.)
  2) 토큰 없이:  Claude가 Figma MCP로 scripts/figma/export-icons.js를 실행해 결과를 JSON으로 저장한 뒤
                 python3 scripts/sync-icons.py --from <저장한 JSON>
Figma 밖에서 만든 아이콘(source 항목이 있는 것)은 그대로 둬요.
바뀐 아이콘 · 새 아이콘 · 없어진 아이콘을 화면에 보여 줘요."""
import json, os, re, subprocess, sys, urllib.request

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(root)
FILE, PAGE = 'ANI8mhqiZ2X47LAFzmAsVw', '680:6'  # Components 페이지
NAME = re.compile(r'^(Icon|Logo)/')


def from_rest():
    token = os.environ.get('FIGMA_TOKEN') or sys.exit(
        'FIGMA_TOKEN이 필요해요 (Figma 설정 → Security → Personal access tokens, 권한 file_content:read)')

    def get(url, auth=True):
        req = urllib.request.Request(url, headers={'X-Figma-Token': token} if auth else {})
        with urllib.request.urlopen(req) as r:
            return r.read()

    doc = json.loads(get(f'https://api.figma.com/v1/files/{FILE}/nodes?ids={PAGE}'))['nodes'][PAGE]['document']
    found = []

    def walk(n, parent_type):
        if n.get('type') == 'COMPONENT' and parent_type != 'COMPONENT_SET' and NAME.match(n.get('name', '')):
            found.append(n)
        for ch in n.get('children', []):
            walk(ch, n.get('type'))

    walk(doc, None)
    if not found:
        sys.exit('Figma에서 Icon/* 컴포넌트를 하나도 찾지 못했어요. 아무것도 바꾸지 않았어요.')
    ids = ','.join(n['id'] for n in found)
    urls = json.loads(get(f'https://api.figma.com/v1/images/{FILE}?ids={ids}&format=svg&svg_include_id=false'))['images']
    out = []
    for n in found:
        box = n.get('absoluteBoundingBox') or {}
        out.append({'id': n['id'], 'name': n['name'], 'w': box.get('width'), 'h': box.get('height'),
                    'svg': get(urls[n['id']], auth=False).decode()})
    return out


def from_file(path):
    data = json.load(open(path))

    def find(x):  # MCP 결과가 한 겹 더 싸여 있어도 icons 목록을 찾아요
        if isinstance(x, str):
            try:
                return find(json.loads(x))
            except ValueError:
                return None
        if isinstance(x, dict):
            if isinstance(x.get('icons'), list):
                return x['icons']
            for v in x.values():
                r = find(v)
                if r:
                    return r
        if isinstance(x, list):
            for v in x:
                r = find(v)
                if r:
                    return r
        return None

    icons = find(data)
    if not icons:
        sys.exit(f'{path}에서 icons 목록을 찾지 못했어요.')
    return icons


args = sys.argv[1:]
raw = from_file(args[args.index('--from') + 1]) if '--from' in args else from_rest()

data = json.load(open('scripts/figma-icons.json'))
old = {i['id']: i for i in data['icons']}
keep = [i for i in data['icons'] if i.get('source')]
fresh = []
for c in raw:
    svg = c['svg'].replace('#131C29', '#3B4A5E')
    w = c.get('w') or float(re.search(r'width="([\d.]+)"', svg).group(1))
    h = c.get('h') or w
    w, h = (int(v) if float(v).is_integer() else v for v in (w, h))  # 16.0 → 16 (내보내는 길마다 표기가 달라 생기는 가짜 변경 막기)
    fresh.append({'id': c['id'], 'name': c['name'], 'w': w, 'h': h, 'svg': svg})
fresh_ids = {i['id'] for i in fresh}
added = [i['name'] for i in fresh if i['id'] not in old]
changed = [i['name'] for i in fresh if i['id'] in old and (old[i['id']]['svg'] != i['svg'] or old[i['id']]['name'] != i['name'])]
removed = [i['name'] for i in data['icons'] if not i.get('source') and i['id'] not in fresh_ids]
data['icons'] = fresh + keep
data['n'] = len(data['icons'])
json.dump(data, open('scripts/figma-icons.json', 'w'), ensure_ascii=False, indent=1)
print(f"새 아이콘 {len(added)}개: {', '.join(added) or '-'}")
print(f"바뀐 아이콘 {len(changed)}개: {', '.join(changed) or '-'}")
print(f"없어진 아이콘 {len(removed)}개: {', '.join(removed) or '-'}")
subprocess.run([sys.executable, 'scripts/gen-icons.py'], check=True)
