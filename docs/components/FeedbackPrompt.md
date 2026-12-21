# FeedbackPrompt 계약

> '온도가 불편한가요?' 배너예요. 테두리 없는 회색 바탕에 '춥다'·'덥다' 버튼이 있어요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `Card/FeedbackPrompt` (node `750:5572`) |
| 코드 | `src/components/FeedbackPrompt/` |
| 먼저 필요한 것 | `Button`, 아이콘 `IconSnowflake`·`IconSun` |
| 쓰이는 곳 | 업무 공간 상세(3-1) |

## 1. 어디에서 가져오나

```tsx
import { FeedbackPrompt } from './ui';
import type { FeedbackPromptProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| title | string | '온도가 불편한가요?' | 제목 |
| description | string | '의견은 담당자에게 전달되어 처리됩니다.' | 설명 |
| onSelect | (choice: 'cold' \| 'hot') => void | — | 고른 쪽 |
| disabled | boolean | false | 보내는 중에 두 버튼을 막아요 |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Title · Description (글자) | `title` · `description` | ✅ | — |
| 춥다 · 덥다 버튼 (안쪽 Button 인스턴스) | `onSelect` | ❌ | 버튼 모양과 글자는 고정이라 prop으로 열지 않았어요. 누른 쪽만 'cold' / 'hot'으로 알려요. |

## 4. 쓰는 원칙

1. 센서 카드 아래, 같은 너비로 둬요.
2. 누르면 스낵바로 "의견 보냄"을 알려요(3-2 화면).
3. 보내는 동안 `disabled`로 두 번 눌리지 않게 해요.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **검색**
  ```bash
  # 배너를 직접 만든 곳
  grep -rn "온도가 불편한가요" src --include=*.tsx | grep -v FeedbackPrompt
  ```
- **리뷰 체크리스트**: [ ] 누른 뒤 결과를 알려 주는가

## 6. 정상 사용 예시

```tsx
<FeedbackPrompt onSelect={(c) => send(c)} disabled={sending} />
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| `<div className="gray-box">온도가 불편한가요? <button>춥다</button>…</div>` | 토큰·버튼 규칙이 빠져요. | `<FeedbackPrompt />` |
| 버튼을 주 버튼(파랑)으로 바꾸기 | 화면의 주 행동과 겹쳐요. | 보조 버튼 그대로 |

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 영역 이름 | `<section aria-label="온도가 불편한가요?">`로 구역을 알려요. | ✅ |
| 버튼 | Button 계약을 따라요(키보드·포커스). | ✅ |
| 글자 대비 | 4.5:1 이상 | ✅ 제목 15.49 · 설명 5.30 |

## 9. 알려진 문제와 할 일

없음.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
