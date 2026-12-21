# LeaveRecordRow 계약

> 휴가 내역 한 줄이에요. 지난 내역도 흐리게 하지 않아요(Figma 컴포넌트도 같은 색으로 고쳤어요).

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `Row/LeaveRecord` (node `745:10802`) |
| 코드 | `src/components/LeaveRecordRow/` |
| 먼저 필요한 것 | `tokens.css` |
| 쓰이는 곳 | 근태 · 휴가 내역 |

## 1. 어디에서 가져오나

```tsx
import { LeaveRecordRow } from './ui';
import type { LeaveRecordRowProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| name · type · period · days | string | **필수** | — |
| badge | { label, tone } | — | Show badge |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Show badge | `badge` | ❌ | 주면 보여요. |

## 4. 쓰는 원칙


## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] 목록 머리(열 이름)가 따로 있으면 열 너비가 같은가

## 6. 정상 사용 예시

```tsx
<LeaveRecordRow name="David" type="연차" period="2026-11-24" days="1일" />
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 글자 대비 | 4.5:1 | ✅ 이름·기간·일수 primary · 종류 secondary |

## 9. 알려진 문제와 할 일

없음.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
