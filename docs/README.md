# JOI Office UI 문서

## 컴포넌트 완료 기준

컴포넌트 하나를 **완료**로 바꾸려면 아래 두 가지를 모두 갖춰야 해요. 진행표의 '상태'와 '계약 문서' 칸이 둘 다 완료여야 해요.

### A. 코드

1. Figma 변수에 대응하는 토큰(`tokens.css`)이 먼저 있고, 컴포넌트는 그 토큰만 써요.
2. Figma의 variant와 component property를 분석해 코드 props로 바꿔요.
3. 고르는 속성(variant)은 Figma에 정의된 값만 쓸 수 있게 TypeScript 유니언 타입으로 막아요.
4. 색·간격·모서리·그림자 값은 컴포넌트에 숫자로 적지 않고 토큰을 써요. 토큰이 없는 값은 주석으로 이유를 적고, Figma에 변수를 추가하는 할 일로 남겨요.
   - 예외(2026-12-21 결정): **장식용 작은 크기 값**(상태 점 7·8·10px, 단계 선 2px, 링크 아이콘 14px, 아이콘 타일 34px, 막대 모서리 6px, 목록 행 높이 44px, 시간 칸 128px처럼 한 컴포넌트에서만 쓰는 값)은 변수를 만들지 않고 숫자로 둬요. 대신 CSS 파일 첫 줄 주석에 `예외: …`로 적고, 아래 '숫자로 남겨 둔 값' 표에 올려요.
5. 모든 상태를 브라우저에 띄워 Figma와 나란히 비교해요.

### B. 계약 문서 (`docs/components/<이름>.md`)

1. 어디에서 가져오는지
2. 어떤 속성이 있고, 각각 어떤 값을 만들 수 있는지
3. Figma 속성 ↔ 코드 prop 대응표 (일대일이 아닌 것은 이유)
4. 쓰는 원칙
5. 제대로 썼는지 확인하는 법 (타입 검사, 검색, 리뷰 체크리스트, 나중에 자동화할 것)
6. 정상 사용 예시와 시스템을 우회하는 반례
7. 접근성 요구사항 (키보드, 이름, 포커스, 누르는 영역, 대비, 상태 알림)
8. 알려진 문제와 할 일

## 문서 목록

컴포넌트 59개. 화면 조립 예시: [screens/space.md](screens/space.md)

### 동작·표시

| 컴포넌트 | 계약 문서 |
|---|---|
| Button | [components/Button.md](components/Button.md) |
| IconButton | [components/IconButton.md](components/IconButton.md) |
| Link | [components/Link.md](components/Link.md) |
| FloatingButton | [components/FloatingButton.md](components/FloatingButton.md) |
| Badge | [components/Badge.md](components/Badge.md) |
| CountBadge | [components/CountBadge.md](components/CountBadge.md) |
| Avatar | [components/Avatar.md](components/Avatar.md) |
| JoiMascot | [components/JoiMascot.md](components/JoiMascot.md) |
| Snackbar | [components/Snackbar.md](components/Snackbar.md) |

### 입력·선택

| 컴포넌트 | 계약 문서 |
|---|---|
| Switch | [components/Switch.md](components/Switch.md) |
| Stepper | [components/Stepper.md](components/Stepper.md) |
| Checkbox | [components/Checkbox.md](components/Checkbox.md) |
| Radio | [components/Radio.md](components/Radio.md) |
| RadioCard | [components/RadioCard.md](components/RadioCard.md) |
| Input | [components/Input.md](components/Input.md) |
| Textarea | [components/Textarea.md](components/Textarea.md) |
| Select | [components/Select.md](components/Select.md) |
| Tabs | [components/Tabs.md](components/Tabs.md) |
| SegmentedControl | [components/SegmentedControl.md](components/SegmentedControl.md) |
| FilterChip | [components/FilterChip.md](components/FilterChip.md) |
| InputChip | [components/InputChip.md](components/InputChip.md) |
| DayToggle | [components/DayToggle.md](components/DayToggle.md) |
| InlineSelect | [components/InlineSelect.md](components/InlineSelect.md) |
| TitleInput | [components/TitleInput.md](components/TitleInput.md) |
| GhostInput | [components/GhostInput.md](components/GhostInput.md) |
| ColorButton | [components/ColorButton.md](components/ColorButton.md) |
| ColorSwatch | [components/ColorSwatch.md](components/ColorSwatch.md) |
| ListToggle | [components/ListToggle.md](components/ListToggle.md) |

