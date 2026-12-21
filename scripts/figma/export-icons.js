// Figma 플러그인 API용 스크립트예요. (토큰 없이 아이콘을 꺼내는 길)
// Claude가 Figma MCP의 use_figma로 이 파일 내용을 실행하고, 결과를 tokens-src/figma-icons-export.json에 저장한 뒤
//   python3 scripts/sync-icons.py --from tokens-src/figma-icons-export.json
// 을 돌려요. Components 페이지의 Icon/* · Logo/* 컴포넌트를 SVG로 꺼내요.
const page = await figma.getNodeByIdAsync('680:6');
if (!page || page.type !== 'PAGE') throw new Error('Components 페이지(680:6)를 찾지 못했어요');
await figma.setCurrentPageAsync(page);
const comps = page
  .findAllWithCriteria({ types: ['COMPONENT'] })
  .filter((c) => /^(Icon|Logo)\//.test(c.name) && c.parent?.type !== 'COMPONENT_SET');
const icons = [];
for (const c of comps) {
  const svg = await c.exportAsync({ format: 'SVG_STRING' });
  icons.push({ id: c.id, name: c.name, w: c.width, h: c.height, svg });
}
return { icons };
