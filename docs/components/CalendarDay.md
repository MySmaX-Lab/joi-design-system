# CalendarDay 계약

> 월간 달력 날짜 칸이에요. 일정 막대를 children으로.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `CalendarDay` (node `748:6593`) |
| 코드 | `src/components/CalendarDay/` |
| 먼저 필요한 것 | `tokens.css` |
| 쓰이는 곳 | 일정 월간 보기 |

## 1. 어디에서 가져오나

```tsx
import { CalendarDay } from './ui';
import type { CalendarDayProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| day | number | **필수** | — |
| state | 'default'\|'outside'\|'selected'\|'today' | 'default' | — |
| label | string | — | 낭독기용 전체 날짜 |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| State | `state` | ✅ | — |

## 4. 쓰는 원칙

1. 달력 표는 `role="grid"` + 줄은 `role="row"`.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] 목록 머리(열 이름)가 따로 있으면 열 너비가 같은가

## 6. 정상 사용 예시

```tsx
<CalendarDay day={18} state="today" label="12월 18일 금요일"><CalendarEvent title="디자인 리뷰" /></CalendarDay>
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 역할 | gridcell · aria-selected · aria-current=date | ✅ |
| 고른 칸 테두리 | 3:1 | ✅ 3.57 |

## 9. 알려진 문제와 할 일

1. 고른 칸 색 #EAF0FF · #6876D6은 Figma에 변수가 없어요 — 질문 목록.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
