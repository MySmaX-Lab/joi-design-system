"""Figma 내보내기(tokens-src/figma-export.json) → tokens.css · tokens.json 다시 만들기 + 검사 + 바뀐 점 요약.
사용: npm run sync:tokens"""
import json, os, re, shutil, subprocess, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(root)
src = 'tokens-src'
exp = json.load(open(f'{src}/figma-export.json'))
old = {v['name']: v for v in json.load(open(f'{src}/vars.json'))}
new = {v['name']: v for v in exp['vars']}
added = sorted(set(new) - set(old)); removed = sorted(set(old) - set(new))
changed = sorted(n for n in set(new) & set(old) if json.dumps(new[n]['val'], sort_keys=True) != json.dumps(old[n]['val'], sort_keys=True))
json.dump(exp['vars'], open(f'{src}/vars.json', 'w'), ensure_ascii=False, indent=1)
json.dump(exp['styles'], open(f'{src}/styles.json', 'w'), ensure_ascii=False, indent=1)
json.dump(exp['resolved'], open(f'{src}/figma_resolved.json', 'w'), ensure_ascii=False, indent=1)
subprocess.run([sys.executable, 'build.py'], cwd=src, check=True)
out = subprocess.run([sys.executable, 'verify.py'], cwd=src, capture_output=True, text=True); print(out.stdout.strip())
if 'mismatches: []' not in out.stdout: sys.exit('검사 실패: Figma 값과 tokens.css가 달라요')
shutil.copy(f'{src}/out/tokens.css', 'src/tokens/tokens.css'); shutil.copy(f'{src}/out/tokens.json', 'src/tokens/tokens.json')
print(f'추가 {len(added)} · 삭제 {len(removed)} · 값 변경 {len(changed)}')
for t, l in (('추가', added), ('삭제', removed), ('값 변경', changed)):
    for n in l: print(f'  {t}: {n}')
if removed: print('⚠ 삭제된 토큰은 컴포넌트에서 쓰고 있을 수 있어요: npm run check:contract로 확인하세요')
