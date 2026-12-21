# InlineSelect 계약

> 테두리 없는 글자형 선택 칸(장소 선택 ⌄, 반복 안 함 ⌄)이에요. 누르면 JOI 모양 목록(MenuOption 줄)이 펼쳐져요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `InlineSelect + 펼친 목록(Row/MenuOption 줄)` (node `726:597 · 748:5876`) |
| 코드 | `src/components/InlineSelect/` |
| 먼저 필요한 것 | `MenuOption`, `utils/useSelectOnly`, `icons` |
| 쓰이는 곳 | 새 일정 반복(3-1)·장소(6-2)·알림 |

## 1. 어디에서 가져오나

```tsx
import { InlineSelect } from './ui';
import type { InlineSelectProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| options · groups | { value, label, detail?, meta?, metaTone?, disabled? }[] · 그 배열의 배열 | 둘 중 하나 | groups는 묶음 사이에 구분선 |
| value · onChange | string · (value) => void | **필수** | '' 이면 Empty |
| placeholder | string | '선택' | 고르기 전 글자 |
| aria-label · labelledBy | string | — | 이름 (둘 중 하나 필수) |
| listWidth | number | 내용 · 최소 220 | 펼친 목록 너비 |
| disabled | boolean | false | — |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Value: Empty · Filled | `value` | ❌ | 값으로 자동 판단 |
| Text | `placeholder`/고른 글자 | ✅ | — |
| State | CSS · `disabled` | ✅ | — |
| 목록 줄 Row/MenuOption (Name · Detail · Meta) | `options[].label` · `detail` · `meta` | ✅ | 예약 불가처럼 막힌 줄은 `disabled`, 고른 줄은 연한 파랑 + ✓(meta가 없을 때). |
| 목록 안 구분선 (외부 장소 위) | `groups` 묶음 사이 | ❌ | 선만 따로 넣지 않고 묶음으로 나눠요. |

## 4. 쓰는 원칙

1. 테두리가 필요한 선택 칸은 Select를 써요.
2. 막힌 옵션도 목록에 보여 주되 `disabled`로 — 키보드 이동에서 건너뛰어요.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] aria-label 또는 labelledBy가 있는가 [ ] 막힌 옵션이 키보드로 골라지지 않는가

## 6. 정상 사용 예시

```tsx
<InlineSelect aria-label="장소" placeholder="장소 선택" listWidth={384}
  groups={[[{ value: '316', label: '316호 사무실', meta: '예약 가능' }, { value: '108', label: '108호 회의실', meta: '예약 불가', disabled: true }],
           [{ value: 'out', label: '외부 장소', meta: '주소 입력', metaTone: 'neutral' }]]}
  value={place} onChange={setPlace} />
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| 글자 + onClick으로 메뉴 열기 | 키보드·낭독기 처리를 다시 만들어야 해요. | `<InlineSelect>` |
| `onChange={(e) => …e.target.value}` | 0.2부터 값을 바로 넘겨요. | `onChange={setValue}` |

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 패턴 | WAI-ARIA APG Select-Only Combobox (Select와 같은 키보드) | ✅ 시험함 |
| 포커스 표시 | 2px 파란 링 | ✅ 링 대비 5.75:1 |
| 글자 | 4.5:1 | ✅ brand 5.75 · 고른 17.13 |
| 화살표 | WCAG 1.4.11 (테두리·점 같은 비문자 대비 3:1) | ✅ 3.77 |

## 9. 알려진 문제와 할 일

1. Figma 3-1 반복 목록의 안 고른 줄은 38px · 보통 굵기인데, 코드는 MenuOption 한 모양(44px · 굵게)으로 그려요.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
