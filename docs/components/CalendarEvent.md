# CalendarEvent 계약

> 달력 칸 위 일정 막대예요. 색은 일정 팔레트에서 와요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `CalendarEvent` (node `749:7162`) |
| 코드 | `src/components/CalendarEvent/` |
| 먼저 필요한 것 | `tokens.css` |
| 쓰이는 곳 | 일정 월간 보기 |

## 1. 어디에서 가져오나

```tsx
import { CalendarEvent } from './ui';
import type { CalendarEventProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| title | string | **필수** | — |
| range | string | — | Show range |
| logo | ReactNode | — | Show logo |
| color | { bg, bar, text } | 청록 | 일정 색 |
| onClick | () => void | — | 누르면 상세 |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Show range · Show logo | `range` · `logo` | ❌ | 주면 보여요. |

## 4. 쓰는 원칙


## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] 목록 머리(열 이름)가 따로 있으면 열 너비가 같은가

## 6. 정상 사용 예시

```tsx
<CalendarEvent title="워크숍" range="11/26–12/3" color={palette.green} onClick={open} />
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 글자 | 4.5:1 | ✅ 기본 색 7.46 |

## 9. 알려진 문제와 할 일

1. 기본 색 3개는 팔레트 색이라 변수가 없어요 — 질문 목록.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
