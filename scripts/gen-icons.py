"""Figma Icon/* 컴포넌트 SVG(cmp/icons.json) → src/icons/icons.tsx (React 컴포넌트)"""
import json, re, sys
data = json.load(open(sys.argv[1] if len(sys.argv) > 1 else 'scripts/figma-icons.json'))
def camel(attr): return re.sub(r'-([a-z])', lambda m: m.group(1).upper(), attr)
def pascal(name): return ('Logo' if name.startswith('Logo/') else 'Icon') + ''.join(p.capitalize() for p in re.split(r'[-/ ]', name.split('/', 1)[1]))
out = ["/* 자동 생성 파일이에요. Figma Components 페이지의 Icon/* 를 바꾼 뒤 scripts/gen-icons.py로 다시 만드세요. */",
       "import type { SVGProps } from 'react';", "",
       "export interface IconProps extends SVGProps<SVGSVGElement> {",
       "  /** 가로·세로 크기(px). 기본값은 Figma 원본 크기예요. 버튼 안에서는 버튼이 크기를 정해요. */",
       "  size?: number | string;", "}", ""]
names = []
for ic in sorted(data['icons'], key=lambda x: x['name']):
    svg = ic['svg']
    vb = re.search(r'viewBox="([^"]+)"', svg).group(1)
    inner = re.search(r'<svg[^>]*>(.*)</svg>', svg, re.S).group(1).strip()
    if re.search(r'#(?!3B4A5E)[0-9A-Fa-f]{6}', inner): sys.exit(f"unexpected color in {ic['name']}")
    # Figma에서 색 변수가 풀리지 않은 채 내보내지면 black/white 같은 이름 색이 와요. 그대로 두면 아이콘 색이 안 바뀌어요.
    bad = re.search(r'(?:fill|stroke)="(?!none"|#3B4A5E"|url\()([^"]+)"', re.sub(r'<(clipPath|mask)\b.*?</\1>', '', inner, flags=re.S))
    if bad: sys.exit(f"{ic['name']}: 아이콘 색이 '{bad.group(1)}'로 내보내졌어요. Figma에서 색 변수(#3B4A5E)를 다시 연결해 주세요.")
    inner = inner.replace('"#3B4A5E"', '"currentColor"')
    inner = re.sub(r'\s([a-z]+(?:-[a-z]+)+)=', lambda m: ' ' + camel(m.group(1)) + '=', inner)
    inner = re.sub(r'\n\s*', ' ', inner)
    n = pascal(ic['name']); names.append((n, ic['name']))
    w = round(ic['w'])
    out.append(f"/** Figma `{ic['name']}` ({w}px) */")
    out.append(f"export function {n}({{ size = {w}, ...props }}: IconProps) {{")
    out.append(f"  return (\n    <svg width={{size}} height={{size}} viewBox=\"{vb}\" fill=\"none\" aria-hidden=\"true\" focusable=\"false\" {{...props}}>\n      {inner}\n    </svg>\n  );\n}}\n")
open('src/icons/icons.tsx', 'w').write('\n'.join(out))
open('src/icons/index.ts', 'w').write("export * from './icons';\n")
print(len(names), 'icons:', ', '.join(n for n, _ in names))
