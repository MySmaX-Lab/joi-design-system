import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import {
  Sidebar, sidebarMenus, PageHeader, SpaceListItem, SpaceHeader, Badge, StatusBanner, DeviceCard, SensorReading,
  FeedbackPrompt, MyRequestRow, Snackbar, JoiMascot,
  IconDesk, IconNavPeople, IconCoffee, IconArmchair, IconLightbulb, IconMonitor, IconSnowflake, IconMessage, IconChevronDown, IconLock,
} from '../../src';
import type { DeviceState, BadgeTone } from '../../src';
import s from './SpaceScreen.module.css';
import { ReportPanel } from './ReportPanel';
import type { ReportInput } from './ReportPanel';

/** 공간 탭 화면 (Figma '공간 탭 · 사용자 화면' 1-1 · 2-1~2-4 · 3-1~3-2 · 4-1/4-3 · 5-1~5-5를 컴포넌트로 조립) */
type Kind = 'work' | 'meeting' | 'shared';
interface Space { id: string; name: string; detail: string; kind: Kind; occupied: boolean; icon: ReactNode }
const groups: Array<[string, Space[]]> = [
  ['내 업무 공간', [{ id: '316', name: '316호 사무실', detail: '3층', kind: 'work', occupied: true, icon: <IconDesk /> }]],
  ['회의 공간', [
    { id: '108', name: '108호 회의실', detail: '1층', kind: 'meeting', occupied: false, icon: <IconNavPeople /> },
    { id: '109', name: '109호 회의실', detail: '1층 · 회의 중', kind: 'meeting', occupied: true, icon: <IconNavPeople /> },
    { id: '110', name: '110호 컨퍼런스룸', detail: '1층', kind: 'meeting', occupied: false, icon: <IconNavPeople /> },
    { id: '210', name: '210호 대회의실', detail: '2층 · 회의 중', kind: 'meeting', occupied: true, icon: <IconNavPeople /> },
  ]],
  ['공용 공간', [
    { id: '318', name: '318호 탕비실', detail: '3층', kind: 'shared', occupied: true, icon: <IconCoffee /> },
    { id: '109r', name: '109호 휴게실', detail: '1층', kind: 'shared', occupied: false, icon: <IconArmchair /> },
  ]],
];
const steps = [
  { time: '14:00~16:00', title: '디자인 리뷰', host: '정하은', status: 'next' as const },
  { time: '16:00~17:00', title: '주간 회고', host: '이도윤' },
  { time: '17:00~18:00', title: '고객 미팅', host: '박서준' },
];
/** 회의 중일 때 일정: 지금 회의 + 다음 회의(강조는 '지금' 하나만 — StatusBanner가 정해요) */
const stepsInMeeting = [
  { time: '10:00~12:00', title: '주간 기획 회의', host: '김민지', status: 'now' as const },
  { time: '14:00~16:00', title: '디자인 리뷰', host: '정하은', status: 'next' as const },
  { time: '16:00~17:00', title: '주간 회고', host: '이도윤' },
];
type Meeting = 'empty' | 'starting' | 'inMeeting' | 'ending';

function Group({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <div className={s.group}>
      {/* contract-ok: 묶음 접기·펴기(disclosure)는 아직 라이브러리 컴포넌트가 없어요 */}
      <button type="button" className={s.groupHead} aria-expanded={open} onClick={() => setOpen(!open)}>
        {title}<IconChevronDown className={s.chev} aria-hidden="true" />
      </button>
      {open && <div className={s.groupBody}>{children}</div>}
    </div>
  );
}

