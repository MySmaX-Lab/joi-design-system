# Switch 계약

> 누르는 즉시 적용되는 설정을 켜고 꺼요(예: 조명 켜기). 저장 버튼을 눌러야 반영되는 선택은 Checkbox(예정)를 써요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.3, 2026-12-18) — 꺼짐 대비는 알고 쓰는 예외 |
| Figma | `Switch` 컴포넌트 세트 (Components 페이지 › Switch, node `696:1051`) · 16가지 |
| 코드 | `src/components/Switch/Switch.tsx`, `Switch.module.css` |
| 먼저 필요한 것 | `tokens.css` |

## 1. 어디에서 가져오나

```tsx
import { Switch } from './ui';
import type { SwitchProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| `checked` | `boolean` | 없음 | 켜짐/꺼짐 (화면이 상태를 관리할 때) |
| `defaultChecked` | `boolean` | `false` | 처음 상태 (스위치가 스스로 기억할 때) |
| `onCheckedChange` | `(checked: boolean) => void` | — | 바뀐 값을 받아요 |
| `size` | `'md' \| 'sm'` | `'md'` | 36×20 · 28×16px |
| `disabled` | `boolean` | `false` | 전체 40% 흐림, 조작 안 됨 |
| `aria-label` / `aria-labelledby` | `string` | **사실상 필수** | 무엇을 켜고 끄는지 |
| HTML 속성 | `id`, `ref` 등 | — | `<button>`에 그대로 전달 |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Checked (false · true) | `checked` + `onCheckedChange`, 또는 `defaultChecked` | ❌ 하나 → 두 방식 | React에서는 값을 화면이 관리하는 방식(제어)과 스위치가 스스로 기억하는 방식(비제어)이 모두 필요해요. 둘 다 Figma의 Checked 하나에 대응해요. |
| Size (md · sm) | `size` | ✅ | — |
| State (Default · Hover · Focus) | CSS 상태 | ❌ | 브라우저가 판단하는 상호작용 상태예요. |
| State (Disabled) | `disabled` | 쪼갬 | — |
| (Figma 설명: "스위치 옆 문구가 무엇을 켜고 끄는지 설명") | `aria-label` / `aria-labelledby` | 코드에만 | Figma에서는 옆 글자로 보이지만, 코드에서는 그 글자를 스위치의 이름으로 연결해야 낭독기가 읽어요. |

## 4. 쓰는 원칙

1. 누르면 **바로** 반영되는 설정에만 써요. 반영이 오래 걸리면(기기 켜는 중) 카드의 상태 글자로 진행을 보여 주고, 끝날 때까지 `disabled`로 둬요.
2. 옆에 무엇을 켜고 끄는지 글자를 둬요. 상태 글자("켜짐 · 60%")는 기기 카드 규칙을 따라요.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사**: 없는 `size` 값은 오류가 나요.
- **검색**
  ```bash
  # 이름 없는 스위치 (aria-label도 aria-labelledby도 없음)
  grep -rnP "<Switch(?![^>]*aria-label)[^>]*/>" src --include=*.tsx
  # 직접 만든 토글
  grep -rnE "role=\"switch\"" src --include=*.tsx | grep -v "src/ui/"
  ```
- **리뷰 체크리스트**: [ ] 낭독기가 "조명, 스위치, 켜짐"처럼 읽는가 [ ] 저장 버튼이 필요한 곳에 쓰지 않았는가

## 6. 정상 사용 예시

```tsx
// 화면이 상태를 관리
<span id="light-name">조명</span>
<Switch aria-labelledby="light-name" checked={on} onCheckedChange={setOn} />

// 반영 중에는 잠시 막기
<Switch aria-label="디스플레이" checked={on} disabled={isChanging} onCheckedChange={toggleDisplay} />
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| `<Switch checked={on} onCheckedChange={setOn} />` (이름 없음) | 낭독기가 "스위치, 켜짐"만 읽어 무엇인지 몰라요. | `aria-label` 또는 `aria-labelledby` |
| `<input type="checkbox" className="toggle" />` | 토큰·크기·포커스 링이 빠져요. | `<Switch … />` |
| 설정 화면 "저장" 버튼과 함께 쓰기 | 눌렀는데 반영이 안 된 상태가 생겨요. | 저장형이면 Checkbox |
| `<Switch checked={on} />` (바꾸는 함수 없음) | 눌러도 안 바뀌는 고장 난 스위치가 돼요. | `onCheckedChange`를 주거나 `defaultChecked`를 써요 |

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 역할·상태 | `role="switch"`와 `aria-checked`로 켜짐/꺼짐을 알려요. | ✅ |
| 키보드 | 네이티브 `<button>`이라 Tab 이동, Space·Enter로 바뀌어요. | ✅ |
| 이름 | 무엇을 켜고 끄는지 `aria-label`/`aria-labelledby` | ⚠️ 타입으로는 강제하지 않음 → 리뷰·검색으로 확인 |
| 포커스 표시 | 2px 파란 링, 2px 띄움 | ✅ |
| 누르는 영역 | 최소 24×24px (또는 주변 여백) | md 36×20 · sm 28×16으로 높이가 24px보다 작아요. 옆에 다른 누르는 요소를 바짝 붙이지 않으면 예외 조건(주변 24px 원이 겹치지 않음)을 만족해요. |
| **켜짐 대비** | 켜진 트랙이 바탕과 3:1 이상 (WCAG 1.4.11) | ✅ 파랑 트랙 5.75:1 |
| **꺼짐 대비** | 꺼진 트랙도 바탕과 3:1 이상이어야 스위치를 알아볼 수 있어요 (WCAG 1.4.11) | ⚠️ 회색 트랙 #C6D2E2가 흰 바탕과 **1.53:1** — 디자인 결정으로 유지 (아래 9번) |
| 비활성 | 비활성은 대비 기준 예외 | ✅ |

## 9. 알려진 문제와 할 일

1. **꺼진 트랙 대비 1.53:1 — 유지하기로 결정 (2026-12-18)**. `gray/500`(3.77:1)으로 바꾼 화면을 비교해 봤지만 기기가 모두 꺼진 화면에서 스위치가 너무 무거워 보여 지금 색을 유지해요. WCAG 1.4.11 기준에는 못 미치는 **알고 쓰는 예외**예요. 그래서 쓸 때 아래를 지켜요.
   - 스위치 옆에 항상 상태 글자("꺼짐", "켜짐 · 60%")를 둬요. 기기 카드 규칙이 이미 이렇게 되어 있어요.
   - 흰 카드 위에서만 써요. 회색 바탕(`gray/50`·`gray/100`) 위에서는 꺼진 트랙이 거의 안 보여요.
   - 다시 고칠 때 쓸 방법: 트랙은 연하게 두고 `gray/500` 테두리를 두르면 색을 무겁게 하지 않고 3:1을 맞출 수 있어요.
2. 이름(`aria-label`)을 타입으로 강제하지 않았어요. 옆 글자와 연결(`aria-labelledby`)하는 경우가 많아서예요. 계약 자동 검사 단계에서 린트로 잡아요.
3. 움직임 시간(0.15초)과 비활성 흐림(40%)은 Figma에 변수가 없어 CSS에 숫자로 적었어요.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.3). 크기를 `size/36`·`size/28`·`size/20`·`size/16`·`size/12` 토큰으로 |
| 2026-12-18 | 꺼진 트랙 색 유지 결정, 예외와 지킬 점 기록 |
