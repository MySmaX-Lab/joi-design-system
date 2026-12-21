# MyRequestRow 계약

> 내 요청 한 줄이에요. 상태 배지 · 제목 | 시간 | 화살표. 누르면 요청 내역을 열어요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `Row/MyRequest` (node `747:3482`) |
| 코드 | `src/components/MyRequestRow/` |
| 먼저 필요한 것 | `Badge`, 아이콘 |
| 쓰이는 곳 | 내 요청 목록(4-1~4-3) |

## 1. 어디에서 가져오나

```tsx
import { MyRequestRow } from './ui';
import type { MyRequestRowProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| badge | ReactNode | **필수** | 처리 중·반영됨 등 |
| type | string | 없음 | '문제 알리기' (Figma 기본 숨김) |
| title · time | string | **필수** | 제목 · 시간 |
| onClick 등 | button 속성 | — | `<button>`에 전달 |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Status badge (안쪽 인스턴스) | `badge` | ✅ (요소로) | — |
| Type · Title · Time (글자) | `type` · `title` · `time` | ✅ | `type`은 Figma에서 숨김이 기본이라 선택으로 뒀어요. |

## 4. 쓰는 원칙

1. 제목이 길면 한 줄에서 말줄임(…)으로 잘려요.
2. 배지는 Badge 계약의 색 규칙을 따라요.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] 누르면 요청 내역이 열리는가

## 6. 정상 사용 예시

```tsx
<MyRequestRow badge={<Badge tone="warning">처리 중</Badge>} title="에어컨에서 소음이 나요" time="오늘 오전 9:40" onClick={open} />
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| `<a href="#">…</a>` 안에 배지·시간 직접 배치 | 포커스·간격 규칙이 빠져요. | `<MyRequestRow … />` |

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 역할 | `<button>`이라 Tab·Enter로 열려요. | ✅ |
| 글자 대비 | 4.5:1 이상 | ✅ 제목 17.13 · 시간 5.86 |
| 포커스 표시 | 2px 파란 링 | ✅ 링 대비 5.75:1 |

## 9. 알려진 문제와 할 일

없음.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
