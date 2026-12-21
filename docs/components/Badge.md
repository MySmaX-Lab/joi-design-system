# Badge 계약

> 상태를 보여 주는 작은 배지예요. **누를 수 없어요.** 누르는 칩이 필요하면 FilterChip(예정)을 써요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.4, 2026-12-18) |
| Figma | `Badge` 컴포넌트 세트 (Components 페이지 › Badge, node `702:467`) · 10가지 |
| 코드 | `src/components/Badge/Badge.tsx`, `Badge.module.css` |
| 먼저 필요한 것 | `tokens.css` |

## 1. 어디에서 가져오나

```tsx
import { Badge } from './ui';
import type { BadgeProps, BadgeTone } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| `tone` | `'brand' \| 'success' \| 'warning' \| 'danger' \| 'neutral'` | `'brand'` | 진행 전·안내 · 완료·연결됨 · 처리 중 · 확인 필요 · 꺼짐·없음 |
| `size` | `'md' \| 'sm'` | `'md'` | 높이 24 · 20px |
| `dot` | `boolean` | `true` | 앞의 점 |
| `children` | `ReactNode` | — | 상태 글자 (짧게: "사람 있음", "처리 중") |
| HTML 속성 | `id`, `title` 등 | — | `<span>`에 그대로 전달 |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Tone (Brand · Success · Warning · Danger · Neutral) | `tone` | ✅ (소문자) | — |
| Size (md · sm) | `size` | ✅ | — |
| Show dot | `dot` | ✅ | — |
| Label | `children` | 이름만 다름 | React 관례예요. |

## 4. 쓰는 원칙

| tone | 쓰는 곳 (예) |
|---|---|
| `brand` | 사람 있음, 진행 전 안내, 다음 |
| `success` | 완료, 반영됨, 연결됨, 지금(진행 중 회의) |
| `warning` | 처리 중, 확인 필요 전 단계 |
| `danger` | 반영 안 됨, 오류, 확인 필요 |
| `neutral` | 비어 있음, 꺼짐, 없음 |

- 색만으로 상태를 전하지 않아요. 글자가 상태를 말해야 해요("처리 중").
- 점(`dot`)은 장식이에요. 글자 없이 점만 쓰지 않아요.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사**: 없는 `tone`(예: `'info'`)이면 오류가 나요.
- **검색**
  ```bash
  # 배지를 누르게 만든 곳 (누를 수 없는 컴포넌트)
  grep -rnE "<Badge[^>]*onClick" src --include=*.tsx
  ```
- **리뷰 체크리스트**: [ ] 글자만 읽어도 상태를 알 수 있는가 [ ] 위 표의 뜻대로 tone을 골랐는가

## 6. 정상 사용 예시

```tsx
<Badge tone="brand">사람 있음</Badge>
<Badge tone="warning">처리 중</Badge>
<Badge tone="neutral" dot={false}>비어 있음</Badge>
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| `<Badge onClick={filter}>처리 중</Badge>` | `<span>`이라 키보드로 누를 수 없고 누를 수 있어 보이지도 않아요. | 누르는 칩(FilterChip, 예정) |
| `<Badge tone="danger" />` (글자 없음) | 색만으로 상태를 전해요. | `<Badge tone="danger">반영 안 됨</Badge>` |
| `<span className="badge-green">완료</span>` | 토큰·크기 규칙이 빠져요. | `<Badge tone="success">완료</Badge>` |
| `<Badge style={{ background: '#e8f5e9' }}>` | Figma에 없는 색이에요. | 5가지 tone 중 하나 |

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 글자 대비 | 12px SemiBold라 4.5:1 이상 | ✅ brand 5.11 · success 4.74 · warning 4.98 · danger 4.84 · neutral 8.16 (v0.4 바탕색 조정 후) |
| 색에만 의존하지 않기 | 상태는 글자로 전해요. | ✅ 점은 `aria-hidden` |
| 상태가 바뀔 때 | 배지가 화면에서 바뀌어도 낭독기는 자동으로 읽지 않아요. 중요한 변화(예: 반영됨)는 스낵바 등으로 따로 알려요. | 화면에서 처리 |

## 9. 알려진 문제와 할 일

없음.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.3) |
| 2026-12-18 | v0.4: success 바탕을 차분하게(`green/50` #E3FDEC → #EDF7F1), danger 바탕을 더 연하게(새 `red/25` #FFF5F5). 글자 대비 다시 계산 |
