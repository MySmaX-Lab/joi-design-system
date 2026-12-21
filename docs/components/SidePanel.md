# SidePanel 계약

> 오른쪽에서 열리는 창의 틀이에요. 머리(PanelHeader) · 내용 · 아래 버튼 줄.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `SidePanel (Body · Footer 칸)` (node `929:6854`) |
| 코드 | `src/components/SidePanel/` |
| 먼저 필요한 것 | `tokens.css`, `PanelHeader` |
| 쓰이는 곳 | 문제 알리기, 요청 내역 |

## 1. 어디에서 가져오나

```tsx
import { SidePanel } from './ui';
import type { SidePanelProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| open · onClose | boolean · () => void | **필수** | — |
| title | string | **필수** | — |
| footer | ReactNode | — | 아래 버튼 줄 |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| 안쪽 PanelHeader Title | `title` | ❌ | 인스턴스의 PanelHeader에서 바꿔요. |
| Body 칸(slot) | `children` | ✅ | — |
| Footer 칸(slot) | `footer` | ✅ | — |

## 4. 쓰는 원칙

1. 한 번에 하나만 열어요.
2. 아래 버튼: 취소(secondary) + 주 동작(primary).

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] 닫힌 뒤 포커스가 연 버튼으로 돌아가는가

## 6. 정상 사용 예시

```tsx
<SidePanel open={open} title="문제 알리기" onClose={close} footer={<><Button variant="secondary" size="xl">취소</Button><Button size="xl">접수하기</Button></>}>…</SidePanel>
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 패턴 | WAI-ARIA APG Dialog (Modal): role=dialog · aria-modal · aria-labelledby | ✅ |
| 포커스 | 열면 첫 칸, Tab은 창 안에서만, Esc·바깥 누르면 닫힘, 닫으면 연 버튼으로 | ✅ 시험함 |

## 9. 알려진 문제와 할 일

1. 패널 너비 420px은 숫자예요(크기 변수 없음).

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
