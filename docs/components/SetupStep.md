# SetupStep 계약

> 설정 단계 한 줄(번호 · 안내 · 복사할 값)이에요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `Row/SetupStep` (node `745:10732`) |
| 코드 | `src/components/SetupStep/` |
| 먼저 필요한 것 | `tokens.css` |
| 쓰이는 곳 | Slack 연결 안내 |

## 1. 어디에서 가져오나

```tsx
import { SetupStep } from './ui';
import type { SetupStepProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| title · value | string | **필수** | — |
| number | number | — | 왼쪽 바깥 번호 |
| copyLabel | string | '복사' | — |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| 3. 번호 | `number` | ✅ | — |

## 4. 쓰는 원칙

1. `<ol>` 안에, 왼쪽에 21px 자리를 둬요.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] 목록 머리(열 이름)가 따로 있으면 열 너비가 같은가

## 6. 정상 사용 예시

```tsx
<ol style={{ paddingLeft: 21 }}><SetupStep number={1} title="Redirect URL" value={url} /></ol>
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 복사 결과 | `role="status"`로 "복사했어요"를 알려요 | ✅ |

## 9. 알려진 문제와 할 일

1. 번호 자리 21px은 숫자예요.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
