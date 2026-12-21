"""모든 Storybook 이야기를 axe-core(WCAG 2.2 A·AA 규칙)로 검사해요.
사용: npm run build-storybook && python3 scripts/a11y-stories.py   (실패가 있으면 0이 아닌 값으로 끝나요)"""
import json, os, subprocess, sys, time
from playwright.sync_api import sync_playwright
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(root)
axe = open('node_modules/axe-core/axe.min.js').read()
stories = [s for s in json.load(open('dist-storybook/index.json'))['entries'].values() if s['type'] == 'story']
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8775', '-d', 'dist-storybook'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
report, bad = [], 0
try:
    with sync_playwright() as pw:
        exe = os.environ.get('CHROME_PATH', '/usr/bin/google-chrome')  # CI에서는 CHROME_PATH=''로 Playwright 기본 크로뮴을 써요
        b = pw.chromium.launch(executable_path=exe) if exe else pw.chromium.launch(); pg = b.new_page(viewport={'width': 1280, 'height': 900})
        for s in stories:
            pg.goto(f"http://127.0.0.1:8775/iframe.html?id={s['id']}&viewMode=story"); pg.wait_for_selector('#storybook-root > *', state='attached', timeout=10000); pg.wait_for_timeout(150)
            pg.add_script_tag(content=axe)
            r = pg.evaluate("""async () => { const r = await axe.run('#storybook-root', { runOnly: { type: 'tag', values: ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa'] } });
              return r.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.length, why: v.nodes[0] && v.nodes[0].failureSummary.split('\\n')[1] })) }""")
            # 알고 둔 예외: text/neutral/muted(#73859d) 대비 3.77 — 2026-12-21 디자인 결정으로 유지(질문 4·9·13·14번). 경고로만 보여요
            pending = [v for v in r if v['id'] == 'color-contrast' and '#73859d' in (v['why'] or '')]
            r = [v for v in r if v not in pending]
            for v in pending: print(f"(유지 결정) {s['id']}: muted 글자 대비 {v['nodes']}곳")
            if r: bad += 1
            report.append({'story': s['id'], 'violations': r})
        b.close()
finally:
    srv.terminate()
json.dump(report, open('docs/a11y-report.json', 'w'), ensure_ascii=False, indent=1)
for x in report:
    for v in x['violations']: print(f"{x['story']}: {v['id']} ({v['impact']}, {v['nodes']}곳) {v['why'] or ''}")
print(f'이야기 {len(report)}개 중 위반 {bad}개')
sys.exit(1 if bad else 0)
