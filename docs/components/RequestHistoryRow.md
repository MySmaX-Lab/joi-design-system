# RequestHistoryRow 계약

> 요청 이력 한 줄이에요. 왼쪽 점과 세로선으로 시간 순서를 이어요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `Row/RequestHistory` (node `747:3999`) |
| 코드 | `src/components/RequestHistoryRow/` |
| 먼저 필요한 것 | `tokens.css` |
| 쓰이는 곳 | 요청 내역 패널(3-3~3-5, 4-2) |

## 1. 어디에서 가져오나

```tsx
import { RequestHistoryRow } from './ui';
import type { RequestHistoryRowProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| event · time | string | **필수** | '의견 보냄' · '오늘 오전 10:42' |
| last | boolean | false | 마지막 줄은 세로선을 숨겨요 |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Event · Time (글자) | `event` · `time` | ✅ | — |
| (없음) | `last` | 코드에만 | 마지막 줄 아래로 선이 이어지지 않게. |

## 4. 쓰는 원칙

1. `<ol>` 안에 시간 순서대로 넣어요.
2. 마지막 줄에 `last`.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **리뷰 체크리스트**: [ ] 부모가 ol인가 [ ] 마지막 줄에 last가 있는가

## 6. 정상 사용 예시

```tsx
<ol>{log.map((e, i) => <RequestHistoryRow key={e.id} event={e.text} time={e.time} last={i === log.length - 1} />)}</ol>
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| `<div>` 목록 안에 넣기 | `<li>`가 목록 밖에 있어요. | `<ol>` |

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 목록 | `<ol>`이라 순서가 전달돼요. 점·선은 `aria-hidden`. | ✅ |
| 글자 대비 | 4.5:1 이상 | ✅ 일 17.13 · 시간 5.86 |

## 9. 알려진 문제와 할 일

1. 점 10px, 선 2px, 왼쪽 칸 14px은 숫자예요.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
