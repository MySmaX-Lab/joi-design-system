# Checkbox 계약

> 저장을 눌러야 반영되는 선택, 여러 개 고르기에 쓰는 네모 칸이에요. 바로 적용되는 켜기·끄기는 Switch를 써요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `Checkbox` (node `698:474`) |
| 코드 | `src/components/Checkbox/` |
| 먼저 필요한 것 | `tokens.css`, `icons` |
| 쓰이는 곳 | 설정 폼, 목록 여러 개 고르기, 동의 칸 |

## 1. 어디에서 가져오나

```tsx
import { Checkbox } from './ui';
import type { CheckboxProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| label | ReactNode | — | 옆 글자. 없으면 `aria-label` 필수 |
| indeterminate | boolean | false | 일부만 고른 상태(−) |
| checked · defaultChecked · onChange · disabled | input 기본 | — | 브라우저 기본 체크박스 그대로 |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Checked: false · true | `checked` | ✅ | — |
| Checked: indeterminate | `indeterminate` | ❌ | HTML에서 "일부 선택"은 checked와 별개 속성이라 따로 둬요. |
| Label · Show label | `label` | ✅ | 없으면 숨긴 것과 같아요. |
| State: Hover · Focus | CSS | ✅ | — |
| State: Disabled | `disabled` | ✅ | — |

## 4. 쓰는 원칙

1. 저장 버튼이 있는 폼에서만 써요. 누르자마자 적용되면 Switch.
2. 묶음에는 `<fieldset><legend>`로 제목을 붙여요.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **검색**
  ```bash
  # role="checkbox"를 직접 만든 곳
  grep -rn "role=\"checkbox\"" src --include=*.tsx
  ```
- **리뷰 체크리스트**: [ ] label 또는 aria-label이 있는가

## 6. 정상 사용 예시

```tsx
<Checkbox label="회의실 예약 알림 받기" defaultChecked />
<Checkbox label="전체 고르기" checked={all} indeterminate={some && !all} onChange={toggleAll} />
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| `<div onClick>`로 네모 그리기 | 키보드(Space)와 낭독기가 몰라요. | `<Checkbox>` |

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 기본 요소 | `<input type="checkbox">` 그대로라 Space·낭독기가 동작해요. | ✅ |
| 포커스 표시 | 2px 파란 링 | ✅ 링 대비 5.75:1 |
| 빈 칸 테두리 | WCAG 1.4.11 (테두리·점 같은 비문자 대비 3:1) | ⚠️ control/border/default 2.43:1 — 질문 목록 참고 |
| 글자 대비 | 4.5:1 이상 | ✅ 17.13 |

## 9. 알려진 문제와 할 일

1. 체크 아이콘 14px, 비활성 40% 흐림은 숫자예요.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
