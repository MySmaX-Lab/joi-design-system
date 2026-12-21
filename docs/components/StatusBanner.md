# StatusBanner 계약

> 회의 공간의 지금 상태(비어 있음 / 회의 중)와 오늘 회의 일정을 한 덩어리로 보여 줘요.

| 항목 | 값 |
|---|---|
| 상태 | 사용 가능 (v0.5, 2026-12-18) |
| Figma | `Card/StatusBanner` (node `876:6868`) |
| 코드 | `src/components/StatusBanner/` |
| 먼저 필요한 것 | `Button`, 아이콘 |
| 쓰이는 곳 | 회의 공간 상세(2-x, 6-x) |

## 1. 어디에서 가져오나

```tsx
import { StatusBanner } from './ui';
import type { StatusBannerProps } from './ui';
```

## 2. 속성과 만들 수 있는 값

| prop | 타입 | 기본값 | 만들 수 있는 값 |
|---|---|---|---|
| state | 'empty' \| 'inMeeting' | **필수** | 빈 동그라미 · 파란 점 |
| title | string | 상태별 '비어 있음' / '회의 중' | 제목 |
| description | string | 없음 | '14:00까지 사용 가능' |
| action | { label, onClick, loading, disabled } | 없음 | 주 버튼(회의 시작/끝내기). 없으면 숨김 |
| schedule | MeetingStep[] | 없음 | { time, title, host, status: 'now' \| 'next' }. 비면 숨김 |
| onViewAll | () => void | 없음 | '전체 일정 ›' 링크 |

## 3. Figma 속성 ↔ 코드 prop 대응표

| Figma 속성 | 코드 prop | 일대일? | 그렇게 한 이유 |
|---|---|---|---|
| State (Empty · InMeeting) | `state` | ✅ | — |
| Show action (boolean) + 안쪽 Button | `action` | ❌ 둘 → 하나 | 객체를 주면 보이고 없으면 숨겨요. 켜기 중(loading)도 함께. |
| Show schedule (boolean) + 일정 단계 | `schedule` 배열 | ❌ 둘 → 하나 | 데이터가 있으면 보이고 비면 숨겨요. |
| 단계 점 색·태그(화면에서 덮어쓰던 것) | `status: 'now' \| 'next'` | 코드에만 | 강조는 한 상태에 하나만: 'now'가 있으면 '지금'(파랑)만, 없으면 '다음'(파랑)만 보여요. 나머지는 빈 동그라미. |

## 4. 쓰는 원칙

1. 주 버튼은 파란 Primary 하나만.
2. 켜는 중에는 `action.loading`으로 버튼을 막아요(2-2).
3. 일정은 오늘 남은 것만 최대 3개, 지금 진행 중은 'now', 바로 다음은 'next'. 둘 다 줘도 화면엔 '지금'만 강조돼요.

## 5. 제대로 썼는지 확인하는 법

- **타입 검사** `npx tsc --noEmit`: 필수 prop이 빠지거나 정해지지 않은 값을 넣으면 오류가 나요.
- **검색**
  ```bash
  # 배너를 직접 만든 곳
  grep -rn "사용 가능" src --include=*.tsx | grep -v StatusBanner
  ```
- **리뷰 체크리스트**: [ ] now/next가 각각 하나 이하인가 [ ] 버튼이 켜는 중에 막히는가

## 6. 정상 사용 예시

```tsx
<StatusBanner state="empty" description="14:00까지 사용 가능"
  action={{ label: '회의 시작', onClick: start, loading: starting }}
  schedule={[{ time: '14:00~16:00', title: '디자인 리뷰', host: '정하은', status: 'next' }, …]}
  onViewAll={openSchedule} />
```

## 7. 시스템을 우회하는 반례

| 반례 | 무엇이 문제인가 | 이렇게 바꿔요 |
|---|---|---|
| `action={{ label: '회의 시작' }}`인데 Danger 버튼으로 바꾸기 | 규칙(파란 주 버튼)과 달라요. | 그대로 |
| 단계 점을 `style`로 초록 칠하기 | 낭독기가 지금 회의를 모름. | `status: 'now'` |

## 8. 접근성 요구사항

| 항목 | 요구사항 | 지금 상태 |
|---|---|---|
| 일정 | `<ol>` 목록, 지금 진행 중인 단계에 `aria-current="step"`. | ✅ |
| 글자 대비 | 4.5:1 이상 | ✅ 제목 16.37 · 설명 8.62 · 시간 8.62 · 사람 5.60 |
| 점 | 장식이라 `aria-hidden`, 상태는 글자로 전해요. | ✅ |
| 포커스 표시 | 2px 파란 링 | ✅ 링 대비 5.75:1 |

## 9. 알려진 문제와 할 일

1. 상태 점 8px · 단계 점 10px · 선 2px · 링크 아이콘 14px은 숫자예요(질문 모음 3번).
2. 제목 글자를 20/Bold(heading/modal)로 연결했어요(질문 모음 1번).

## 바뀐 기록

| 날짜 | 내용 |
|---|---|
| 2026-12-18 | 첫 작성 (v0.5) |
