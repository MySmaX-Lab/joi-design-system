// Figma 변수·글자/효과 스타일 내보내기 (Plugin API).
// 쓰는 법: Figma MCP의 use_figma로 이 코드를 그대로 실행하거나, 개발용 플러그인에서 실행해요.
// 결과 JSON을 tokens-src/figma-export.json으로 저장한 뒤 `npm run sync:tokens`.
// (REST Variables API는 Enterprise 요금제에서만 열려서, 모든 요금제에서 되는 Plugin API를 써요)
const hex = (c) => '#' + [c.r, c.g, c.b].map((x) => Math.round(x * 255).toString(16).padStart(2, '0')).join('');
const cols = await figma.variables.getLocalVariableCollectionsAsync();
const colName = Object.fromEntries(cols.map((c) => [c.id, c.name]));
const all = await figma.variables.getLocalVariablesAsync();
const byId = Object.fromEntries(all.map((v) => [v.id, v]));
const first = (v) => v.valuesByMode[Object.keys(v.valuesByMode)[0]];
const resolve = (v, d = 0) => { const x = first(v); return x && x.type === 'VARIABLE_ALIAS' && d < 10 ? resolve(byId[x.id], d + 1) : x; };
const vars = all.map((v) => ({ id: v.id, col: colName[v.variableCollectionId], name: v.name, type: v.resolvedType, val: first(v), scopes: v.scopes, code: (v.codeSyntax && v.codeSyntax.WEB) || '', desc: v.description || '' }));
const resolved = {};
for (const v of all) { const r = resolve(v); const key = v.codeSyntax && v.codeSyntax.WEB; if (!key) continue;
  resolved[key] = v.resolvedType === 'COLOR' ? hex(r) + (r.a < 1 ? '@' + Math.round(r.a * 100) / 100 : '') : r; }
const bound = (s) => Object.entries(s.boundVariables || {}).map(([k, b]) => [k, (b && b.id) || null]);
const text = (await figma.getLocalTextStylesAsync()).map((s) => ({ name: s.name, desc: s.description, family: s.fontName.family, style: s.fontName.style, size: s.fontSize, lh: s.lineHeight, ls: s.letterSpacing, bound: bound(s) }));
const effectStyles = await figma.getLocalEffectStylesAsync();
const effect = effectStyles.map((s) => ({ name: s.name, desc: s.description, effects: s.effects.map((e) => ({ type: e.type, color: e.color, x: e.offset && e.offset.x, y: e.offset && e.offset.y, blur: e.radius, spread: e.spread || 0, visible: e.visible, bound: [] })) }));
const shadows = effectStyles.map((s) => { const e = s.effects[0]; return `${s.name}|${e.offset.x},${e.offset.y},${e.radius},${e.spread || 0},${hex(e.color)}@${Math.round(e.color.a * 100) / 100}`; });
return { exportedAt: new Date().toISOString(), vars, styles: { text, effect }, resolved: { vars: resolved, shadows } };
