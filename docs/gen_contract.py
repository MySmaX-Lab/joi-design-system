"""계약 문서 생성기. docs/specs/*.py 의 SPEC(사전)을 읽어 docs/components/<이름>.md 를 만들어요.
사용: python3 docs/gen_contract.py docs/specs/batch1.py
SPEC 키: name, figma, node, summary, files, needs, used_in, props[(prop,type,default,values)],
mapping[(figma,code,one,why)], rules[], checks{grep:[(설명,명령)], list:[]}, examples(str), anti[(반례,문제,바꿈)],
a11y[(항목,요구,상태)], issues[], log"""
import runpy, sys, os

def table(head, rows):
    out = ['| ' + ' | '.join(head) + ' |', '|' + '---|' * len(head)]
    out += ['| ' + ' | '.join(str(c) for c in r) + ' |' for r in rows]
    return '\n'.join(out)

def render(s):
    L = [f"# {s['name']} 계약", '', f"> {s['summary']}", '']
    L.append(table(['항목', '값'], [
        ['상태', s.get('status', '사용 가능 (v0.5, 2026-12-18)')],
        ['Figma', f"`{s['figma']}` (node `{s['node']}`)"],
        ['코드', s['files']],
        ['먼저 필요한 것', s['needs']],
        ['쓰이는 곳', s['used_in']],
    ]))
    L += ['', '## 1. 어디에서 가져오나', '', '```tsx', f"import {{ {s['name']} }} from './ui';", f"import type {{ {s['name']}Props }} from './ui';", '```', '']
    L += ['## 2. 속성과 만들 수 있는 값', '', table(['prop', '타입', '기본값', '만들 수 있는 값'], s['props']), '']
    L += ['## 3. Figma 속성 ↔ 코드 prop 대응표', '', table(['Figma 속성', '코드 prop', '일대일?', '그렇게 한 이유'], s['mapping']), '']
    L += ['## 4. 쓰는 원칙', ''] + [f'{i}. {r}' for i, r in enumerate(s['rules'], 1)] + ['']
    L += ['## 5. 제대로 썼는지 확인하는 법', '', '- **타입 검사** `npx tsc --noEmit`: ' + s['checks'].get('tsc', '필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.')]
    if s['checks'].get('grep'):
        L.append('- **검색**')
        L.append('  ```bash')
        for d, c in s['checks']['grep']:
            L.append(f'  # {d}')
            L.append(f'  {c}')
        L.append('  ```')
    if s['checks'].get('list'):
        L.append('- **리뷰 체크리스트**: ' + ' '.join(f'[ ] {x}' for x in s['checks']['list']))
    L += ['', '## 6. 정상 사용 예시', '', '```tsx', s['examples'].strip(), '```', '']
    L += ['## 7. 시스템을 우회하는 반례', '', table(['반례', '무엇이 문제인가', '이렇게 바꿔요'], s['anti']), '']
    L += ['## 8. 접근성 요구사항', '', table(['항목', '요구사항', '지금 상태'], s['a11y']), '']
    L += ['## 9. 알려진 문제와 할 일', ''] + ([f'{i}. {x}' for i, x in enumerate(s['issues'], 1)] or ['없음.']) + ['']
    L += ['## 바뀐 기록', '', table(['날짜', '내용'], [['2026-12-18', s.get('log', '첫 작성 (v0.5)')]]), '']
    return '\n'.join(L)

if __name__ == '__main__':
    mod = runpy.run_path(sys.argv[1])
    os.makedirs('docs/components', exist_ok=True)
    for spec in mod['SPECS']:
        path = f"docs/components/{spec['name']}.md"
        open(path, 'w').write(render(spec))
        print('wrote', path)
