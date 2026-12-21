# SpaceListItem 계약

> 공간 목록의 한 칸이에요. 아이콘 · 이름 · 층/용도 · 상태(점 + 글자). 누르면 그 공간을 열어요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `Card/SpaceItem` (node `750:3731`) |
| 코드 | `src/components/SpaceListItem/` |
| 먼저 필요한 것 | `tokens.css`, 아이콘 |
| 쓰이는 곳 | 공간 탭 왼쪽 목록 |

## 1. 어디에서 가져오나

```tsx
import { SpaceListItem } from './ui';
import type { SpaceListItemProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| icon · name | ReactNode · string | **필수** | 공간 아이콘, 이름 |
| detail | string | 없음 | 층 · 용도 |
| status | string | **필수** | 사람 있음, 비어 있음 |
| occupied | boolean | false | 파란 점(사람 있음) / 빈 동그라미 |
| selected | boolean | false | 지금 열린 공간 (연파랑 바탕) |
| onClick 등 | button 속성 | — | `<button>`에 전달 |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Icon (instance swap) | `icon` | ✅ | — |
| Name · Detail · Status (글자) | `name` · `detail` · `status` | ✅ | — |
| (상태 점 색, 화면에서 덮어쓰던 것) | `occupied` | 코드에만 | 덮어쓰기 대신 값으로 정했어요. |
| (고른 칸 바탕, 화면에서 덮어쓰던 것) | `selected` | 코드에만 | 같은 이유. `aria-current`도 함께 붙어요. |

## 4. 쓰는 원칙

1. 목록에서 지금 열린 공간 하나만 `selected`.
2. 상태 글자는 '사람 있음' / '비어 있음'처럼 짧게.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **검색**
  ```bash
  # 고른 칸을 style로 칠한 곳
  grep -rn "<SpaceListItem[^>]*style=" src --include=*.tsx
  ```
- **리뷰 체크리스트**: [ ] 한 목록에 selected가 하나인가

## 6. 정상 사용 예시

```tsx
<SpaceListItem icon={<IconNavPeople />} name="108호 회의실" detail="1층" status="사람 있음"
  occupied selected={id === '108'} onClick={() => open('108')} />
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| `<div onClick={open}>…</div>` | 키보드로 열 수 없어요. | `<SpaceListItem … />`(버튼) |
| 고른 칸을 `style={{ background: "#eef" }}`로 | Figma에 없는 색, 낭독기가 모름. | `selected` |

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 역할 | `<button>`이라 Tab·Enter·Space로 열려요. | ✅ |
| 지금 열린 공간 | `aria-current="true"` | ✅ |
| 글자 대비 | 4.5:1 이상 | ⚠️ '비어 있음' 회색 3.77:1 (디자인 결정으로 유지, 2026-12-21) · 이름 17.13 · 층 5.86 |
| 포커스 표시 | 2px 파란 링 | ✅ 링 대비 5.75:1 |

## 9. 알려진 문제와 할 일

1. 상태 점 7px, 행 높이 44px은 숫자예요.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
