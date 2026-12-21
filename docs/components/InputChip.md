# InputChip 계약

> 참석자·태그처럼 넣은 값을 보여 주는 둥근 칩이에요. Add 톤은 “+ 추가” 버튼.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `InputChip` (node `700:541`) |
| 코드 | `src/components/InputChip/` |
| 먼저 필요한 것 | `tokens.css`, `icons` |
| 쓰이는 곳 | 일정 참석자, 공간 담당자, 태그 |

## 1. 어디에서 가져오나

```tsx
import { InputChip } from './ui';
import type { InputChipProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| children | ReactNode | **필수** | 이름 |
| tone | 'brand' \| 'neutral' \| 'add' | 'brand' | — |
| detail | ReactNode | — | 연락처 같은 덧붙임 |
| onRemove | () => void | — | 주면 × 버튼 |
| removeLabel | string | '{이름} 빼기' | × 버튼 이름 |
| disabled | boolean | false | — |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Tone | `tone` | ✅ | — |
| Removable | `onRemove` | ❌ | 지우는 동작이 있으면 버튼이 생겨요. |
| Label · Detail · Show detail | `children` · `detail` | ✅ | — |

## 4. 쓰는 원칙

1. × 버튼 이름에 누구를 빼는지 넣어요.
2. 외부 참석자는 neutral.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] × 버튼 이름이 대상마다 다른가

## 6. 정상 사용 예시

```tsx
<InputChip onRemove={() => remove(p.id)}>{p.name}</InputChip>
<InputChip tone="add" onClick={openPicker}>참석자 추가</InputChip>
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| × 아이콘만 있고 이름 없는 버튼 | 낭독기가 "버튼"만 읽어요. | `onRemove` (이름 자동) |

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| × 버튼 | `aria-label` | ✅ |
| × 아이콘 | WCAG 1.4.11 (테두리·점 같은 비문자 대비 3:1) | ✅ muted 3.77 (아이콘은 3:1 기준) |
| 글자 | 4.5:1 | ✅ brand 5.11 · neutral 16.37 |

## 9. 알려진 문제와 할 일

1. × 버튼 위에 올렸을 때 옅은 바탕은 Figma에 변수가 없어 숫자(검정 6%)예요.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
