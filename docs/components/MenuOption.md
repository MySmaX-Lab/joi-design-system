# MenuOption 계약

> 펼침 메뉴 안의 선택지 한 줄이에요. 사람은 아바타·이름·역할, 장소는 이름·오른쪽 상태.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `Row/MenuOption` (node `748:5876`) |
| 코드 | `src/components/MenuOption/` |
| 먼저 필요한 것 | `Avatar` |
| 쓰이는 곳 | 참석자·장소·담당자 고르기 펼침 메뉴 |

## 1. 어디에서 가져오나

```tsx
import { MenuOption } from './ui';
import type { MenuOptionProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| name | string | **필수** | 이름 |
| detail | string | 없음 | 역할 (개발) |
| meta | string | 없음 | 오른쪽 상태 (장소: '예약 가능' · '예약 불가') |
| avatar | boolean \| ReactNode | false | true면 이름으로 아바타 |
| selected | boolean | false | 고른 줄 (연한 파랑 + 파란 이름) |
| disabled | boolean | false | 고를 수 없는 줄 (회색 바탕 + 흐린 글자) |
| metaTone | 'success' \| 'neutral' \| 'brand' | 'success' | 오른쪽 글자 색 |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Name · Detail · Meta (글자) | `name` · `detail` · `meta` | ✅ | — |
| Show avatar | `avatar` | ✅ (요소도 가능) | — |
| Show detail · Show meta | 글자를 주면 보임 | ❌ 둘 → 하나 | 켜 놓고 비우는 조합이 생기지 않게. |
| (고른 줄 바탕, 화면에서 덮어쓰던 것) | `selected` | 코드에만 | `aria-selected`도 함께. |
| (예약 불가 줄: 회색 바탕 · 흐린 글자, 화면에서 덮어쓰던 것) | `disabled` | 코드에만 | `aria-disabled`도 함께. |
| (Meta 글자색: 초록 · 회색 · 파랑, 화면에서 덮어쓰던 것) | `metaTone` | 코드에만 | — |

## 4. 쓰는 원칙

1. `role="listbox"` 목록 안에서 써요.
2. 키보드 ↑↓ 이동은 목록(펼침 메뉴) 쪽에서 맡아요.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] 부모가 listbox인가

## 6. 정상 사용 예시

```tsx
<div role="listbox" aria-label="참석자">
  {people.map((p) => <MenuOption key={p.id} name={p.name} detail={p.team} avatar selected={p.id === picked} onClick={() => pick(p.id)} />)}
</div>
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| `<li>` 안에 아바타·이름 직접 배치 | 선택 상태가 전달되지 않아요. | `<MenuOption … />` |

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 역할 | `role="option"` + `aria-selected` | ✅ |
| 글자 대비 | 4.5:1 이상 | ⚠️ 역할 글자(회색) 3.77:1 (질문 모음 9번) · 이름 17.13 · 상태 5.19 |
| 포커스 표시 | 2px 파란 링 | ✅ 링 대비 5.75:1 |

## 9. 알려진 문제와 할 일

1. 역할 글자 대비(질문 모음 9번).
2. 줄 높이 44px은 숫자예요.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
