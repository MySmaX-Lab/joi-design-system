# CalendarTodo 계약

> 달력 칸(월 보기) 안의 할 일 한 줄이에요. 동그라미 체크박스 + 제목. 막대 모양인 일정(`CalendarEvent`)과 모양으로 구분해요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (2026-12-23) |
| Figma | `CalendarTodo` 컴포넌트 세트 (Components 페이지, node `988:1088`) · 6가지 (Done 2 × State 3) |
| 코드 | `src/components/CalendarTodo/CalendarTodo.tsx`, `CalendarTodo.module.css` · Code Connect `figma/CalendarTodo.figma.ts` |
| 먼저 필요한 것 | `tokens.css`, 아이콘 `IconCheck` |
| 쓰이는 곳 | 일정 탭 월 보기 달력 칸 (마감일 칸에 표시) |

## 1. 생김새

| 부분 | 값 |
|---|---|
| 전체 | 높이 21px, 폭은 칸에 맞춤(FILL), 좌우 안쪽 여백 6px, 모서리 4px, 바탕 없음 |
| 체크 동그라미 | 12px 원(테두리 1.5px), 제목과 간격 6px. 미완료: 테두리 `--control-border-default` · 완료: 채움 `--brand-background-primary` + 흰 체크 |
| 제목 | `--font-body-sm-medium`, 한 줄, 넘치면 말줄임(…) |
| 제목 색 | 미완료 `--text-neutral-primary` · 완료 `--text-neutral-tertiary` + **가운데 줄** |

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 설명 |
|---|---|---|---|
| `title` | `string` | **필수** | 할 일 제목 |
| `done` | `boolean` | `false` | 완료 여부 |
| `onToggle` | `(done: boolean) => void` | — | 동그라미를 눌렀을 때. 완료 ↔ 미완료 |
| `onOpen` | `() => void` | — | 제목을 눌렀을 때. 오른쪽 패널에 할 일 상세 |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Title (text) | `title` | ✅ | — |
| Done (variant) | `done` | ✅ | — |
| State: Default · Hover · Focus | (prop 없음) `:hover` · `:focus-visible` | ❌ 코드에 없음 | 마우스 · 키보드가 만드는 상태라 브라우저가 판단해요. Figma 값은 디자인 검토용이에요. |

## 4. 상태

| 상태 | 모양 |
|---|---|
| Hover | 바탕 `--background-neutral-tertiary` |
| Focus (키보드) | 2px 안쪽 테두리 `--border-focus` |
| 완료 | 체크 채움 + 제목 흐린 색 + 가운데 줄. 다시 누르면 미완료로 돌아가요 |

## 5. 쓰는 원칙

1. 할 일은 **마감일 칸**에만 표시해요. 시간이 없어서 주 · 일 보기에서는 맨 위 '종일' 줄에 보여요.
2. 동그라미 = 완료 체크, 제목 = 상세 열기. 누르는 자리를 둘로 나눠요.
3. 완료한 할 일은 필터 '완료한 할 일 보기'를 끄면 달력에서 숨겨요.
4. 할 일은 나만 보여요(공유 없음). 다른 사람 달력에는 나오지 않아요.

## 6. 시스템을 우회하는 반례 (하지 마세요)

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| 할 일을 `CalendarEvent` 막대로 표시 | 일정과 할 일이 구분되지 않아요. | `CalendarTodo` |
| 행 전체를 체크 영역으로 만듦 | 상세를 열려다 완료 처리돼요. | 동그라미만 체크, 제목은 상세 |
| 완료를 색만 바꿔 표시 | 색만으로는 상태를 알기 어려워요. | 체크 + 가운데 줄 함께 |

## 7. 접근성 요구사항

| 항목 | 요구사항 |
|---|---|
| 체크 | `<input type="checkbox">` 또는 `role="checkbox"` + `aria-checked`. 이름: "{제목} 완료" |
| 제목 | `<button>`. 누르면 상세가 열려요 |
| 키보드 | Tab으로 체크 → 제목 순서로 이동, Space로 체크, Enter로 상세 |
| 글자 대비 | 미완료 4.5:1 이상 · 완료(tertiary) 5.86:1 |
| 초점 표시 | 2px `--border-focus` |

## 8. 알려진 문제와 할 일

1. 마감이 지난 할 일('지남') 표시는 아직 디자인이 없어요.
2. 가운데 줄은 Figma 텍스트 스타일 `body/sm/medium-strike`로 표현했어요(텍스트 속성에 묶인 글자 꾸밈이 변형끼리 같이 바뀌는 문제 때문). 코드에서는 `text-decoration: line-through`.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-23 | 첫 작성 (Figma 컴포넌트 + 코드) |
