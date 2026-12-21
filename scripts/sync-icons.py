"""Figma REST API로 Icon/* · Logo/* 컴포넌트 SVG를 받아 scripts/figma-icons.json을 갱신하고 icons.tsx를 다시 만들어요.
(이미지 내보내기 API는 모든 요금제에서 돼요.) 사용: FIGMA_TOKEN=… npm run sync:icons
Figma 밖에서 만든 아이콘(source 항목이 있는 것)은 그대로 둬요."""
import json, os, subprocess, sys, urllib.request
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(root)
FILE = 'ANI8mhqiZ2X47LAFzmAsVw'; token = os.environ.get('FIGMA_TOKEN') or sys.exit('FIGMA_TOKEN이 필요해요 (Figma 설정 → 개인 액세스 토큰, file_content:read)')
def get(url):
    req = urllib.request.Request(url, headers={'X-Figma-Token': token})
    with urllib.request.urlopen(req) as r: return r.read()
comps = json.loads(get(f'https://api.figma.com/v1/files/{FILE}/components'))['meta']['components']
icons = [c for c in comps if c['name'].startswith(('Icon/', 'Logo/'))]
ids = ','.join(c['node_id'] for c in icons)
urls = json.loads(get(f'https://api.figma.com/v1/images/{FILE}?ids={ids}&format=svg&svg_include_id=false'))['images']
data = json.load(open('scripts/figma-icons.json'))
keep = [i for i in data['icons'] if i.get('source')]
fresh = []
for c in icons:
    svg = get(urls[c['node_id']]).decode()
    w = float(__import__('re').search(r'width="([\d.]+)"', svg).group(1))
    fresh.append({'id': c['node_id'], 'name': c['name'], 'w': w, 'h': w, 'svg': svg.replace('#131C29', '#3B4A5E')})
data['icons'] = fresh + keep
json.dump(data, open('scripts/figma-icons.json', 'w'), ensure_ascii=False, indent=1)
subprocess.run([sys.executable, 'scripts/gen-icons.py'], check=True)
