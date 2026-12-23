# MemberRow 계약

> 멤버 목록 한 줄이에요. 넓은 화면은 wide, 옆에 상세가 열리면 compact.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `Row/Member · Row/MemberCompact` (node `745:11781 · 744:7364`) |
| 코드 | `src/components/MemberRow/` |
| 먼저 필요한 것 | `tokens.css` |
| 쓰이는 곳 | 관리자 멤버 관리 |

## 1. 어디에서 가져오나

```tsx
import { MemberRow } from './ui';
import type { MemberRowProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| layout | 'wide' \| 'compact' | 'wide' | — |
| name · username · memberRole · workspace | string | **필수** | — |
| spaces · employment | string | — | wide에서만 |
| selected · onClick | — | — | — |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Row/Member · Row/MemberCompact | `layout` | ❌ | 두 컴포넌트를 한 코드로. |

## 4. 쓰는 원칙

1. 열 머리와 같은 비율로 써요.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] 목록 머리(열 이름)가 따로 있으면 열 너비가 같은가

## 6. 정상 사용 예시

```tsx
<MemberRow name="Isaac" username="isaac" memberRole="멤버" workspace="316호 사무실" spaces="—" employment="정규직 · 월–금" onClick={() => select(id)} />
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 누르는 줄 | `onClick`을 주면 줄 전체가 `<button>`이 되고 고른 줄은 `aria-current` | ✅ |
| 아이디 글자 | 4.5:1 | ✅ muted 3.77 — 캡션 완화 규칙(12px 보조 글자, 2026-12-22) |

## 9. 알려진 문제와 할 일

1. 칸 비율은 Figma 격자 숫자예요.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
