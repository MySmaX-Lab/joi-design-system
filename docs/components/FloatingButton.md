# FloatingButton 계약

> 화면 오른쪽 아래에 떠 있는 둥근 네모 버튼(JOI와 대화)이에요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) — 화면에서는 현재 숨김 |
| Figma | `FloatingButton` (node `726:555`) |
| 코드 | `src/components/FloatingButton/` |
| 먼저 필요한 것 | 아이콘 |
| 쓰이는 곳 | 직원 화면 오른쪽 아래 (지금 화면에서는 뺀 상태) |

## 1. 어디에서 가져오나

```tsx
import { FloatingButton } from './ui';
import type { FloatingButtonProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| icon | ReactNode | 대화 아이콘 | 바꿔 낄 아이콘 |
| label | string | 'JOI와 대화' | 낭독기 이름 |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Icon (instance swap) | `icon` | ✅ | — |
| State (Default · Hover · Focus) | CSS 상태 | ❌ | — |
| (없음) | `label` | 코드에만 | 아이콘만 있어 이름이 꼭 필요해요. |

## 4. 쓰는 원칙

1. 화면 오른쪽 아래 고정, JOI 로봇과 함께.
2. 2026-12-18부터 화면에서는 메신저 버튼을 빼고 로봇만 두기로 했어요.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] label이 동작을 설명하는가

## 6. 정상 사용 예시

```tsx
<FloatingButton onClick={openChat} />
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| `<button className="fab">💬</button>` | 이름·토큰이 빠져요. | `<FloatingButton />` |

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 이름 | `aria-label`(기본 'JOI와 대화') | ✅ |
| 아이콘 대비 | 3:1 이상 | ✅ 5.75 |
| 포커스 표시 | 2px 파란 링 | ✅ 링 대비 5.75:1 |

## 9. 알려진 문제와 할 일

1. 크기 46px, 아이콘 22px은 숫자예요.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
