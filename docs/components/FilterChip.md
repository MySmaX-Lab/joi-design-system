# FilterChip 계약

> 목록 위에서 전체·대기·승인처럼 보기를 거르는 칩이에요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `FilterChip` (node `700:447`) |
| 코드 | `src/components/FilterChip/` |
| 먼저 필요한 것 | `tokens.css` |
| 쓰이는 곳 | 요청 목록, 연차 관리, 멤버 목록 |

## 1. 어디에서 가져오나

```tsx
import { FilterChip } from './ui';
import type { FilterChipProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| children | ReactNode | **필수** | 이름 |
| selected | boolean | false | aria-pressed |
| count | number | — | 옆 숫자 |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Label · Show count · Count | `children` · `count` | ✅ | — |
| Selected | `selected` | ✅ | — |
| State | CSS · `disabled` | ✅ | — |

## 4. 쓰는 원칙

1. 하나만 고르는 묶음이면 `role="group"` + 이름으로 감싸요.
2. 여러 개 고르기도 같은 컴포넌트.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] 묶음 이름이 있는가

## 6. 정상 사용 예시

```tsx
<div role="group" aria-label="상태">
  <FilterChip selected={f === 'all'} count={12} onClick={() => setF('all')}>전체</FilterChip>
</div>
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| `<span onClick>` 칩 | 키보드로 못 눌러요. | `<FilterChip>` |

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 상태 | `aria-pressed` | ✅ |
| 포커스 표시 | 2px 파란 링 | ✅ 링 대비 5.75:1 |
| 이름 글자 | 4.5:1 | ✅ 9.02 · 고른 5.11 |
| 숫자 글자 | 4.5:1 | ✅ muted 3.77 — 캡션 완화 규칙(12px 보조 글자, 2026-12-22) |

## 9. 알려진 문제와 할 일

1. 비활성 40% 흐림은 숫자예요.
2. 글자 폭 반올림 차이로 Figma보다 1~2px 좁아요(글자 상자 폭을 Figma가 올림해요).

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
