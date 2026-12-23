# CalendarTimeBlock 계약

> 주 · 일 보기 시간표 위의 일정 블록이에요. 길이(시간)에 맞춰 높이가 바뀌고, 짧은 일정은 한 줄로 줄어요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (2026-12-23) |
| Figma | `CalendarTimeBlock` 컴포넌트 세트 (Components 페이지, node `988:1095`) · 6가지 (Layout 2 × State 3) |
| 코드 | `src/components/CalendarTimeBlock/CalendarTimeBlock.tsx`, `CalendarTimeBlock.module.css` · Code Connect `figma/CalendarTimeBlock.figma.ts` |
| 먼저 필요한 것 | `tokens.css` |
| 쓰이는 곳 | 일정 탭 주 보기 · 일 보기 |

## 1. 생김새

| 부분 | 값 |
|---|---|
| 전체 | 모서리 10px, 안쪽 여백 4px 8px, 높이 = 일정 길이(시간 칸 높이에 비례). 최소 높이 40px |
| 바탕 · 왼쪽 막대 | 일정 색. 기본(JOI 파랑): 바탕 `--brand-background-tertiary`, 왼쪽 3px 막대 `--brand-background-primary` |
| 제목 | `--font-body-sm-semibold`, `--text-neutral-primary`, 한 줄 말줄임 |
| 보조 줄 | 시간 · 장소, `--font-caption-regular`, `--text-neutral-tertiary`, 한 줄 말줄임. Row일 때 제목과 간격 8px |

## 2. 줄 수 규칙 (Layout)

| 경우 | Layout | 모양 |
|---|---|---|
| 주 보기, 1시간 이상 | **Stack** | 제목 / 시간 · 장소 2줄 |
| 주 보기, 1시간 미만 | **Row** | `제목 … 시간` 한 줄 (장소 생략) |
| 일 보기 | **Row** | `제목  시간 · 장소` 한 줄 (폭이 넓어서) |

보조 줄이 칸 밖으로 넘치지 않게 하려는 규칙이에요. 40px 안에 두 줄이 들어가지 않으면 한 줄로 바꿔요.

## 3. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 설명 |
|---|---|---|---|
| `title` | `string` | **필수** | 일정 제목 |
| `meta` | `string` | — | 시간 · 장소 (예: "10:00 · 108호 회의실") |
| `layout` | `'stack' \| 'row'` | `'stack'` | 위 줄 수 규칙. 화면 쪽에서 길이 · 보기로 정해 넘겨요 |
| `color` | `{ bg, bar }` | JOI 파랑 | 일정 색 (`CalendarEvent`와 같은 팔레트) |
| `isPrivate` | `boolean` | `false` | 내 비공개 일정이면 제목 앞 자물쇠 |
| `onClick` | `() => void` | — | 오른쪽 패널에 일정 상세 |

## 4. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| Title · Meta (text) | `title` · `meta` | ✅ | — |
| Layout: Stack · Row | `layout` | ✅ (값은 소문자) | — |
| State: Default · Hover · Focus | (prop 없음) `:hover` · `:focus-visible` | ❌ | 브라우저가 판단하는 상태예요. |
| (없음) | `color` · `isPrivate` | 코드에만 | Figma는 기본 파랑만 그렸어요. 색은 일정 팔레트, 자물쇠는 `IconLock` 12px |

## 5. 상태

| 상태 | 모양 |
|---|---|
| Hover | 바탕 한 단계 진하게 (기본 색이면 `--brand-background-secondary`) |
| Focus (키보드) | 2px 안쪽 테두리 `--border-focus` |

## 6. 쓰는 원칙

1. 종일 일정 · 할 일은 블록이 아니라 맨 위 '종일' 줄에 둬요.
2. 다른 사람의 비공개 일정은 블록을 그리지 않아요(달력에 안 보임).
3. 장소 상태 뱃지(끝남 · 사용 중 · 비어 있음)는 첫 버전에서 넣지 않아요.

## 7. 접근성 요구사항

| 항목 | 요구사항 |
|---|---|
| 역할 | `<button>`. 이름은 보이는 글자 그대로 "{제목}, {시간 · 장소}". 비공개면 앞에 "비공개 일정" (화면에는 자물쇠, 낭독기에는 글자) |
| 글자 대비 | 제목 4.5:1 이상 |
| 초점 표시 | 2px `--border-focus` |

## 8. 알려진 문제와 할 일

1. 일정 색 팔레트는 변수가 없어요(`CalendarEvent`와 같은 문제).
2. 겹치는 일정의 나란히 배치 규칙은 아직 정하지 않았어요.

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-23 | 첫 작성 (Figma 컴포넌트 + 코드) |