export function SpaceScreen({ initial = '108' }: { initial?: string }) {
  const [current, setCurrent] = useState(initial);
  const [meeting, setMeeting] = useState<Meeting>('empty');
  const [display, setDisplay] = useState(false);
  const [temp, setTemp] = useState(24);
  const [snack, setSnack] = useState<string | null>(null);
  const [reqOpen, setReqOpen] = useState(true);
  const [reportOpen, setReportOpen] = useState(false);
  const [requests, setRequests] = useState<Array<{ id: string; tone: BadgeTone; status: string; title: string; time: string }>>([{ id: 'r1', tone: 'warning', status: '처리 중', title: '에어컨에서 소음이 나요', time: '오늘 오전 9:40' }]);
  const floorGroups = ['3층', '2층', '1층'].map((f) => ({ label: f, options: groups.flatMap(([, l]) => l).filter((x) => x.detail.startsWith(f)).map((x) => ({ value: x.id, label: x.name })) }));
  const submitReport = (r: ReportInput) => {
    setRequests((prev) => [{ id: `r${Date.now()}`, tone: 'brand' as const, status: '접수됨', title: r.text ? `${r.type} · ${r.text}` : `${r.type} · ${r.spaceName}`, time: '방금' }, ...prev]);
    setReportOpen(false); setReqOpen(true); toast('요청을 접수했어요');
  };
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const space = groups.flatMap(([, l]) => l).find((x) => x.id === current)!;

  const go = (next: Meeting, after: Meeting) => { setMeeting(next); timer.current = window.setTimeout(() => setMeeting(after), 1600); };
  const devState = (onWhenMeeting: boolean): DeviceState =>
    meeting === 'starting' || meeting === 'ending' ? 'changing' : (meeting === 'inMeeting') === onWhenMeeting ? 'on' : 'off';
  const toast = (m: string) => { setSnack(m); window.setTimeout(() => setSnack(null), 4000); };

  const light = devState(true), ac = devState(true);
  const statusOf = (st: DeviceState, onText: string) => (st === 'changing' ? (meeting === 'ending' ? '끄는 중' : '켜는 중') : st === 'on' ? onText : '꺼짐');

  return (
    <div className={s.screen}>
      <Sidebar className={s.sidebar} items={[...sidebarMenus.staff]} current="spaces" profile={{ name: 'Lindy님', role: '마이스맥스' }} onNavigate={() => {}} />
      <div className={s.main}>
        <PageHeader className={s.header} title="공간" onSettings={() => {}} notifications={{ count: 2, onClick: () => {} }}
          action={{ label: '문제 알리기', icon: <IconMessage />, variant: 'secondary', onClick: () => setReportOpen(true) }} />
        <div className={s.content}>
          <nav className={s.card + ' ' + s.list} aria-label="공간 목록">
            {groups.map(([title, list]) => (
              <Group key={title} title={title}>
                {list.map((sp) => (
                  <SpaceListItem key={sp.id} icon={sp.icon} name={sp.name} detail={sp.detail} status={sp.occupied ? '사람 있음' : '비어 있음'}
                    occupied={sp.occupied} selected={sp.id === current} onClick={() => { setCurrent(sp.id); setMeeting('empty'); }} />
                ))}
              </Group>
            ))}
          </nav>
          <div className={s.right}>
            <section className={s.card + ' ' + s.detail + ' ' + (space.kind === 'work' ? s.detailWork : '')} aria-label={space.name}>
              <SpaceHeader name={space.name} badge={space.occupied || meeting === 'inMeeting' ? <Badge tone="brand">사람 있음</Badge> : <Badge tone="neutral">비어 있음</Badge>} />
              {space.kind === 'work' ? (
                <>
                  <div className={s.env}>
                    <div className={s.sensors}>
                      <SensorReading label="온도" value="24.1" unit="°C" />
                      <SensorReading label="습도" value="45" unit="%" />
                      <SensorReading label="CO₂" value="486" unit="ppm" />
                    </div>
                    <FeedbackPrompt onSelect={() => toast('의견을 보냈어요')} />
                  </div>
                  <div className={s.devices}>
                    <div className={s.devHead}><h3 className={s.h3}>기기</h3><span className={s.managed}><IconLock aria-hidden="true" />관리자 제어</span></div>
                    <div className={s.devGrid}>
                      <DeviceCard type="readonly" state="on" name="조명" icon={<IconLightbulb />} status="켜짐 · 자동" />
                      <DeviceCard type="readonly" state="on" name="공조" icon={<IconSnowflake />} status="켜짐 · 24°C" />
                    </div>
                  </div>
                </>
              ) : space.kind === 'shared' ? (
                <div className={s.devices}>
                  <div className={s.devHead}><h3 className={s.h3}>기기</h3><span className={s.managed}><IconLock aria-hidden="true" />관리자 제어</span></div>
                  <div className={s.devGrid}>
                    <DeviceCard type="readonly" state="on" name="조명" icon={<IconLightbulb />} status="켜짐 · 자동" />
                    <DeviceCard type="readonly" state="on" name="공조" icon={<IconSnowflake />} status="켜짐 · 24°C" />
                  </div>
                </div>
              ) : (
                <>
                  {space.kind === 'meeting' && (
                    <StatusBanner
                      state={meeting === 'inMeeting' || meeting === 'ending' ? 'inMeeting' : 'empty'}
                      description={meeting === 'inMeeting' || meeting === 'ending' ? '14:00 종료 · 다음 회의 16:00' : '14:00까지 사용 가능'}
                      action={meeting === 'inMeeting' || meeting === 'ending'
                        ? { label: meeting === 'ending' ? '정리하는 중' : '회의 끝내기', loading: meeting === 'ending', onClick: () => go('ending', 'empty') }
                        : { label: meeting === 'starting' ? '켜는 중' : '회의 시작', loading: meeting === 'starting', onClick: () => go('starting', 'inMeeting') }}
                      schedule={meeting === 'inMeeting' || meeting === 'ending' ? stepsInMeeting : steps} onViewAll={() => {}} />
                  )}
                  <div className={s.devices}>
                    <div className={s.devHead}><h3 className={s.h3}>기기</h3></div>
                    <div className={s.devGrid + ' ' + s.devGridFill}>
                      <DeviceCard type="brightness" state={light} name="조명" icon={<IconLightbulb />} status={statusOf(light, '켜짐 · 60%')} brightness={60} />
                      <DeviceCard type="toggle" state={meeting === 'empty' ? (display ? 'on' : 'off') : devState(true)} name="디스플레이" icon={<IconMonitor />}
                        status={statusOf(meeting === 'empty' ? (display ? 'on' : 'off') : devState(true), '켜짐')} onPowerChange={setDisplay} />
                      <DeviceCard type="temperature" state={ac} name="공조" icon={<IconSnowflake />} status={statusOf(ac, '켜짐 · 냉방')} temperature={temp} onTemperatureChange={setTemp} />
                    </div>
                  </div>
                </>
              )}
            </section>
            <section className={s.card + ' ' + s.requests} aria-labelledby="my-req">
              {/* contract-ok: 내 요청 접기·펴기(disclosure) */}
              <button type="button" className={s.reqHead} aria-expanded={reqOpen} onClick={() => setReqOpen(!reqOpen)}>
                <span id="my-req" className={s.reqTitle}>내 요청 <span className={s.reqCount}>{requests.length}</span></span>
                <IconChevronDown className={s.chev + ' ' + (reqOpen ? s.up : '')} aria-hidden="true" />
              </button>
              {reqOpen && requests.map((r) => <MyRequestRow key={r.id} className={s.reqRow} badge={<Badge tone={r.tone}>{r.status}</Badge>} title={r.title} time={r.time} />)}
            </section>
          </div>
        </div>
      </div>
      <JoiMascot className={s.mascot} />
      {snack && <Snackbar>{snack}</Snackbar>}
      {reportOpen && <ReportPanel open onClose={() => setReportOpen(false)} onSubmit={submitReport} spaces={floorGroups} initialSpace={current} />}
    </div>
  );
}
