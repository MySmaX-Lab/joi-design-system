# PanelTodo 계약

> 오른쪽 날짜 패널의 할 일 한 줄이에요. 체크로 완료하고, 제목을 누르면 할 일 상세로 바뀌어요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (2026-12-23) |
| Figma | `Row/PanelTodo` 컴포넌트 세트 (Components 페이지, node `993:1093`) · 6가지 (Done 2 × State 3) |
| 코드 | `src/components/PanelTodo/PanelTodo.tsx`, `PanelTodo.module.css` · Code Connect `figma/PanelTodo.figma.ts` |
| 먼저 필요한 것 | `tokens.css`, 아이콘 `IconCheck` |
| 쓰이는 곳 | 일정 탭 오른쪽 패널의 '할 일' 묶음 (할 일이 없으면 묶음째 숨김) |

## 1. 생김새

| 부분 | 값 |
|---|---|
| 전체 | 높이 56px, 폭 FILL, 안쪽 여백 10px 12px, 모서리 10px, 바탕 `--background-neutral-secondary` |
| 체크 동그라미 | 18px 원(테두리 1.5px), 글자와 간격 10px. 미완료 테두리 `--control-border-default` · 완료 채움 `--brand-background-primary` |
| 제목 | `--font-body-md-semibold`, 한 줄 말줄임. 미완료 `--text-neutral-primary` · 완료 `--text-neutral-tertiary` + 가운데 줄 |
| 마감 | `--font-caption-regular`, `--text-neutral-tertiary`. 예: "12월 31일 (목)까지" |

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 설명 |
|---|---|---|---|
| `title` | `string` | **필수** | 할 일 제목 |
| `due` | `string` | **필수** | 마감 표시 글자 (예: "12월 31일 (목)까지") |
| `done` | `boolean` | `false` | 완료 여부 |
| `onToggle` | `(done: boolean) => void` | — | 체크를 눌렀을 때 |
| `onOpen` | `() => void` | — | 제목을 눌렀을 때. 패널이 할 일 상세로 바뀌어요 |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Title · Due (text) | `title` · `due` | ✅ | — |
| Done (variant) | `done` | ✅ | — |
| State: Default · Hover · Focus | (prop 없음) `:hover` · `:focus-visible` | ❌ 코드에 없음 | 브라우저가 판단하는 상태예요. Figma 값은 디자인 검토용. |

## 4. 상태

| 상태 | 모양 |
|---|---|
| Hover | 바탕 `--background-neutral-tertiary` |
| Focus (키보드) | 2px 안쪽 테두리 `--border-focus` |
| 완료 | 체크 채움 + 제목 흐린 색 + 가운데 줄. 스낵바 "할 일을 완료했어요", 다시 누르면 "완료를 취소했어요" |

## 5. 쓰는 원칙

1. 달력의 `CalendarTodo`와 완료 표현(체크 + 가운데 줄)을 똑같이 맞춰요. 한쪽에서 바꾸면 다른 쪽도 바로 바뀌어요.
2. 체크 = 완료, 제목 = 상세. 누르는 자리를 나눠요.
3. 마감 글자는 데이터 자리라 날짜를 써도 돼요. (스낵바 · 옵션 문구에는 날짜를 넣지 않음 — [범용 문구 규칙](../README.md#범용-문구-규칙-2026-12-23))

## 6. 접근성 요구사항

| 항목 | 요구사항 |
|---|---|
| 체크 | `role="checkbox"` + `aria-checked`, 이름 "{제목} 완료" |
| 제목 | `<button>` |
| 키보드 | Tab 체크 → 제목, Space 체크, Enter 상세 |
| 완료 알림 | 스낵바(`role="status"`)로 결과를 알려요 |
| 초점 표시 | 2px `--border-focus` |

## 7. 알려진 문제와 할 일

1. 가운데 줄은 Figma 텍스트 스타일 `body/md/semibold-strike`로 표현했어요. 코드에서는 `text-decoration: line-through`.
2. 마감 지난 할 일 표시는 아직 디자인이 없어요.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-23 | 첫 작성 (Figma 컴포넌트 + 코드) |
