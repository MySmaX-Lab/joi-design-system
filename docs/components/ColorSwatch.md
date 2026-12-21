# ColorSwatch 계약

> 일정 색 고르기 칸(28 원)이에요. 묶음은 ColorSwatchGroup.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `ColorSwatch` (node `749:25305`) |
| 코드 | `src/components/ColorSwatch/` |
| 먼저 필요한 것 | `tokens.css` |
| 쓰이는 곳 | 일정 색 고르기 창 |

## 1. 어디에서 가져오나

```tsx
import { ColorSwatch } from './ui';
import type { ColorSwatchProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| color · colorName | string | **필수** | — |
| selected | boolean | false | ✓ + 테두리 |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Selected | `selected` | ✅ | — |

## 4. 쓰는 원칙


## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] 목록 머리(열 이름)가 따로 있으면 열 너비가 같은가

## 6. 정상 사용 예시

```tsx
<ColorSwatchGroup aria-label="일정 색" colors={palette} value={color} onChange={setColor} />
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 키보드 | ColorSwatchGroup이 APG 라디오 묶음처럼 ←→↑↓ | ✅ |
| ✓ 대비 | 3:1 | ⚠️ 초록(#12B886) 위 흰 ✓ 2.55 — 질문 목록 |

## 9. 알려진 문제와 할 일

없음.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
