# GhostInput 계약

> 테두리 없는 한 줄 입력 칸이에요. 줄·카드가 칸 역할을 할 때.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `GhostInput` (node `726:625`) |
| 코드 | `src/components/GhostInput/` |
| 먼저 필요한 것 | `tokens.css` |
| 쓰이는 곳 | 메모 줄, JOI에게 일정 말하기 줄 |

## 1. 어디에서 가져오나

```tsx
import { GhostInput } from './ui';
import type { GhostInputProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| input 기본 | — | — | placeholder · value … |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Text · Value | `placeholder` · 입력값 | ✅ | — |
| State: Focus | 파란 커서(caret-color) | ✅ | — |
| State: Disabled | `disabled` | ✅ | — |

## 4. 쓰는 원칙

1. 감싼 줄·카드가 칸 경계를 보여 줘야 해요.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] aria-label이 있는가 [ ] 감싼 줄·카드에 경계가 보이는가

## 6. 정상 사용 예시

```tsx
<GhostInput aria-label="JOI에게 말하기" placeholder="예: 내일 3시 회의 잡아 줘" />
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| 빈 배경 위에 단독으로 | 칸인지 알 수 없어요. | Input |

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 입력 중 표시 | 파란 커서만 보여요 | ℹ️ 감싼 카드에 포커스 링(:focus-within)을 주면 더 좋아요 |
| 안내 글자 | 4.5:1 | ✅ 4.64 |

## 9. 알려진 문제와 할 일

없음.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
