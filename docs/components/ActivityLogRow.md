# ActivityLogRow 계약

> 처리 이력 한 줄(점 · 내용 · 시간)이에요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `Row/ActivityLog` (node `745:10272`) |
| 코드 | `src/components/ActivityLogRow/` |
| 먼저 필요한 것 | `tokens.css` |
| 쓰이는 곳 | 관리자 공간 요청 상세 |

## 1. 어디에서 가져오나

```tsx
import { ActivityLogRow } from './ui';
import type { ActivityLogRowProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| event · time | string | **필수** | — |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Event · Time | `event` · `time` | ✅ | — |

## 4. 쓰는 원칙

1. `<ol>` 안에 시간 순서대로.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] 목록 머리(열 이름)가 따로 있으면 열 너비가 같은가

## 6. 정상 사용 예시

```tsx
<ol>{log.map((l) => <ActivityLogRow key={l.id} event={l.text} time={l.time} />)}</ol>
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 목록 | `<li>` | ✅ |
| 시간 글자 | 4.5:1 | ❌ muted 3.77 — 캡션 아님(14px 이상·머리 글자): tertiary로 바꿀 것 |

## 9. 알려진 문제와 할 일

1. 점 8px은 숫자예요.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
