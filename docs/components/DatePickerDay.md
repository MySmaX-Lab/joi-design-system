# DatePickerDay 계약

> 작은 달력 날짜 칸이에요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `DatePickerDay` (node `748:6609`) |
| 코드 | `src/components/DatePickerDay/` |
| 먼저 필요한 것 | `tokens.css` |
| 쓰이는 곳 | 날짜 고르기 창 |

## 1. 어디에서 가져오나

```tsx
import { DatePickerDay } from './ui';
import type { DatePickerDayProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| day | number | **필수** | — |
| state | 'default'\|'outside'\|'holiday'\|'selected'\|'today' | 'default' | — |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| State | `state` | ✅ | — |

## 4. 쓰는 원칙

1. `aria-label`에 전체 날짜.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] 목록 머리(열 이름)가 따로 있으면 열 너비가 같은가

## 6. 정상 사용 예시

```tsx
<DatePickerDay day={25} state="holiday" aria-label="12월 25일 성탄절" />
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 포커스 표시 | 2px 파란 링 | ✅ 링 대비 5.75:1 |
| 공휴일 빨강 | 4.5:1 | ✅ 5.14 |

## 9. 알려진 문제와 할 일

1. 공휴일 #C2412D는 변수가 없어요 — 질문 목록.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
