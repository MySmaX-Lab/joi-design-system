"""컴포넌트별 Storybook 이야기(stories) 파일을 만들어요. 상태 예시는 Figma 변형과 같은 이름으로 둬요.
사용: python3 scripts/gen_stories.py  →  src/components/<이름>/<이름>.stories.tsx"""
import os
S = {}  # 이름: (import 줄 추가, 그룹, [(이야기 이름, JSX)])
def add(name, group, stories, extra=''):
    S[name] = (extra, group, stories)

add('Button', '동작', [('Primary', '<Button>저장</Button>'), ('Secondary', '<Button variant="secondary">취소</Button>'), ('Ghost', '<Button variant="ghost">더 보기</Button>'),
    ('Danger', '<Button danger>삭제</Button>'), ('Loading', '<Button loading>저장 중</Button>'), ('Disabled', '<Button disabled>저장</Button>'),
    ('Sizes', '<div style={{ display: "flex", gap: 12, alignItems: "center" }}><Button size="sm">sm</Button><Button size="md">md</Button><Button size="lg">lg</Button><Button size="xl">xl</Button></div>')])
add('IconButton', '동작', [('Default', '<IconButton label="설정" icon={<IconSettings />} />')], "import { IconSettings } from '../../icons';")
add('FloatingButton', '동작', [('Default', '<FloatingButton />')])
add('Badge', '표시', [('Tones', '<div style={{ display: "flex", gap: 8 }}><Badge tone="brand">사람 있음</Badge><Badge tone="success">연결됨</Badge><Badge tone="warning">처리 중</Badge><Badge tone="danger">오류</Badge><Badge tone="neutral">비어 있음</Badge></div>')])
add('CountBadge', '표시', [('Default', '<CountBadge count={5} />'), ('Over99', '<CountBadge count={120} />')])
add('Avatar', '표시', [('Default', '<Avatar name="Lindy" />'), ('Warning', '<Avatar name="김민지" tone="warning" size="lg" />')])
add('JoiMascot', '표시', [('Default', '<JoiMascot />')])
add('Snackbar', '표시', [('Default', '<Snackbar floating={false}>의견을 보냈어요</Snackbar>')])
add('Switch', '입력', [('Off', '<Switch aria-label="알림" />'), ('On', '<Switch aria-label="알림" defaultChecked />'), ('Disabled', '<Switch aria-label="알림" disabled />')])
add('Stepper', '입력', [('Default', '<Stepper label="설정 온도" defaultValue={24} min={18} max={30} formatValue={(v) => `${v}°C`} />')])
add('Checkbox', '입력', [('Default', '<Checkbox label="체크박스" />'), ('Checked', '<Checkbox label="체크박스" defaultChecked />'), ('Indeterminate', '<Checkbox label="체크박스" indeterminate />'), ('Disabled', '<Checkbox label="체크박스" disabled />')])
add('Radio', '입력', [('Group', '<fieldset style={{ border: 0, display: "flex", gap: 16 }}><legend>알림 방법</legend><Radio name="r" label="앱" defaultChecked /><Radio name="r" label="메일" /><Radio name="r" label="끔" disabled /></fieldset>')])
add('RadioCard', '입력', [('Group', '<div role="radiogroup" aria-label="문제 종류" style={{ display: "grid", gap: 8, width: 320 }}><RadioCard name="k" title="온도" description="덥거나 추워요" defaultChecked /><RadioCard name="k" title="조명" /><RadioCard name="k" title="기타" disabled /></div>')])
add('Input', '입력', [('Default', '<div style={{ width: 240 }}><Input aria-label="제목" placeholder="입력해 주세요" /></div>'), ('Invalid', '<div style={{ width: 240 }}><Input aria-label="제목" invalid defaultValue="잘못된 값" /></div>'),
    ('WithIcons', '<div style={{ width: 240 }}><Input aria-label="날짜" placeholder="날짜 고르기" leadingIcon={<IconCalendar />} trailingIcon={<IconChevronDown />} /></div>')], "import { IconCalendar, IconChevronDown } from '../../icons';")
