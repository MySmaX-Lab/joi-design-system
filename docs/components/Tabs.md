# Tabs 계약

> Underline은 카드 안 내용을 바꾸는 밑줄 탭, Pill은 관리자 메뉴처럼 화면 구역을 바꾸는 탭이에요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `TabList + Tab` (node `712:627 · 712:541`) |
| 코드 | `src/components/Tabs/` |
| 먼저 필요한 것 | `tokens.css`, `CountBadge` |
| 쓰이는 곳 | 관리자 탭, 요청 목록, 일정 보기 |

## 1. 어디에서 가져오나

```tsx
import { Tabs } from './ui';
import type { TabsProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| items | TabItem[] | **필수** | `{ key, label, count?, disabled? }` |
| value · onChange | string · (key) => void | **필수** | 고른 탭 |
| variant | 'underline' \| 'pill' | 'underline' | — |
| idBase | string | 자동 | 탭·패널 id 앞부분 |
| aria-label | string | — | 탭 묶음 이름 |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| TabList Type · Tab Type | `variant` | ✅ | — |
| TabList Items (2·3·4) + Tab 1~4 | `items` 배열 | ❌ | 개수 제한 없이 배열로 받아요. |
| Tab Selected | `value` | ❌ | 묶음이 고른 탭 하나를 기억해요. |
| Tab Label · Show count · Count | `items[].label` · `count` | ✅ | — |
| Tab State | CSS · `items[].disabled` | ✅ | — |

## 4. 쓰는 원칙

1. 탭 내용은 `tabPanelProps(idBase, key)`로 연결해요.
2. 페이지 이동(주소가 바뀜)에는 쓰지 않아요. 그건 NavItem.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **검색**
  ```bash
  # role="tab" 직접 쓰는 곳
  grep -rn "role=\"tab\"" src/screens --include=*.tsx
  ```
- **리뷰 체크리스트**: [ ] tabpanel이 연결됐는가 [ ] 묶음 이름이 있는가

## 6. 정상 사용 예시

```tsx
<Tabs idBase="admin" aria-label="관리자 메뉴" variant="pill" items={menus} value={tab} onChange={setTab} />
<section {...tabPanelProps('admin', tab)}>…</section>
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| 버튼 여러 개를 나란히 | 낭독기가 탭 묶음인 줄 몰라요. | `<Tabs>` |

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 키보드 | WAI-ARIA APG 탭(자동 활성화): Tab은 고른 탭으로만 들어오고 ←→ · Home · End로 옮기면 바로 바뀌어요. | ✅ 시험함 |
| 역할 | tablist · tab · aria-selected · aria-controls | ✅ |
| 포커스 표시 | 2px 파란 링 | ✅ 링 대비 5.75:1 |
| 안 고른 밑줄 탭 글자 | 4.5:1 (16px 굵게는 큰 글자가 아님) | ❌ muted 3.77 — 캡션 아님(14px 이상·머리 글자): tertiary로 바꿀 것 |
| 고른 탭 | 4.5:1 | ✅ brand 5.75 · Pill 5.11 |

## 9. 알려진 문제와 할 일

1. 밑줄 탭 높이 42px은 숫자예요.
2. Figma에서 고른 Pill 탭만 테두리만큼 2px 넓어져요. 코드는 탭이 움직이지 않게 모든 탭에 같은 테두리 자리를 둬서 Pill 4개 묶음이 5px 넓어요 — 질문 목록 참고.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
