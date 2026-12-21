# SegmentedControl 계약

> 일·주·월처럼 보기 방식을 하나 고르는 칸이에요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `SegmentedControl + Segment` (node `712:713 · 712:664`) |
| 코드 | `src/components/SegmentedControl/` |
| 먼저 필요한 것 | `tokens.css` |
| 쓰이는 곳 | 일정 보기 전환, 기간 고르기 |

## 1. 어디에서 가져오나

```tsx
import { SegmentedControl } from './ui';
import type { SegmentedControlProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| options | SegmentOption[] | **필수** | `{ value, label, disabled? }` |
| value · onChange | string | **필수** | — |
| size | 'md' \| 'lg' | 'md' | 40 · 48 |
| fill | boolean | false | 부모 폭 채우기 |
| aria-label | string | — | 묶음 이름 |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Size | `size` | ✅ | — |
| Width: Hug · Fill | `fill` | ❌ | Hug가 기본이라 켜기만 해요. |
| Items · Segment Label · Selected | `options` · `value` | ❌ | 배열로 받아요. |

## 4. 쓰는 원칙

1. 보기 전환처럼 바로 바뀌는 곳에 써요. 저장이 필요한 선택은 Radio.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] 묶음 이름이 있는가

## 6. 정상 사용 예시

```tsx
<SegmentedControl aria-label="보기" options={[{ value: 'day', label: '일' }, { value: 'week', label: '주' }]} value={view} onChange={setView} />
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| 버튼 여러 개 + 색만 바꾸기 | 고른 상태를 낭독기가 몰라요. | `<SegmentedControl>` |

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 키보드 | 안쪽이 같은 이름의 라디오라 ←→로 옮기며 고르고 Tab은 한 번에 들어가요. | ✅ 시험함 |
| 포커스 표시 | 2px 파란 링 | ✅ 링 대비 5.75:1 |
| 글자 대비 | 4.5:1 | ✅ 안 고른 5.30 · 고른 17.13 |

## 9. 알려진 문제와 할 일

없음.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