add('Textarea', '입력', [('Default', '<div style={{ width: 320 }}><Textarea aria-label="메모" placeholder="내용을 입력해 주세요" /></div>')])
add('Tabs', '입력', [('Underline', '<Controlled />'), ('Pill', '<Controlled variant="pill" />')],
    "import { useState } from 'react';\nimport { tabPanelProps } from './Tabs';\nconst items = [{ key: 'all', label: '전체', count: 12 }, { key: 'doing', label: '진행 중' }, { key: 'done', label: '완료' }];\nfunction Controlled({ variant }: { variant?: 'pill' }) { const [v, setV] = useState('all'); return <><Tabs idBase=\"ex\" aria-label=\"예시\" items={items} value={v} onChange={setV} variant={variant} />{items.map((t) => <div key={t.key} {...tabPanelProps('ex', t.key)} hidden={t.key !== v}>{t.label} 내용</div>)}</>; }")
add('SegmentedControl', '입력', [('Default', '<Controlled />')], "import { useState } from 'react';\nfunction Controlled() { const [v, setV] = useState('day'); return <SegmentedControl aria-label=\"보기\" options={[{ value: 'day', label: '일' }, { value: 'week', label: '주' }, { value: 'month', label: '월' }]} value={v} onChange={setV} />; }")
add('FilterChip', '입력', [('Default', '<div role="group" aria-label="상태" style={{ display: "flex", gap: 8 }}><FilterChip selected count={12}>전체</FilterChip><FilterChip count={3}>대기</FilterChip></div>')])
add('InputChip', '입력', [('Tones', '<div style={{ display: "flex", gap: 8 }}><InputChip onRemove={() => {}}>Isaac</InputChip><InputChip tone="neutral" onRemove={() => {}}>김민지</InputChip><InputChip tone="add">참석자 추가</InputChip></div>')])
add('DayToggle', '입력', [('Square', '<Controlled />'), ('Round', '<Controlled shape="round" />')], "import { useState } from 'react';\nfunction Controlled({ shape }: { shape?: 'round' }) { const [v, setV] = useState(['월', '수']); return <div style={{ width: 344 }}><DayToggle aria-label=\"출근 요일\" value={v} onChange={setV} shape={shape} /></div>; }")
add('InlineSelect', '입력', [('Default', '<Controlled />')], "import { useState } from 'react';\nfunction Controlled() { const [v, setV] = useState(''); return <div style={{ minHeight: 280 }}><InlineSelect aria-label=\"장소\" placeholder=\"장소 선택\" listWidth={384} groups={[[{ value: '316', label: '316호 사무실', meta: '예약 가능' }, { value: '108', label: '108호 회의실', meta: '예약 불가', disabled: true }], [{ value: 'out', label: '외부 장소', meta: '주소 입력', metaTone: 'neutral' }]]} value={v} onChange={setV} /></div>; }")
add('Select', '입력', [('Grouped', '<Controlled />')], "import { useState } from 'react';\nfunction Controlled() { const [v, setV] = useState<string | null>(null); return <div style={{ width: 364, minHeight: 360 }}><span id=\"sel-l\">공간</span><Select labelledBy=\"sel-l\" groups={[{ label: '3층', options: [{ value: '316', label: '316호 사무실' }, { value: '318', label: '318호 탕비실' }] }, { label: '1층', options: [{ value: '108', label: '108호 회의실' }] }]} value={v} onChange={setV} /></div>; }")
add('TitleInput', '입력', [('Default', '<div style={{ width: 504 }}><TitleInput aria-label="일정 제목" placeholder="일정 제목" /></div>')])
add('GhostInput', '입력', [('Default', '<div style={{ width: 320 }}><GhostInput aria-label="메모" placeholder="입력해 주세요" /></div>')])
add('ColorButton', '입력', [('Default', '<ColorButton color="#3f57e0" colorName="파랑" />')])
add('ColorSwatch', '입력', [('Group', '<Controlled />')], "import { useState } from 'react';\nimport { ColorSwatchGroup } from './ColorSwatch';\nfunction Controlled() { const [v, setV] = useState('blue'); return <ColorSwatchGroup aria-label=\"일정 색\" colors={[{ value: 'blue', color: '#3f57e0', name: '파랑' }, { value: 'green', color: '#12b886', name: '초록' }]} value={v} onChange={setV} />; }")
add('ListToggle', '입력', [('On', '<ListToggle on />'), ('Off', '<ListToggle on={false} />')])
add('DatePickerDay', '일정', [('States', '<div style={{ display: "flex", gap: 8 }}>{(["default", "outside", "holiday", "selected", "today"] as const).map((s) => <DatePickerDay key={s} day={1} state={s} label={`12월 1일 (${s})`} />)}</div>')])
add('CalendarDay', '일정', [('States', '<div role="grid" aria-label="달력"><div role="row" style={{ display: "flex", gap: 8 }}>{(["default", "outside", "selected", "today"] as const).map((s) => <div key={s} style={{ width: 120 }}><CalendarDay day={1} state={s} /></div>)}</div></div>')])
add('CalendarEvent', '일정', [('Default', '<div style={{ width: 240 }}><CalendarEvent title="일정 제목" /></div>'), ('Range', '<div style={{ width: 240 }}><CalendarEvent title="워크숍" range="11/26–12/3" /></div>')])
add('CalendarTodo', '일정', [('Default', '<div style={{ width: 160 }}><CalendarTodo title="4분기 보고서 제출" onToggle={() => {}} onOpen={() => {}} /></div>'), ('Done', '<div style={{ width: 160 }}><CalendarTodo title="4분기 보고서 제출" done onToggle={() => {}} onOpen={() => {}} /></div>')])
add('CalendarTimeBlock', '일정', [('Stack', '<div style={{ width: 160 }}><CalendarTimeBlock title="고객사 미팅" meta="10:00 · 108호 회의실" style={{ height: 80 }} /></div>'), ('Row', '<div style={{ width: 160 }}><CalendarTimeBlock title="주간 스탠드업" meta="09:00" layout="row" /></div>'), ('Private', '<div style={{ width: 160 }}><CalendarTimeBlock title="1:1 면담" meta="15:00 · 316호" isPrivate style={{ height: 80 }} /></div>')])
add('PanelTodo', '일정', [('Default', '<div style={{ width: 354 }}><PanelTodo title="4분기 보고서 제출" due="12월 31일 (목)까지" onToggle={() => {}} onOpen={() => {}} /></div>'), ('Done', '<div style={{ width: 354 }}><PanelTodo title="4분기 보고서 제출" due="12월 31일 (목)까지" done onToggle={() => {}} onOpen={() => {}} /></div>')])
add('Link', '동작', [('Neutral', '<Link iconStart={<IconChevronLeft />} onClick={() => {}}>12월 23일 목록</Link>'), ('Brand', '<Link tone="brand" iconEnd={<IconChevronRight />} href="#">전체 보기</Link>')], "import { IconChevronLeft, IconChevronRight } from '../../icons';")
add('ScheduleRow', '일정', [('Default', '<ul style={{ width: 737, padding: 0 }}><ScheduleRow time="오전 9:30–10:00" title="데일리 스크럼 · 이도윤" /></ul>')])
add('NavItem', '배치', [('Default', '<div style={{ width: 126 }}><NavItem label="홈" icon={<IconNavHome />} href="#" /></div>'), ('Selected', '<div style={{ width: 126 }}><NavItem label="홈" icon={<IconNavHome />} href="#" selected /></div>')], "import { IconNavHome } from '../../icons';")
add('Sidebar', '배치', [('Staff', '<div style={{ height: 720 }}><Sidebar items={[...sidebarMenus.staff]} current="home" profile={{ name: "Lindy님", role: "마이스맥스" }} /></div>')], "import { sidebarMenus } from './menus';")
add('PageHeader', '배치', [('Default', '<div style={{ width: 1040 }}><PageHeader title="공간" onSettings={() => {}} notifications={{ count: 2 }} /></div>')])
add('PanelHeader', '배치', [('Default', '<div style={{ width: 364 }}><PanelHeader title="문제 알리기" onClose={() => {}} /></div>')])
add('SidePanel', '배치', [('Default', '<SidePanel open title="문제 알리기" onClose={() => {}} footer={<Button size="xl">접수하기</Button>}><p>내용</p></SidePanel>')], "import { Button } from '../Button';")
add('SpaceListItem', '공간', [('Default', '<div style={{ width: 210 }}><SpaceListItem icon={<IconDesk />} name="316호 사무실" detail="3층" status="사람 있음" occupied /></div>')], "import { IconDesk } from '../../icons';")
add('SpaceHeader', '공간', [('Default', '<div style={{ width: 737 }}><SpaceHeader name="316호 사무실" /></div>')])
add('SensorReading', '공간', [('Default', '<SensorReading label="온도" value="24.1" unit="°C" />')])
add('FeedbackPrompt', '공간', [('Default', '<div style={{ width: 737 }}><FeedbackPrompt onSelect={() => {}} /></div>')])
add('DeviceCard', '공간', [('Toggle', '<div style={{ width: 239 }}><DeviceCard type="toggle" state="off" name="디스플레이" icon={<IconMonitor />} status="꺼짐" onPowerChange={() => {}} /></div>'), ('ReadOnly', '<div style={{ width: 239 }}><DeviceCard type="readonly" state="on" name="조명" icon={<IconLightbulb />} status="켜짐 · 자동" /></div>'), ('Error', '<div style={{ width: 239 }}><DeviceCard type="toggle" state="error" name="디스플레이" icon={<IconMonitor />} status="응답 없음" onPowerChange={() => {}} /></div>')], "import { IconMonitor, IconLightbulb } from '../../icons';")
add('StatusBanner', '공간', [('Empty', '<div style={{ width: 737 }}><StatusBanner state="empty" description="14:00까지 사용 가능" action={{ label: "회의 시작", onClick: () => {} }} /></div>')])
add('MyRequestRow', '공간', [('Default', '<div style={{ width: 737 }}><MyRequestRow badge={<Badge tone="warning">처리 중</Badge>} title="에어컨에서 소음이 나요" time="오늘 오전 9:40" /></div>')], "import { Badge } from '../Badge';")
add('RequestHistoryRow', '공간', [('Default', '<ol style={{ width: 364, padding: 0 }}><RequestHistoryRow event="의견 보냄" time="오늘 오전 10:42" last /></ol>')])
add('MenuOption', '공간', [('Default', '<div role="listbox" aria-label="참석자" style={{ width: 300 }}><MenuOption name="Isaac" detail="개발" avatar /></div>')])
add('InfoItem', '목록', [('Default', '<dl style={{ width: 600 }}><InfoItem label="주소" link={{ label: "지도 보기", href: "#" }}>서울특별시 관악구 관악로 1</InfoItem></dl>')])
add('ActivityLogRow', '목록', [('Default', '<ol style={{ width: 354, padding: 0 }}><ActivityLogRow event="접수 · Lindy" time="09:40" /></ol>')])
add('SpaceRequestRow', '목록', [('Default', '<div style={{ width: 998 }}><SpaceRequestRow status={{ label: "처리 중", tone: "warning" }} space="108호 회의실" category="청소" description="화이트보드가 지워지지 않았어요" requester="David" time="20시간 전" onClick={() => {}} /></div>'),
    ('AutoDetected', '<div style={{ width: 998 }}><SpaceRequestRow status={{ label: "처리 중", tone: "warning" }} space="317호 회의실" category="장비 고장" description="디스플레이가 켜지지 않아요" autoDetected time="3분 전" /></div>')])
