# NavItem 계약

> 사이드바 메뉴 한 줄이에요. 고른 메뉴는 연한 파란 바탕 · 파란 굵은 글자 · 파란 아이콘.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `NavItem` (node `734:626`) |
| 코드 | `src/components/NavItem/` |
| 먼저 필요한 것 | `CountBadge`, 아이콘 |
| 쓰이는 곳 | Sidebar |

## 1. 어디에서 가져오나

```tsx
import { NavItem } from './ui';
import type { NavItemProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| label · icon | string · ReactNode | **필수** | 메뉴 이름, `IconNav*` 아이콘 |
| selected | boolean | false | 지금 페이지 |
| badge | number | 없음 | 0보다 크면 빨간 숫자 배지. 메뉴 이름 바로 옆(간격 6px)에 붙어요 |
| href 등 | a 속성 | — | `<a>`에 전달 |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Label · Icon | `label` · `icon` | ✅ | — |
| Selected | `selected` | ✅ | `aria-current="page"`도 함께. |
| Show badge + 안쪽 CountBadge | `badge` | ❌ 둘 → 하나 | 숫자를 주면 보여요. Figma에선 Label group 안에서 Label 바로 옆이에요. |
| State (Default · Hover · Focus) | CSS 상태 | ❌ | 브라우저가 판단해요. |

## 4. 쓰는 원칙

1. Sidebar 안에서만 써요.
2. 한 사이드바에 selected는 하나.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] selected가 하나인가

## 6. 정상 사용 예시

```tsx
<NavItem label="공간" icon={<IconNavGrid />} href="/spaces" selected />
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| 아이콘 색을 style로 파랗게 | 고른 상태가 낭독기에 전달되지 않아요. | `selected` |

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 역할 | `<a>` 링크. 지금 페이지는 `aria-current="page"`. | ✅ |
| 글자 대비 | 4.5:1 이상 | ✅ 기본 9.02 · 고름 5.11 |
| 포커스 표시 | 2px 파란 링 | ✅ 링 대비 5.75:1 |

## 9. 알려진 문제와 할 일

1. 줄 높이 42px은 숫자예요.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
