# TodayScheduleCard 계약

> 홈 카드 · 오늘 일정이에요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `Card/TodaySchedule` (node `751:1633`) |
| 코드 | `src/components/TodayScheduleCard/` |
| 먼저 필요한 것 | `tokens.css` |
| 쓰이는 곳 | 홈 |

## 1. 어디에서 가져오나

```tsx
import { TodayScheduleCard } from './ui';
import type { TodayScheduleCardProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| events | TodayEvent[] | **필수** | `{ id, time, title, place? }` |
| title · emptyText | string | — | — |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| 1~10 글자 | `events` 배열 | ❌ | 개수 제한 없이. |

## 4. 쓰는 원칙


## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] 목록 머리(열 이름)가 따로 있으면 열 너비가 같은가

## 6. 정상 사용 예시

```tsx
<TodayScheduleCard events={today} />
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 제목 | `<h2>` | ✅ |
| 장소 글자 | 4.5:1 | ❌ muted 3.77 — 캡션 아님(14px 이상·머리 글자): tertiary로 바꿀 것 |

## 9. 알려진 문제와 할 일

1. Figma는 두 줄 글자(40)가 35px 칸을 넘쳐요. 코드는 Figma 높이에 맞췄어요.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
