# CountBadge 계약

> 개수를 보여 주는 동그란 숫자 배지예요. 탭 옆, 아이콘 버튼·메뉴 위에 붙여요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.3, 2026-12-18) |
| Figma | `CountBadge` 컴포넌트 세트 (Components 페이지 › Badge, node `702:480`) · 6가지 |
| 코드 | `src/components/CountBadge/CountBadge.tsx`, `CountBadge.module.css` |
| 먼저 필요한 것 | `tokens.css` |

## 1. 어디에서 가져오나

```tsx
import { CountBadge } from './ui';
import type { CountBadgeProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| `count` | `number` | **필수** | 보여 줄 개수 |
| `max` | `number` | `99` | 이보다 크면 "99+"처럼 보여요 |
| `tone` | `'brand' \| 'neutral' \| 'danger'` | `'brand'` | 고른 탭·새 알림 · 일반 탭 · 처리해야 할 일 |
| `size` | `'md' \| 'sm'` | `'md'` | 20px(탭 옆) · 18px(아이콘 버튼·메뉴 위) |
| HTML 속성 | `aria-label` 등 | — | `<span>`에 그대로 전달 |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Tone (Brand · Neutral · Danger) | `tone` | ✅ | — |
| Size (md · sm) | `size` | ✅ | — |
| Count (text) | `count`: `number` | 글자 → 숫자 | 숫자로 받아야 "99+" 처리와 0 숨기기를 코드가 일관되게 할 수 있어요. |
| (설명의 "99를 넘으면 99+") | `max` | 코드에만 | Figma 설명의 규칙을 코드로 옮겼어요. 기본 99. |

## 4. 쓰는 원칙

1. 0이면 배지를 그리지 않아요(쓰는 쪽에서 `count > 0`일 때만). IconButton의 `badge`는 자동으로 숨겨요.
2. 아이콘 버튼 위에는 직접 붙이지 말고 IconButton의 `badge`를 써요.
3. `danger`는 꼭 처리해야 할 일에만 써요.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사**: `count`에 글자(`"3"`)를 넣으면 오류가 나요.
- **검색**
  ```bash
  # IconButton 안에 CountBadge를 직접 넣은 곳 (badge prop을 써야 함)
  grep -rn "<IconButton" src --include=*.tsx | grep "<CountBadge"
  ```
- **리뷰 체크리스트**: [ ] 숫자만 있을 때 무엇의 개수인지 낭독기가 알 수 있는가(`aria-label` 또는 옆 글자)

## 6. 정상 사용 예시

```tsx
<span>요청</span> <CountBadge count={3} tone="neutral" />
<CountBadge count={unread} aria-label={`새 알림 ${unread}개`} />
{pending > 0 && <CountBadge count={pending} tone="danger" />}
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| `<CountBadge count={0} />` | 빈 배지가 "0"으로 보여요. | `count > 0`일 때만 |
| `<CountBadge count={Number(text)} max={999} />`를 아이콘 위에 | 18px 배지가 넘쳐요. | 기본 `max` 99 유지 |
| `<span className="red-dot">3</span>` | 토큰·크기가 빠져요. | `<CountBadge count={3} tone="danger" />` |

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 글자 대비 | 11~12px 숫자라 4.5:1 이상 | ✅ brand 5.75 · neutral 5.30 · danger 5.18 (v0.3에서 고침, 이전 3.46) |
| 의미 | 숫자만으로는 무엇의 개수인지 알 수 없어요. 옆 글자나 `aria-label`로 알려요. | 쓰는 쪽에서 처리 |

## 9. 알려진 문제와 할 일

없음.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.3). Danger 바탕을 `status/danger/solid`(red/700)로 바꿔 대비 5.18:1 |
