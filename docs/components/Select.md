# Select 계약

> 목록에서 하나를 고르는 칸이에요. 층처럼 묶음 제목이 있는 목록도 돼요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `Select + Select/Listbox · Select/Option · Select/Group label` (node `929:1147 · 928:913 · 928:910 · 928:911`) |
| 코드 | `src/components/Select/` |
| 먼저 필요한 것 | `tokens.css`, `icons` |
| 쓰이는 곳 | 문제 알리기(공간·유형), 설정 폼 |

## 1. 어디에서 가져오나

```tsx
import { Select } from './ui';
import type { SelectProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| value · onChange | string \| null | **필수** | — |
| options · groups | SelectOption[] · SelectGroup[] | — | 둘 중 하나 |
| placeholder | string | '선택해 주세요' | — |
| size | 'lg' \| 'xl' | 'xl' | 40 · 48 |
| labelledBy · aria-label | string | — | 이름 (필수) |
| invalid · disabled | boolean | false | — |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Size (xl · lg) | `size` | ✅ | — |
| Value (Empty · Filled) + Field 글자 | `value` · `placeholder` | ❌ | Figma는 보이는 글자, 코드는 고른 값으로 글자를 정해요. |
| State: Default · Hover · Open · Disabled · Invalid | `disabled` · `invalid` (Hover·Open은 동작) | ❌ | Open은 누르면 열리는 상태라 prop이 아니에요. |
| Select/Listbox의 Options 칸 · Select/Group label · Select/Option | `groups[].label` · `groups[].options` / `options` | ❌ | Option State=Selected(✓)는 `value`와 같은 옵션, Hover는 키보드로 옮긴 옵션, Disabled는 `option.disabled`. |

## 4. 쓰는 원칙

1. 보이는 라벨에 id를 주고 `labelledBy`로 이어요.
2. 옵션이 5개 이하이고 늘 보여도 되면 RadioCard가 나아요.
3. 옵션 이름은 규칙만 적어요. 예: `하루 전 오전 9시` (O) / `하루 전 오전 9시 · 12/30 (수)` (X). 계산된 실제 값은 고른 뒤 입력칸 · 상세에 보여요. [범용 문구 규칙](../README.md#범용-문구-규칙-2026-12-23)

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] 라벨이 이어졌는가

## 6. 정상 사용 예시

```tsx
<span id="space-label">공간</span>
<Select labelledBy="space-label" groups={floors} value={space} onChange={setSpace} />
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| `<div onClick>` 목록 | 키보드·낭독기가 못 써요. | `<Select>` |

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 패턴 | WAI-ARIA APG Select-Only Combobox: combobox · listbox · option · aria-activedescendant | ✅ |
| 키보드 | ↓·Enter·Space 열기, ↑↓·Home·End 이동, Enter 고르기, Esc 닫기, Tab 고르고 나가기 | ✅ 시험함 |
| 포커스 표시 | 파란 테두리 | ✅ 5.75:1 |
| 글자로 찾기 | 글자를 치면 그 글자로 시작하는 옵션으로 이동 | ❌ 아직 없음 |

## 9. 알려진 문제와 할 일

1. 목록 최대 높이 400px, 옵션 42px은 숫자예요.
2. 글자로 찾기(type-ahead)는 아직 없어요.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