### 배치

| 컴포넌트 | 계약 문서 |
|---|---|
| Sidebar | [components/Sidebar.md](components/Sidebar.md) |
| NavItem | [components/NavItem.md](components/NavItem.md) |
| PageHeader | [components/PageHeader.md](components/PageHeader.md) |
| PanelHeader | [components/PanelHeader.md](components/PanelHeader.md) |
| SidePanel | [components/SidePanel.md](components/SidePanel.md) |

### 공간 탭

| 컴포넌트 | 계약 문서 |
|---|---|
| SpaceListItem | [components/SpaceListItem.md](components/SpaceListItem.md) |
| SpaceHeader | [components/SpaceHeader.md](components/SpaceHeader.md) |
| SensorReading | [components/SensorReading.md](components/SensorReading.md) |
| FeedbackPrompt | [components/FeedbackPrompt.md](components/FeedbackPrompt.md) |
| DeviceCard | [components/DeviceCard.md](components/DeviceCard.md) |
| StatusBanner | [components/StatusBanner.md](components/StatusBanner.md) |
| ScheduleRow | [components/ScheduleRow.md](components/ScheduleRow.md) |
| MyRequestRow | [components/MyRequestRow.md](components/MyRequestRow.md) |
| RequestHistoryRow | [components/RequestHistoryRow.md](components/RequestHistoryRow.md) |
| MenuOption | [components/MenuOption.md](components/MenuOption.md) |

### 일정

| 컴포넌트 | 계약 문서 |
|---|---|
| CalendarDay | [components/CalendarDay.md](components/CalendarDay.md) |
| CalendarEvent | [components/CalendarEvent.md](components/CalendarEvent.md) |
| CalendarTodo | [components/CalendarTodo.md](components/CalendarTodo.md) |
| CalendarTimeBlock | [components/CalendarTimeBlock.md](components/CalendarTimeBlock.md) |
| PanelTodo | [components/PanelTodo.md](components/PanelTodo.md) |
| DatePickerDay | [components/DatePickerDay.md](components/DatePickerDay.md) |

### 목록 한 줄

| 컴포넌트 | 계약 문서 |
|---|---|
| InfoItem | [components/InfoItem.md](components/InfoItem.md) |
| ActivityLogRow | [components/ActivityLogRow.md](components/ActivityLogRow.md) |
| SpaceRequestRow | [components/SpaceRequestRow.md](components/SpaceRequestRow.md) |
| SpaceFeedbackRow | [components/SpaceFeedbackRow.md](components/SpaceFeedbackRow.md) |
| MemberRow | [components/MemberRow.md](components/MemberRow.md) |
| ApiKeyRow | [components/ApiKeyRow.md](components/ApiKeyRow.md) |
| SetupStep | [components/SetupStep.md](components/SetupStep.md) |
| LeaveRecordRow | [components/LeaveRecordRow.md](components/LeaveRecordRow.md) |
| LeaveBalanceRow | [components/LeaveBalanceRow.md](components/LeaveBalanceRow.md) |
| LeaveApprovalRow | [components/LeaveApprovalRow.md](components/LeaveApprovalRow.md) |

### 카드

| 컴포넌트 | 계약 문서 |
|---|---|
| TodayScheduleCard | [components/TodayScheduleCard.md](components/TodayScheduleCard.md) |
| MyTasksCard | [components/MyTasksCard.md](components/MyTasksCard.md) |
| SettingsCard | [components/SettingsCard.md](components/SettingsCard.md) |
| ResultNote | [components/ResultNote.md](components/ResultNote.md) |

## 표 글자색 규칙 (2026-12-21)

모든 표·목록 줄(공간 일정, 휴가 내역, 연차, 멤버, 요청, 연결 키 …)은 같은 규칙을 따라요. **지난 내역·0·빈 값(—)도 흐리게 하지 않아요** — 상태는 배지로 알려요.

