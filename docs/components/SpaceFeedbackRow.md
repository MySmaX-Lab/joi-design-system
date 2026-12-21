# SpaceFeedbackRow 계약

> 공간 온도 의견 한 줄이에요(덥다 6 · 춥다 1).

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `Row/SpaceFeedback` (node `745:10161`) |
| 코드 | `src/components/SpaceFeedbackRow/` |
| 먼저 필요한 것 | `tokens.css` |
| 쓰이는 곳 | 관리자 공간 의견 목록 |

## 1. 어디에서 가져오나

```tsx
import { SpaceFeedbackRow } from './ui';
import type { SpaceFeedbackRowProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| votes | FeedbackVote[] | **필수** | `{ kind: 'hot'|'cold', label, count }` |
| level | { label, tone: 'high'|'low' } | — | 높음/낮음 |
| 나머지 | — | — | SpaceRequestRow와 같아요 |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Vote 1/2 · Show vote 2 | `votes` | ❌ | 배열로 받아요. |
| Show level | `level` | ❌ | 주면 보여요. |

## 4. 쓰는 원칙

1. 고른 줄은 `selected`.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] 목록 머리(열 이름)가 따로 있으면 열 너비가 같은가

## 6. 정상 사용 예시

```tsx
<SpaceFeedbackRow status={{ label: '확인 중', tone: 'brand' }} space="316호 사무실" floor="3층" votes={[{ kind: 'hot', label: '덥다', count: 6 }]} temperature="27.6°C" time="45분 전" />
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 누르는 줄 | `onClick`을 주면 줄 전체가 `<button>`이 되고 고른 줄은 `aria-current` | ✅ |
| 의견 점 색 | 색만으로 구분하지 않음(덥다/춥다 글자 있음) | ✅ |

## 9. 알려진 문제와 할 일

1. 의견 점 색 #E8896B · #7FA8F0은 Figma에 변수가 없어요 — 질문 목록.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
