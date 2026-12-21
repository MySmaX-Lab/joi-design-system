"""컴포넌트 계약 자동 검사 — `npm run check`에서 돌아요. 실패하면 0이 아닌 값으로 끝나요.

1. 컴포넌트 폴더마다: index.ts · .module.css · 계약 문서(docs/components/<이름>.md) · 이야기(stories)가 있는가
2. src/index.ts에서 내보내는가
3. CSS에 숫자 색(#hex, rgb())을 쓰면, 같은 줄 주석이나 파일 머리 주석에 그 색과 이유가 있는가
4. CSS의 var(--…)가 tokens.css에 있는 이름인가 (컴포넌트 안에서 만든 지역 변수는 빼고)
5. 화면(demo/screens)에서 <button> · <input> · <select> · <textarea>를 직접 쓰면 바로 위 줄에 `contract-ok:` 이유가 있는가
"""
import glob, os, re, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(root)
errors = []
tokens = set(re.findall(r'--([\w-]+):', open('src/tokens/tokens.css').read()))
index = open('src/index.ts').read()
for d in sorted(glob.glob('src/components/*/')):
    name = os.path.basename(d.rstrip('/'))
    for need in (f'{d}index.ts', f'{d}{name}.module.css', f'docs/components/{name}.md', f'{d}{name}.stories.tsx'):
        if not os.path.exists(need): errors.append(f'{name}: 없음 → {need}')
    if f"./components/{name}'" not in index: errors.append(f'{name}: src/index.ts에서 내보내지 않아요')
    css = f'{d}{name}.module.css'
    if not os.path.exists(css): continue
    text = open(css).read()
    head = (re.match(r'\s*/\*(.*?)\*/', text, re.S) or [None, ''])[1].lower()
    local = set(re.findall(r'(--[\w-]+)\s*:', text))
    for i, line in enumerate(text.splitlines(), 1):
        code = re.sub(r'/\*.*?\*/', '', line)
        for col in re.findall(r'#[0-9a-fA-F]{3,8}\b|rgb\([^)]*\)', code):
            if '/*' not in line and col.lower() not in head:
                errors.append(f'{css}:{i}: 숫자 색 {col} — 이유 주석이 없어요')
        for v in re.findall(r'var\((--[\w-]+)', code):
            if v[2:] not in tokens and v not in local and not re.search(r'^--(btn|ib|badge|sw|event)-|^--level$', v):
                errors.append(f'{css}:{i}: 없는 토큰 {v}')
for f in glob.glob('demo/screens/*.tsx'):
    lines = open(f).read().splitlines()
    for i, line in enumerate(lines):
        if re.search(r'<(button|input|select|textarea)\b', line) and 'contract-ok:' not in (lines[i - 1] if i else ''):
            errors.append(f'{f}:{i + 1}: 화면에서 기본 요소를 직접 써요 — 라이브러리 컴포넌트를 쓰거나 위 줄에 contract-ok: 이유')
print('\n'.join(errors) if errors else '계약 검사 통과')
print(f'컴포넌트 {len(glob.glob("src/components/*/"))}개 검사')
sys.exit(1 if errors else 0)
