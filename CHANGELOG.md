# 바뀐 내용 (CHANGELOG)

버전은 [유의적 버전(SemVer)](https://semver.org/lang/ko/)을 따라요: 부서지는 변경은 MAJOR, 기능 추가는 MINOR, 고침은 PATCH.
1.0.0 전(0.x)에는 MINOR에서도 prop 이름이 바뀔 수 있어요.

## 다음 버전 (아직 내보내지 않음)
- 바뀜: `NavItem` 숫자 배지가 줄 오른쪽 끝 대신 메뉴 이름 바로 옆(간격 6px)에 붙어요. Figma `NavItem`도 Label group으로 맞춤
- 예시 데이터: 사이드바 프로필 역할을 회사 이름('마이스맥스') 대신 역할('직원')로, 전체 관리자 예시 이름을 'Grace'로
- 바뀜(부서지는 변경): 사이드바 메뉴 정리 — `sidebarMenus.staff`는 홈 · 일정 · 공간, `sidebarMenus.admin`은 홈 · 일정 · 공간 · 자동화 · 관리자. `sidebarMenus.staffMessenger`는 없앴어요(쓰던 곳은 `staff`로 바꿔 주세요). Figma `Sidebar`도 Menu=Staff · Admin 두 가지로 맞춤
- 아이콘: Figma에서 새로 가져옴 — `IconNavAutomation`(자동화 메뉴), `IconRefresh`, `IconWifiOff`. `IconSettings`는 Figma 원본 기준으로 다시 만듦(선 굵기 1.5)
- 고침: `npm run sync:icons`가 게시된 컴포넌트만 주는 API를 써서 게시 전 파일에선 아이콘을 못 받던 문제 → file nodes API로 바꿈. 토큰 없이 `--from` 길 추가
- 추가: GitHub Actions "아이콘 가져오기"(매주 + 버튼), 바뀌면 PR
- 고침: 아이콘 생성기가 black 같은 이름 색을 걸러요
- 아이콘: Figma 원본에서 다시 만듦(`IconSensor` 선 경로 표기만 바뀜, 모양 같음)
- Figma 쪽: 컴포넌트 69개(세트)에 GitHub 계약 문서 링크와 `import` 한 줄 설명 추가

## 0.2.0 — 2026-12-21
- 추가: `DeviceCard` `state="error"` (응답 없음 — 빨간 아이콘 칸·상태 글자, Figma `Row/Device` State=Error)
- 추가: 토큰 `--background-neutral-hover` (회색 바탕 버튼 마우스 올림)
- 바뀜: `--size-layout-sidebar` 132 → 150px, `Sidebar` 너비가 이 변수를 써요
- 바뀜(부서지는 변경): `LeaveRecordRow`의 `past` prop을 없앴어요. 지난 내역도 흐리게 하지 않아요
- 바뀜: `StatusBanner` 파란 강조는 한 상태에 하나(회의 중엔 '지금'만), `Stepper` −·+ 바탕을 구간 선택 회색과 같게
- 바뀜(부서지는 변경): `InlineSelect`가 브라우저 기본 목록 대신 JOI 모양 목록(MenuOption 줄)을 펼쳐요. `onChange`는 이벤트 대신 고른 값을 넘기고, `groups`(구분선) · `meta` · `disabled` 옵션이 생겼어요
- 추가: `MenuOption` `disabled` · `metaTone`, 고른 줄은 연한 파랑(brand/background/secondary) + 파란 이름
- 추가: `utils/useSelectOnly` — Select · InlineSelect가 같은 키보드 동작을 써요
- 바뀜: `SettingsCard` 제목 줄과 표 사이 구분선 없이 12px(관리자 표 카드와 같음), 표와 아래 버튼 줄은 14px. 연결 키 표 머리에 위 여백 8px
- 바뀜(부서지는 변경): `ScheduleRow`의 `past` prop을 없앴어요. `LeaveBalanceRow` 예정 0도 흐리게 하지 않아요 — 표 글자색 규칙(docs/README.md)
- Figma 쪽: `Select`·`Select/Listbox`·`Select/Option`·`Select/Group label`·`SidePanel`·`Icon/sensor`·`Icon/sidebar` 컴포넌트가 생겨 코드 컴포넌트와 짝이 맞아요

## 0.1.0 — 2026-12-21
처음 묶은 버전이에요.

- 토큰: 색·간격·크기·글자·그림자 133개 (`tokens.css`)
- 아이콘: Figma `Icon/*` + `Logo/Slack` (자동 생성)
- 컴포넌트 59개: 동작(Button·IconButton …), 입력(Checkbox·Radio·Input·Select·Tabs …), 공간 탭 조각, 목록 줄, 카드, 패널
- 화면 조립 예시: 공간 탭(1-x ~ 5-x) — `demo/`
- 검사: 타입 · oxlint(jsx-a11y) · 계약 검사 · Storybook 전 이야기 axe 검사 (`npm run check`)

### 알려진 것
- `text/neutral/muted` 작은 글자 대비 3.77:1 — 2026-12-21 디자인 결정으로 유지 (axe 검사에서는 경고로만 보여요)
- Code Connect 템플릿 7개는 만들었지만 Figma에 올리지 못했어요(요금제·라이브러리 게시 필요)
