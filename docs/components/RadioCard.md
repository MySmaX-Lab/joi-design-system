# RadioCard 계약

> 사유·기준처럼 선택지를 크게 보여 주는 상자형 라디오예요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `RadioCard` (node `717:622`) |
| 코드 | `src/components/RadioCard/` |
| 먼저 필요한 것 | `tokens.css` |
| 쓰이는 곳 | 문제 알리기 사유, 연차 부여 기준 |

## 1. 어디에서 가져오나

```tsx
import { RadioCard } from './ui';
import type { RadioCardProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| title | ReactNode | **필수** | 굵은 제목 |
| description | ReactNode | — | 주면 아래에 설명 |
| name · value · checked · onChange · disabled | input 기본 | — | — |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Title · Description · Show description | `title` · `description` | ✅ | — |
| Checked · State | `checked` · CSS · `disabled` | ✅ | — |

## 4. 쓰는 원칙

1. 한 묶음 안 상자는 폭을 같게(부모가 grid/세로 쌓기).
2. 제목은 짧게, 설명은 한 줄.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] 같은 name인가 [ ] 묶음 이름이 있는가

## 6. 정상 사용 예시

```tsx
<div role="radiogroup" aria-label="문제 종류">
  <RadioCard name="kind" value="temp" title="온도" description="덥거나 추워요" />
  <RadioCard name="kind" value="light" title="조명" />
</div>
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| 상자 전체에 onClick | 라디오와 상자가 따로 놀아요. | `<RadioCard>` (label로 감싸 있어요) |

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 이름 | 상자 전체가 `<label>`이라 제목·설명이 이름이 돼요. | ✅ |
| 포커스 표시 | 2px 파란 링 | ✅ 링 대비 5.75:1 |
| 상자 테두리 | WCAG 1.4.11 (테두리·점 같은 비문자 대비 3:1) | ℹ️ 1.31:1이지만 라디오 동그라미(2.43)·글자로 알아볼 수 있어요 |
| 글자 대비 | 4.5:1 | ✅ 제목 17.13 · 설명 5.86 |

## 9. 알려진 문제와 할 일

1. Figma에서 이 칸은 테두리가 자리를 차지해서 코드도 여백+테두리로 46px을 맞췄어요.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