| 칸 | 글자색 · 굵기 | 예 |
|---|---|---|
| 줄의 이름·제목 | `text/neutral/primary` · semibold | 직원 이름, 공간 이름, 회의 제목, 키 이름 |
| 값 | `text/neutral/primary` · regular | 기간, 일수, 연차 숫자(0 포함), 내용, 온도 |
| 분류·속성 | `text/neutral/secondary` · regular | 휴가 종류, 역할, 담당 공간, 요청자, 키 끝자리, 마지막 사용 |
| 이름 아래 보조 줄 · 시간 | `text/neutral/tertiary`, 12px 캡션이면 `muted`도 가능 (아래 캡션 색 규칙) | 층, 아이디, 입사일, '20시간 전' |
| 빈 값 | 그 칸의 색 그대로 `—` | 담당 공간 없음 |

흐림(투명도)·`text/neutral/disabled`는 고를 수 없는 옵션·비활성 버튼에만 써요.

## 캡션 색 규칙 (2026-12-22)

작은 보조 글자를 어디까지 연하게 쓸 수 있는지 정해요. **캡션만 완화**하기로 했어요.

| 글자 | 가장 연한 색 | 흰 바탕 대비 |
|---|---|---|
| 12px 캡션(`font-caption-*`)의 보조 정보 — 시간, 아이디, 입사일, 도움말·안내, 개수 | `text/neutral/muted` | 3.77 : 1 |
| 그 밖의 모든 글자 — 14px 이상, 이름·값, 라벨·열 머리, 누를 수 있는 글자 | `text/neutral/tertiary` | 5.86 : 1 |

- WCAG 2.2 AA(1.4.3)는 일반 글자에 4.5 : 1을 요구해요. 12px 캡션의 `muted`는 **알고 정한 예외**예요. 접근성 점검에서 이 항목은 지적될 수 있어요.
- 점·아이콘 같은 글자가 아닌 표시는 3 : 1이 기준이라 `muted`(3.77)도 괜찮아요.

## 범용 문구 규칙 (2026-12-23)

정해진 문구(스낵바 · 옵션 이름 · 안내 · 빈 상태 · 버튼)에는 **상황마다 바뀌는 데이터를 넣지 않아요.** 문구는 그대로 두고 데이터만 바뀌어도 어디서든 다시 쓸 수 있어야 해요.

| 넣지 않는 것 | 예 |
|---|---|
| 날짜 · 요일 · 시각 | `12월 31일 (목)`, `12/30 (수)`, `오후 3시` |
| 이름 · 제목 | 할 일 제목, 사람 이름, 공간 이름 |
| 개수 · 금액 | `3건`, `2명` |

| 자리 | O | X |
|---|---|---|
| 스낵바 | 할 일을 추가했어요 | 할 일로 추가했어요 · 12월 31일 (목)까지 |
| 스낵바 | 할 일을 완료했어요 | 4분기 보고서 제출 · 완료했어요 |
| 옵션 이름 | 하루 전 오전 9시 | 하루 전 오전 9시 · 12/30 (수) |

- 실제 값은 **값을 보여 주는 자리**(입력칸 · 상세의 정보 줄 · 목록의 보조 줄 · 제목)에만 보여요.
- 데이터가 꼭 있어야 뜻이 통할 때만 넣고, 그때는 문구 틀을 정해 둬요(예: `{n}명 참석`). 화면 시안에도 틀과 예시 값을 같이 적어요.

## 군더더기 문구 금지 규칙 (2026-12-23)

**화면만 봐도 알 수 있는 것은 글로 설명하지 않아요.** 설명이 필요해 보이면 문구를 더하기 전에 화면(아이콘 · 위치 · 상태 표시)을 먼저 고쳐요.

넣지 않는 문구:

| 종류 | 예 (X) |
|---|---|
| 조작법 안내 — 누르기 · 체크 · 끌기처럼 흔한 조작 | 제목 앞 동그라미를 누르면 완료돼요 / 동그라미를 다시 누르면 완료가 취소돼요 |
| 이미 보이는 것을 한 번 더 말하기 | 체크박스 아래 "체크하면 비공개가 돼요" (툴팁이 이미 설명함) |
| 라벨 · 제목 · 상태 표시와 같은 내용 반복 | 범례 "일정 · 할 일" (색 · 모양으로 이미 구분됨) |

넣는 문구 (이럴 때만):

- 화면만으로는 알 수 없는 **결과 · 영향** — 예: 비공개 툴팁 "참석자에게만 보여요. 회의실에는 '비공개 일정'으로 표시돼요."
- **되돌릴 수 없는 동작** 전 확인 · **오류** 안내 · **빈 상태** 안내
- 문구를 넣기 전에 "이 줄을 지우면 사용자가 헷갈리거나 실수하나?"를 물어요. 아니면 지워요.

