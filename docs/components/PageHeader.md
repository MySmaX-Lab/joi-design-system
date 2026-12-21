# PageHeader 계약

> 화면 맨 위 머리예요. 왼쪽 큰 제목, 오른쪽 날짜·장소·날씨, 동기화 상태, 설정·알림, 주요 버튼.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `PageHeader` (node `737:678`) |
| 코드 | `src/components/PageHeader/` |
| 먼저 필요한 것 | `IconButton`, `Button` |
| 쓰이는 곳 | 모든 PC 화면 맨 위 |

## 1. 어디에서 가져오나

```tsx
import { PageHeader } from './ui';
import type { PageHeaderProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| title | string | **필수** | 페이지 제목 (h1) |
| meta | string[] | 없음 | 날짜 · 장소 · 날씨 (구분선으로 나눠요) |
| status | string | 없음 | 'Google 동기화 · 2분 전' (초록 점) |
| onSettings | () => void | 없음 | 설정 버튼 |
| notifications | { count, onClick } | 없음 | 알림 버튼 + 숫자 |
| action | { label, onClick, icon } | 없음 | 주요 버튼 (파랑) |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Title | `title` | ✅ | — |
| Show meta + Meta 1~3 | `meta` 배열 | ❌ 넷 → 하나 | 개수가 바뀌어도 되게 배열로. |
| Show status + Status | `status` | ❌ 둘 → 하나 | 글자를 주면 보여요. |
| Show settings · Show notifications · Show action | `onSettings` · `notifications` · `action` | ❌ | 동작을 주면 버튼이 보여요. 동작 없는 버튼이 생기지 않아요. |

## 4. 쓰는 원칙

1. 한 화면에 하나, 맨 위.
2. 주요 버튼은 하나만.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] 제목이 h1 하나인가

## 6. 정상 사용 예시

```tsx
<PageHeader title="공간" onSettings={openSettings} notifications={{ count: 2, onClick: openAlerts }} action={{ label: '문제 알리기', icon: <IconMessage />, onClick: report }} />
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| 제목을 `<div className="title">`로 | 페이지 제목이 낭독기에 전달되지 않아요. | `<PageHeader title=… />` |

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 제목 | `<h1>` | ✅ |
| 버튼 이름 | '설정', '알림, 5개' | ✅ |
| 글자 대비 | 4.5:1 이상 | ✅ 제목 17.13 · meta 9.02 · 상태 5.86 |
| 포커스 표시 | 2px 파란 링 | ✅ 링 대비 5.75:1 |

## 9. 알려진 문제와 할 일

1. 구분선 높이 14px, 상태 점 7px은 숫자예요.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
