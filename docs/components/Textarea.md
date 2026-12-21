# Textarea 계약

> 메모·사유처럼 긴 글을 쓰는 여러 줄 칸이에요. 기본 높이 88.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `Textarea` (node `707:751`) |
| 코드 | `src/components/Textarea/` |
| 먼저 필요한 것 | `tokens.css` |
| 쓰이는 곳 | 문제 알리기 내용, 결과 메모, 일정 메모 |

## 1. 어디에서 가져오나

```tsx
import { Textarea } from './ui';
import type { TextareaProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| invalid | boolean | false | 빨간 테두리 |
| 나머지 | textarea 기본 | — | rows · value … |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Text · Value | `placeholder` · 입력값 | ✅ | — |
| State: Error | `invalid` | ❌ | Input과 같은 이름 |
| State: Disabled | `disabled` | ✅ | — |

## 4. 쓰는 원칙

1. 세로로만 늘릴 수 있어요(resize: vertical).
2. 글자 수 제한이 있으면 아래에 남은 글자 수를 보여 줘요.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] label이 있는가

## 6. 정상 사용 예시

```tsx
<Textarea id="memo" placeholder="내용을 입력해 주세요" />
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| `<div contentEditable>` | 폼 값·낭독기 처리가 없어요. | `<Textarea>` |

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 기본 테두리 | WCAG 1.4.11 (테두리·점 같은 비문자 대비 3:1) | ⚠️ 1.31:1 — Input과 같은 질문 |
| 안내 글자 | 4.5:1 | ✅ 4.64 |

## 9. 알려진 문제와 할 일

1. 기본 높이 88px은 숫자예요.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
