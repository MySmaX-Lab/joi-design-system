# PanelHeader 계약

> 옆 패널·창의 머리 줄이에요. 위 배지, 20 굵은 제목, 아래 설명, 오른쪽 닫기 버튼.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `PanelHeader` (node `739:679`) |
| 코드 | `src/components/PanelHeader/` |
| 먼저 필요한 것 | `IconButton` |
| 쓰이는 곳 | 요청 내역 패널, 문제 알리기, 관리자 상세 패널, 설정 창 |

## 1. 어디에서 가져오나

```tsx
import { PanelHeader } from './ui';
import type { PanelHeaderProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| title | ReactNode | **필수** | 제목 (h2) |
| badge | ReactNode | 없음 | 위 상태 배지 |
| subtitle | ReactNode | 없음 | 아래 설명 |
| logo | ReactNode | 없음 | 제목 앞 20px 그림 |
| onClose | () => void | 없음 | 주면 닫기 버튼이 보여요 |
| closeLabel | string | '닫기' | 닫기 버튼 이름 |
| titleId | string | 없음 | 패널의 `aria-labelledby`에 연결할 id |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Title (글자) | `title` | ✅ | — |
| Show badge + 안쪽 Badge | `badge` | ❌ 둘 → 하나 | 요소를 주면 보여요. |
| Show subtitle + Subtitle | `subtitle` | ❌ 둘 → 하나 | 같은 이유. |
| Show logo | `logo` | ❌ | 그림을 요소로 받아요. |
| Show close | `onClose` | ❌ | 닫는 동작이 있을 때만 버튼이 보이게 했어요. 동작 없는 닫기 버튼이 생기지 않아요. |

## 4. 쓰는 원칙

1. 패널마다 하나, 패널 맨 위에.
2. 닫기 버튼은 Esc 키 닫기와 같이 동작해야 해요(패널 쪽에서).

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] 패널이 이 제목으로 이름 붙었는가(aria-labelledby) [ ] Esc로도 닫히는가

## 6. 정상 사용 예시

```tsx
<aside aria-labelledby="req-title">
  <PanelHeader titleId="req-title" title="요청 내역" badge={<Badge tone="warning">처리 중</Badge>} onClose={close} />
</aside>
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| `<h2>제목</h2><button>✕</button>` | 닫기 이름·크기·토큰이 빠져요. | `<PanelHeader … />` |

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 제목 | `<h2>`. 패널을 이 제목으로 이름 붙여요. | ✅ |
| 닫기 | IconButton이라 이름 '닫기'가 읽혀요. | ✅ |
| 글자 대비 | 4.5:1 이상 | ✅ 제목 17.13 · 설명 5.86 |
| 포커스 표시 | 2px 파란 링 | ✅ 링 대비 5.75:1 |

## 9. 알려진 문제와 할 일

없음.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
