# SpaceRequestRow 계약

> 공간 요청 한 줄(상태 · 공간/분류 · 내용 · 요청자 · 시간)이에요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `Row/SpaceRequest` (node `745:9079`) |
| 코드 | `src/components/SpaceRequestRow/` |
| 먼저 필요한 것 | `tokens.css` |
| 쓰이는 곳 | 관리자 공간 요청 목록 |

## 1. 어디에서 가져오나

```tsx
import { SpaceRequestRow } from './ui';
import type { SpaceRequestRowProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| status | { label, tone } | **필수** | Badge |
| space · category · description · time | string | **필수** | — |
| requester | string | — | — |
| autoDetected | boolean | false | 센서 자동 요청 |
| selected · onClick | — | — | 줄 고르기 |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Show requester · Auto detected | `autoDetected` | ❌ | 둘은 함께 바뀌어서 하나로 묶었어요. 아이콘은 Figma `Icon/sensor` = 코드 `IconSensor`. |

## 4. 쓰는 원칙

1. 내용은 한 줄로 줄여요(…).

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] 목록 머리(열 이름)가 따로 있으면 열 너비가 같은가

## 6. 정상 사용 예시

```tsx
<SpaceRequestRow status={{ label: '처리 중', tone: 'warning' }} space="108호 회의실" category="청소" description="…" requester="David" time="20시간 전" onClick={open} />
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 누르는 줄 | `onClick`을 주면 줄 전체가 `<button>`이 되고 고른 줄은 `aria-current` | ✅ |
| 포커스 표시 | 2px 파란 링 | ✅ 링 대비 5.75:1 |
| 시간 글자 | 4.5:1 | ❌ muted 3.77 — 캡션 아님(14px 이상·머리 글자): tertiary로 바꿀 것 |

## 9. 알려진 문제와 할 일

1. 칸 80·136·104·64px, 줄 43px은 Figma 격자 숫자예요.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