add('SpaceFeedbackRow', '목록', [('Default', '<div style={{ width: 582 }}><SpaceFeedbackRow status={{ label: "확인 중", tone: "brand" }} space="316호 사무실" floor="3층" votes={[{ kind: "hot", label: "덥다", count: 6 }, { kind: "cold", label: "춥다", count: 1 }]} temperature="27.6°C" level={{ label: "높음", tone: "high" }} time="45분 전" /></div>')])
add('MemberRow', '목록', [('Wide', '<div style={{ width: 998 }}><MemberRow name="오피스 관리자" username="admin" memberRole="전체 관리자" workspace="316호 사무실" spaces="모든 공간" employment="정규직 · 월–금" onClick={() => {}} /></div>'), ('Compact', '<div style={{ width: 542 }}><MemberRow layout="compact" name="오피스 관리자" username="admin" memberRole="전체 관리자" workspace="316호 사무실" /></div>')])
add('ApiKeyRow', '목록', [('List', '<div style={{ width: 998 }}><ApiKeyList><ApiKeyRow name="회의실 준비 시나리오" keyTail="…8sRb" issued="2026-11-20" lastUsed="오늘 13:52" onRevoke={() => {}} /></ApiKeyList></div>')], "import { ApiKeyList } from './ApiKeyRow';")
add('SetupStep', '목록', [('Default', '<ol style={{ width: 952, paddingLeft: 21 }}><SetupStep number={1} title="Redirect URL" value="https://office.joi-platform.com/callback" /></ol>')])
add('LeaveRecordRow', '목록', [('Default', '<div style={{ width: 998 }}><LeaveRecordRow name="David" type="연차" period="2026-11-24" days="1일" /></div>')])
add('LeaveBalanceRow', '목록', [('Wide', '<div style={{ width: 998 }}><LeaveBalanceRow name="David" joined="입사 2025-11-17" granted={15} used={1} planned={0} remaining={14} nextGrant="2027-10-23" /></div>')])
add('LeaveApprovalRow', '목록', [('Wide', '<div style={{ width: 998 }}><LeaveApprovalRow status={{ label: "승인 대기", tone: "brand" }} name="David" type="연차" period="12월 10일 (목) · 1일" requested="어제 18:40" /></div>')])
add('TodayScheduleCard', '카드', [('Default', '<div style={{ width: 695 }}><TodayScheduleCard events={[{ id: "a", time: "10:00 – 10:30", title: "주간 스탠드업", place: "108호 회의실" }]} /></div>'), ('Empty', '<div style={{ width: 695 }}><TodayScheduleCard events={[]} /></div>')])
add('MyTasksCard', '카드', [('Default', '<div style={{ width: 497 }}><MyTasksCard tasks={[{ id: "1", title: "관리자 설정 화면 정리", due: "오늘" }]} /></div>')])
add('SettingsCard', '카드', [('Default', '<div style={{ width: 1040 }}><SettingsCard icon={<IconBuilding />} title="오피스 정보" actions={<Button variant="secondary">수정</Button>}><InfoList><InfoItem label="오피스 이름">마이스맥스 오피스</InfoItem></InfoList></SettingsCard></div>')],
    "import { IconBuilding } from '../../icons';\nimport { Button } from '../Button';\nimport { InfoItem, InfoList } from '../InfoItem';")
add('ResultNote', '카드', [('Default', '<div style={{ width: 350 }}><ResultNote>필터를 교체했어요.</ResultNote></div>')])

for name, (extra, group, stories) in S.items():
    d = f'src/components/{name}'
    assert os.path.isdir(d), name
    lines = ["/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */", "import preview from '../../../.storybook/preview';", f"import {{ {name} }} from './{name}';"]
    if extra: lines.append(extra)
    lines += ['', f"const meta = preview.meta({{ title: '{group}/{name}', component: {name} }});", '']
    for sn, jsx in stories:
        lines.append(f"export const {sn} = meta.story({{ render: () => {jsx} }});")
    open(f'{d}/{name}.stories.tsx', 'w').write('\n'.join(lines) + '\n')
print(len(S), 'components,', sum(len(v[2]) for v in S.values()), 'stories')
