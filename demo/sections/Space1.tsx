import { useState } from 'react';
import {
  SensorReading, FeedbackPrompt, DeviceCard, SpaceListItem, SpaceHeader, StatusBanner, ScheduleRow, MyRequestRow, Badge,
  IconLightbulb, IconMonitor, IconSnowflake, IconNavPeople,
} from '../../src';
import type { DeviceType, DeviceState } from '../../src';

const w = (px: number) => ({ width: px });
const steps = [
  { time: '14:00~16:00', title: '디자인 리뷰', host: '정하은', status: 'next' as const },
  { time: '16:00~17:00', title: '주간 회고', host: '이도윤' },
  { time: '17:00~18:00', title: '고객 미팅', host: '박서준' },
];
const devices: Array<[DeviceType, DeviceState, string]> = [
  ['readonly', 'on', '켜짐 · 자동'], ['readonly', 'off', '꺼짐'],
  ['brightness', 'on', '켜짐 · 60%'], ['brightness', 'off', '꺼짐'], ['brightness', 'changing', '켜는 중'],
  ['toggle', 'on', '켜짐'], ['toggle', 'off', '꺼짐'], ['toggle', 'changing', '켜는 중'],
  ['temperature', 'on', '켜짐 · 냉방'], ['temperature', 'off', '꺼짐'], ['temperature', 'changing', '켜는 중'],
];
const icon = (t: DeviceType) => (t === 'toggle' ? <IconMonitor /> : t === 'temperature' ? <IconSnowflake /> : <IconLightbulb />);
const name = (t: DeviceType) => (t === 'toggle' ? '디스플레이' : t === 'temperature' ? '공조' : '조명');

export function Space1() {
  const [temp, setTemp] = useState(24);
  return (
    <section style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 24 }}>
      <h2 style={{ font: 'var(--font-heading-section)' }}>공간 탭 ①</h2>
      <div style={w(238)}><SensorReading id="sensor" label="온도" value="24.1" unit="°C" status="높음" /></div>
      <div style={w(737)}><FeedbackPrompt id="feedback" /></div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 238px)', gap: 40, alignItems: 'start' }}>
        {devices.map(([t, s, st]) => (
          <DeviceCard key={t + s} id={`dev-${t}-${s}`} type={t} state={s} name={name(t)} icon={icon(t)} status={st}
            brightness={60} temperature={t === 'temperature' && s === 'on' ? temp : 24} onTemperatureChange={setTemp}
            style={t === 'readonly' ? undefined : { height: 124 }} />
        ))}
      </div>
      <div style={w(371)}><SpaceListItem id="space-item" icon={<IconNavPeople />} name="317호 회의실" detail="3층 · 회의 시간" status="비어 있음" /></div>
      <div style={w(371)}><SpaceListItem id="space-item-sel" icon={<IconNavPeople />} name="108호 회의실" detail="1층" status="사람 있음" occupied selected /></div>
      <div style={w(737)}><SpaceHeader id="space-header" floor="3층" name="316호 사무실" badge={<Badge tone="brand">사람 있음</Badge>} /></div>
      <div style={w(737)}><StatusBanner id="banner-empty" state="empty" description="14:00까지 사용 가능" action={{ label: '회의 시작' }} schedule={steps} onViewAll={() => {}} /></div>
      <div style={w(737)}><StatusBanner id="banner-meeting" state="inMeeting" description="12:00 종료 · 다음 회의 14:00" action={{ label: '회의 끝내기' }} schedule={[{ time: '10:00~12:00', title: '주간 기획 회의', host: '김민지', status: 'now' }, { time: '14:00~16:00', title: '디자인 리뷰', host: '정하은', status: 'next' }, { time: '16:00~17:00', title: '주간 회고', host: '이도윤' }]} onViewAll={() => {}} /></div>
      <ul style={{ ...w(737), padding: 0, margin: 0 }}><ScheduleRow id="sched" time="오전 9:30–10:00" title="데일리 스크럼 · 이도윤" badge={<Badge tone="neutral" dot={false}>정리 완료</Badge>} /></ul>
      <div style={w(737)}><MyRequestRow id="myreq" badge={<Badge tone="warning">처리 중</Badge>} title="에어컨에서 소음이 나요" time="오늘 오전 9:40" /></div>
    </section>
  );
}