## 팝업(가운데 창) 위치 규칙 (2026-12-23)

새 일정 · 일정 수정 · 확인 창처럼 화면 위에 뜨는 **가운데 팝업은 화면 정가운데**(가로 · 세로 모두)에 둬요. 위쪽에 붙이지 않아요.

| 항목 | 규칙 |
|---|---|
| 위치 | 가로 · 세로 모두 가운데. 바탕은 어둡게 가림 |
| 화면 가장자리 여백 | 위 · 아래 최소 32px |
| 팝업이 화면보다 길 때 | 팝업 높이는 화면 높이 − 64px까지. 넘치면 머리(제목 · 닫기)는 고정하고 본문만 스크롤 |
| 팝업 안의 작은 목록 · 달력 | 자기 입력칸 바로 아래에 붙여요(가운데 정렬 대상 아님) |
| 팝업 위에 뜨는 확인 창 | 아래 팝업 전체를 어둡게 가리고, 그 가운데에 둬요 |

- Figma에서는 팝업을 감싸는 바탕 프레임(자동 레이아웃)의 정렬을 **가운데 · 가운데**로 두고, 위 · 아래 패딩을 같게(32px) 둬요. 위쪽 정렬로 두면 개발에서도 그대로 위쪽에 붙어요.
- 고친 기록: 「새 일정 · 간단 등록 v3」는 팝업이 위쪽(32px)에 붙어 있었고, 개발도 그대로 반영됨 → v4에서 가운데로 고치고 개발에 수정 요청.

## 숫자로 남겨 둔 값 (Figma 변수가 없는 것)

| 값 | 어디 | 이유 |
|---|---|---|
| 0.8초 (스피너 회전) | Button | Figma에 움직임 변수가 없어요 |
| 0.15초 (스위치 움직임) | Switch | 위와 같아요 |
| 40% (비활성 흐림) | Switch, Stepper | Figma Disabled 변형이 레이어 투명도 40%라 변수가 없어요 |
| 7·8·10px (상태 점) | SpaceListItem, ActivityLogRow, StatusBanner 등 | 장식용 작은 크기 — 숫자 허용 규칙 |
| 2px (단계 선) | StatusBanner | 위와 같아요 |
| 14px (링크 아이콘) · 34px (아이콘 타일) | SettingsCard, DeviceCard 등 | 위와 같아요 |
| 6px (밝기 막대 모서리) | DeviceCard | 위와 같아요 |
| 44px (공간 목록 행) · 128px (일정 시간 칸) | SpaceListItem, ScheduleRow | 위와 같아요 |
| 42px (선택 옵션 높이) · 400px (목록 최대 높이) · 420px (오른쪽 패널 너비) | Select, SidePanel | Figma 원본 크기, 변수 없음 |

## 자동 검사와 동기화

| 명령 | 하는 일 |
|---|---|
| `npm run check` | 타입 → oxlint(jsx-a11y 규칙) → 계약 검사 → Storybook 모든 이야기 axe 검사 |
| `npm run check:contract` | 폴더마다 index·CSS·계약 문서·이야기가 있는지, 숫자 색에 이유 주석이 있는지, 없는 토큰을 쓰지 않는지, 화면에서 기본 요소를 직접 쓰지 않는지 |
| `npm run storybook` | 컴포넌트 전시장 (상태별 이야기 83개, 접근성 패널) |
| `npm run sync:tokens` | Figma에서 내보낸 `tokens-src/figma-export.json`(scripts/figma/export-tokens.js로 만듦) → tokens.css 다시 만들고 Figma 값과 비교 |
| `npm run sync:icons` | Figma REST API(file nodes + images, 게시 불필요)로 Icon/* · Logo/* SVG를 받아 icons.tsx 다시 만들기 (`FIGMA_TOKEN`, file_content:read). 토큰 없이: `--from <export-icons.js 결과>`. 매주 자동 PR: `.github/workflows/sync-icons.yml` |
| `npm run build:lib` | 라이브러리 묶음(dist/: ESM + style.css + 타입) |
| `npx figma connect parse` | Code Connect 템플릿(figma/*.figma.ts) 문법 확인 |
