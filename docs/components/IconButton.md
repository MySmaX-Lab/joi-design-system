# IconButton 계약

> 글자 없이 아이콘만 있는 버튼이에요. 닫기, 설정, 알림처럼 아이콘만으로 뜻이 분명한 동작에만 써요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.3, 2026-12-18) |
| Figma | `IconButton` 컴포넌트 세트 (Components 페이지 › IconButton, node `694:606`) · 120가지 |
| 코드 | `src/components/IconButton/IconButton.tsx`, `IconButton.module.css` |
| 먼저 필요한 것 | `tokens.css`, 아이콘(`src/icons`), `CountBadge`(배지를 쓸 때) |

## 1. 어디에서 가져오나

```tsx
import { IconButton, IconClose, IconBell } from './ui';
import type { IconButtonProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| `icon` | `ReactNode` | **필수** | `src/icons`의 아이콘. 크기와 색은 버튼이 맞춰요 |
| `label` | `string` | **필수** | 화면 낭독기가 읽는 이름 (예: "닫기") |
| `variant` | `'ghost' \| 'secondary' \| 'primary'` | `'ghost'` | 바탕 없음 · 흰 바탕+테두리 · 파랑 채움 |
| `shape` | `'square' \| 'round'` | `'square'` | 네모(모서리 8·10·10·12) · 원형(페이지 머리글) |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 32 · 36 · 40 · 48px, 아이콘 16 · 20 · 20 · 24px |
| `badge` | `number` | 없음 | 1 이상이면 오른쪽 위에 숫자 배지(99+까지) |
| `disabled` | `boolean` | `false` | 비활성 |
| `type` · `ref` · HTML 속성 | — | `type="button"` | Button과 같아요 |

`children`은 받지 않아요(타입에서 막혀 있음). 글자가 필요하면 Button을 써요.

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Type (Ghost · Secondary · Primary) | `variant` | 이름만 다름 | Button과 같은 이유예요. HTML `type`과 겹치지 않게 했어요. |
| Shape (Square · Round) | `shape` | ✅ | — |
| Size (sm · md · lg · xl) | `size` | ✅ | — |
| State (Default · Hover · Pressed · Focus) | CSS 상태 | ❌ | 브라우저가 판단하는 상호작용 상태예요. |
| State (Disabled) | `disabled` | 쪼갬 | — |
| Icon (instance swap) | `icon` | ✅ (모양 대신 아이콘 요소) | — |
| Show badge (boolean) + 안쪽 Badge의 Count | `badge`: `number` | ❌ 두 개 → 하나 | 숫자를 주면 보이고, 없거나 0이면 안 보여요. 켜 놓고 숫자를 비우는 조합이 생기지 않아요. |
| 인스턴스 이름 (예: IconButton - 닫기) | `label` (필수) | 코드에서 필수 | Figma에서는 레이어 이름이지만, 코드에서는 화면 낭독기의 이름(`aria-label`)이라 빠지면 안 돼요. |

## 4. 쓰는 원칙

1. 아이콘만으로 뜻이 분명할 때만 써요(닫기 ✕, 설정 ⚙, 알림 🔔). 애매하면 글자가 있는 Button을 써요.
2. 페이지 머리글 오른쪽 아이콘은 `shape="round" variant="secondary"`.
3. 패널·창의 닫기는 `variant="ghost"`.
4. 알림 개수는 `badge`로 넣고, 이름은 개수 없이 써요. 개수는 코드가 이름 뒤에 붙여 읽어요("알림, 2개").

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: `label`이나 `icon`을 빠뜨리면 오류가 나요. 없는 `variant`·`shape`·`size` 값도 막혀요.
- **검색**
  ```bash
  # 아이콘만 넣은 Button (IconButton이어야 함)
  grep -rnE "<Button[^>]*>\s*<Icon[A-Z][A-Za-z]* */>\s*</Button>" src --include=*.tsx
  # label이 비어 있는 IconButton
  grep -rn 'label=""' src --include=*.tsx
  ```
- **리뷰 체크리스트**: [ ] `label`이 동작을 설명하는가(아이콘 이름이 아니라 "닫기") [ ] 아이콘만으로 뜻이 분명한가 [ ] Tab으로 이동하면 파란 링이 보이는가

## 6. 정상 사용 예시

```tsx
<IconButton icon={<IconClose />} label="닫기" onClick={close} />
<IconButton icon={<IconBell />} label="알림" shape="round" variant="secondary" badge={unread} />
<IconButton icon={<IconSettings />} label="설정" shape="round" variant="secondary" />
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| `<IconButton icon={<IconClose />} label="close icon" />` | 이름이 동작이 아니라 아이콘 설명이에요. | `label="닫기"` |
| `<IconButton icon={<IconBell />} label="알림 2개" badge={2} />` | 개수가 두 번 읽혀요("알림 2개, 2개"). | `label="알림"`만 |
| `<button><IconClose /></button>` | 이름·포커스 링·토큰이 모두 빠져요. | `<IconButton … />` |
| `<IconButton icon={<img src="x.png" />} … />` | 색이 글자색을 따라가지 않고, 비활성 때도 그대로예요. | `src/icons`의 아이콘. 없으면 Figma `Icon/*`에 먼저 추가 |
| `<IconButton style={{ width: 30 }} … />` | Figma에 없는 크기예요. | `size`의 4가지 중 하나 |
| `<div onClick={close}><IconClose /></div>` | 키보드·낭독기로 쓸 수 없어요. | `<IconButton … />` |

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 이름 | 글자가 없으니 `aria-label`이 반드시 있어야 해요. | ✅ `label` 필수 prop → `aria-label` |
| 키보드 | 네이티브 `<button>`이라 Tab 이동, Enter·Space로 눌려요. | ✅ |
| 포커스 표시 | 2px 파란 링, 2px 띄움 | ✅ 링 대비 5.75:1 |
| 누르는 영역 | 최소 24×24px | ✅ 가장 작은 sm이 32px |
| 아이콘 대비 | 아이콘은 버튼을 알아보게 하는 정보라 바탕과 3:1 이상 | ✅ Ghost 9.02 · Secondary 17.1 · Primary 5.75 (비활성은 예외) |
| 배지 | 배지 숫자는 시각용(`aria-hidden`)이고, 개수는 이름에 붙여 읽어요. | ✅ "알림, 2개" |
| 툴팁 | 처음 보는 사람도 뜻을 알 수 있게 마우스를 올리면 이름을 보여 주는 게 좋아요. | ⏳ Tooltip 컴포넌트가 생기면 추가 |

## 9. 알려진 문제와 할 일

1. 툴팁(마우스를 올리면 이름 표시)이 아직 없어요.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.3). sm 아이콘 16px을 `size/16` 토큰으로 |
