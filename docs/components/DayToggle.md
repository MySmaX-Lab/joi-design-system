# DayToggle 계약

> 요일을 여러 개 고르는 칸 묶음이에요. Square는 폼 폭을 7칸으로, Round는 작게.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `DayToggle` (node `717:659`) |
| 코드 | `src/components/DayToggle/` |
| 먼저 필요한 것 | `tokens.css` |
| 쓰이는 곳 | 출근 요일, 반복 일정 |

## 1. 어디에서 가져오나

```tsx
import { DayToggle } from './ui';
import type { DayToggleProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| value · onChange | string[] | **필수** | 고른 요일 |
| days | string[] | 월~일 | — |
| shape | 'square' \| 'round' | 'square' | 40 · 34 |
| disabled | boolean | false | — |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Selected | `value` | ❌ | 묶음이 배열로 기억해요. |
| Label | `days` | ❌ | — |
| Shape | `shape` | ✅ | — |

## 4. 쓰는 원칙

1. 묶음 이름(예: 출근 요일)을 `aria-label`로.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] 묶음 이름이 있는가

## 6. 정상 사용 예시

```tsx
<DayToggle aria-label="출근 요일" value={days} onChange={setDays} />
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| 체크박스 7개 + 숨김 | 모양과 동작이 따로 놀아요. | `<DayToggle>` |

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 상태 | `aria-pressed` 버튼 묶음(role="group") | ✅ |
| 포커스 표시 | 2px 파란 링 | ✅ 링 대비 5.75:1 |
| 글자 | 4.5:1 | ✅ 5.86 · 고른 5.11 |

## 9. 알려진 문제와 할 일

1. Round 34px은 숫자예요.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
