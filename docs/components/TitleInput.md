# TitleInput 계약

> 창 맨 위 큰 제목 칸이에요. 밑줄만 있고 입력 중엔 파란 밑줄(2).

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `TitleInput` (node `726:610`) |
| 코드 | `src/components/TitleInput/` |
| 먼저 필요한 것 | `tokens.css` |
| 쓰이는 곳 | 일정 만들기, 업무 만들기 창 |

## 1. 어디에서 가져오나

```tsx
import { TitleInput } from './ui';
import type { TitleInputProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| invalid | boolean | false | 빨간 밑줄 |
| trailing | ReactNode | — | 오른쪽 48 자리(색 고르기) |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Text · Value | `placeholder` · 입력값 | ✅ | — |
| State: Focus · Error | CSS · `invalid` | ✅ | — |

## 4. 쓰는 원칙

1. 창마다 하나만.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] aria-label이 있는가

## 6. 정상 사용 예시

```tsx
<TitleInput aria-label="일정 제목" placeholder="일정 제목" trailing={<ColorButton />} />
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 이름 | 보이는 label이 없으니 aria-label 필수 | ✅ (쓰는 곳에서) |
| 밑줄 | WCAG 1.4.11 (테두리·점 같은 비문자 대비 3:1) | ⚠️ 1.31:1 — Input과 같은 질문 |
| 안내 글자 | 4.5:1 | ✅ 4.64 |

## 9. 알려진 문제와 할 일

1. 높이 50px, 오른쪽 48px은 숫자예요.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
