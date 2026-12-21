# LeaveApprovalRow 계약

> 휴가 승인 한 줄이에요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `Row/LeaveApproval` (node `746:11624 · 746:11813`) |
| 코드 | `src/components/LeaveApprovalRow/` |
| 먼저 필요한 것 | `tokens.css` |
| 쓰이는 곳 | 관리자 휴가 승인 |

## 1. 어디에서 가져오나

```tsx
import { LeaveApprovalRow } from './ui';
import type { LeaveApprovalRowProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| layout | 'wide' \| 'compact' | 'wide' | — |
| status · name · type · period | — | **필수** | — |
| requested | string | — | wide에서만 |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Layout | `layout` | ✅ | — |

## 4. 쓰는 원칙


## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] 목록 머리(열 이름)가 따로 있으면 열 너비가 같은가

## 6. 정상 사용 예시

```tsx
<LeaveApprovalRow status={{ label: '승인 대기', tone: 'brand' }} name="David" type="연차" period="12월 10일 (목) · 1일" requested="어제 18:40" onClick={open} />
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 누르는 줄 | `onClick`을 주면 줄 전체가 `<button>`이 되고 고른 줄은 `aria-current` | ✅ |
| 글자 | 4.5:1 | ✅ |

## 9. 알려진 문제와 할 일

1. 기간 글자 #1C273D는 변수가 없어 text/neutral/primary로 맞췄어요.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
