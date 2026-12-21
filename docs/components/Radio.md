# Radio 계약

> 여러 선택지 중 하나만 고르는 동그라미예요. 상자형은 RadioCard.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `Radio` (node `717:555`) |
| 코드 | `src/components/Radio/` |
| 먼저 필요한 것 | `tokens.css` |
| 쓰이는 곳 | 폼 안 짧은 선택지 |

## 1. 어디에서 가져오나

```tsx
import { Radio } from './ui';
import type { RadioProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| label | ReactNode | — | 옆 글자 |
| name · value · checked · onChange · disabled | input 기본 | — | 같은 name끼리 묶여요 |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Checked | `checked` | ✅ | — |
| Label · Show label | `label` | ✅ | — |
| State | CSS · `disabled` | ✅ | — |

## 4. 쓰는 원칙

1. 같은 묶음은 같은 `name`.
2. 묶음은 `<fieldset><legend>` 또는 `role="radiogroup"` + 이름.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] 같은 묶음이 같은 name인가 [ ] 묶음 이름이 있는가

## 6. 정상 사용 예시

```tsx
<fieldset><legend>알림 방법</legend>
  <Radio name="noti" value="app" label="앱" defaultChecked />
  <Radio name="noti" value="mail" label="메일" />
</fieldset>
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| name 없이 여러 개 | 여러 개가 동시에 골라져요. | 같은 `name` |

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 키보드 | 브라우저 기본 라디오라 ←→↑↓로 옮기며 고르고 Tab은 묶음 하나로 들어가요(WAI-ARIA APG 라디오 묶음과 같아요). | ✅ |
| 포커스 표시 | 2px 파란 링 | ✅ 링 대비 5.75:1 |
| 빈 동그라미 테두리 | WCAG 1.4.11 (테두리·점 같은 비문자 대비 3:1) | ⚠️ 2.43:1 — 질문 목록 참고 |
| 고른 점 | WCAG 1.4.11 (테두리·점 같은 비문자 대비 3:1) | ✅ 5.75 |

## 9. 알려진 문제와 할 일

1. 고른 테두리 5px은 숫자예요.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
