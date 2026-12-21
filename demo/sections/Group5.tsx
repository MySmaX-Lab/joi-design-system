import { useState } from 'react';
import {
  InfoItem, InfoList, ActivityLogRow, SpaceRequestRow, SpaceFeedbackRow, MemberRow, ApiKeyRow, ApiKeyList, SetupStep,
  LeaveRecordRow, LeaveBalanceRow, LeaveApprovalRow, CalendarDay, CalendarEvent, DatePickerDay, ColorButton, ColorSwatch, ListToggle,
  TodayScheduleCard, MyTasksCard, SettingsCard, ResultNote, Button, IconBuilding, IconDoor, IconCalendar, IconKey, LogoSlack,
} from '../../src';

const col = { display: 'flex', flexDirection: 'column', gap: 24, alignItems: 'flex-start' } as const;
const W = (w: number) => ({ width: w });

export function Group5() {
  const [tasks, setTasks] = useState([{ id: '1', title: '관리자 설정 화면 정리', due: '오늘' }, { id: '2', title: '방문 안내 문자 문구 검토', due: '12/17' }, { id: '3', title: '연차 정책 공유', due: '12/19' }].map((t) => ({ ...t, done: false })));
  const [list, setList] = useState(false);
  return (
    <section style={{ padding: 24, ...col }}>
      <h2 style={{ font: 'var(--font-heading-section)' }}>다른 탭 조각</h2>
      <dl style={{ ...W(998), margin: 0 }}><InfoItem id="g5-info" label="오피스 이름">마이스맥스 오피스</InfoItem></dl>
      <ol style={{ ...W(354), margin: 0, padding: 0 }}><ActivityLogRow id="g5-log" event="접수 · Lindy" time="09:40" /></ol>
      <div style={W(998)}><SpaceRequestRow id="g5-req" status={{ label: '처리 중', tone: 'warning' }} space="108호 회의실" category="청소" description="오전 회의 후 화이트보드가 지워지지 않은 채로 있어요." requester="David" time="20시간 전" /></div>
      <div style={W(998)}><SpaceRequestRow id="g5-req-auto" status={{ label: '처리 중', tone: 'warning' }} space="317호 회의실" category="장비 고장" description="디스플레이가 켜지지 않아요" autoDetected time="3분 전" /></div>
      <div style={W(582)}><SpaceFeedbackRow id="g5-fb" status={{ label: '확인 중', tone: 'brand' }} space="316호 사무실" floor="3층" votes={[{ kind: 'hot', label: '덥다', count: 6 }, { kind: 'cold', label: '춥다', count: 1 }]} temperature="27.6°C" level={{ label: '높음', tone: 'high' }} time="45분 전" /></div>
      <div style={W(542)}><MemberRow id="g5-member-c" layout="compact" name="오피스 관리자" username="admin" memberRole="전체 관리자" workspace="316호 사무실" onClick={() => {}} /></div>
      <div style={W(998)}><MemberRow id="g5-member" name="오피스 관리자" username="admin" memberRole="전체 관리자" workspace="316호 사무실" spaces="모든 공간" employment="정규직 · 월–금" onClick={() => {}} /></div>
      <div style={W(998)}><ApiKeyRow id="g5-key" name="회의실 준비 시나리오" keyTail="…8sRb" issued="2026-11-20 · 오피스 관리자" lastUsed="오늘 13:52" onRevoke={() => {}} /></div>
      <ol style={{ ...W(952), margin: 0, padding: 0 }}><SetupStep id="g5-step" number={2} title="OAuth & Permissions › Redirect URLs에 아래 주소를 넣어 주세요" value="https://office.joi-platform.com/office/api/slack/oauth/callback" /></ol>
      <div style={W(998)}><LeaveRecordRow id="g5-leave" name="David" type="연차" period="2026-11-24" days="1일" /></div>
      <div style={W(542)}><LeaveBalanceRow id="g5-bal-c" layout="compact" name="David" joined="입사 2025-11-17" granted={15} used={1} planned={0} remaining={14} /></div>
      <div style={W(998)}><LeaveBalanceRow id="g5-bal" name="David" joined="입사 2025-11-17" granted={15} used={1} planned={0} remaining={14} nextGrant="2027-10-23" /></div>
      <div style={W(582)}><LeaveApprovalRow id="g5-appr-c" layout="compact" status={{ label: '승인 대기', tone: 'brand' }} name="David" type="연차" period="12월 10일 (목) · 1일" /></div>
      <div style={W(998)}><LeaveApprovalRow id="g5-appr" status={{ label: '승인 대기', tone: 'brand' }} name="David" type="연차" period="12월 10일 (목) · 1일" requested="어제 18:40" /></div>
      <div role="grid" aria-label="달력 예시" style={{ display: 'flex', gap: 20 }}>
        <div role="row" style={{ display: 'flex', gap: 20 }}>
          {(['default', 'outside', 'selected', 'today'] as const).map((s) => <div key={s} style={W(120)}><CalendarDay id={`g5-cal-${s}`} day={1} state={s} /></div>)}
        </div>
      </div>
      <div style={W(240)}><CalendarEvent id="g5-event" title="일정 제목" /></div>
      <div style={{ display: 'flex', gap: 20 }}>
        {(['default', 'outside', 'holiday', 'selected', 'today'] as const).map((s) => <DatePickerDay key={s} id={`g5-dp-${s}`} day={1} state={s} label={`12월 1일 (${s})`} />)}
      </div>
      <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
        <ColorButton id="g5-colorbtn" color="var(--brand-background-primary)" colorName="파랑" />
        <div role="radiogroup" aria-label="일정 색" style={{ display: 'flex', gap: 20 }}>
          <ColorSwatch id="g5-sw-on" color="var(--button-primary-default)" colorName="파랑" selected />
          <ColorSwatch id="g5-sw-off" color="#12b886" colorName="초록" />
        </div>
        <ListToggle id="g5-lt-on" on onClick={() => setList(!list)} />
        <ListToggle id="g5-lt-off" on={false} />
      </div>
      <div style={W(695)}><TodayScheduleCard id="g5-today" events={[{ id: 'a', time: '10:00 – 10:30', title: '주간 스탠드업', place: '108호 회의실' }, { id: 'b', time: '14:00 – 15:00', title: '고객사 미팅', place: '108호 회의실 · 손님 2명' }, { id: 'c', time: '16:30 – 17:00', title: '디자인 리뷰', place: '316호 사무실' }]} /></div>
      <div style={W(497)}><MyTasksCard id="g5-tasks" tasks={tasks} onToggle={(id, done) => setTasks(tasks.map((t) => (t.id === id ? { ...t, done } : t)))} /></div>
      <div style={W(1040)}><SettingsCard id="g5-set-office" icon={<IconBuilding />} title="오피스 정보" actions={<Button variant="secondary">수정</Button>}>
        <InfoList><InfoItem label="오피스 이름">마이스맥스 오피스</InfoItem><InfoItem label="대표번호">02-123-4500</InfoItem></InfoList>
      </SettingsCard></div>
      <div style={W(1040)}><SettingsCard id="g5-set-door" icon={<IconDoor />} title="출입 장치" status={{ label: '연결됨', tone: 'success' }} note="변경은 JOI 문의">
        <InfoList><InfoItem label="종류">스마트 도어락 · 직방 SHP-DP6</InfoItem><InfoItem label="설치 위치">316호 출입문</InfoItem><InfoItem label="마지막 통신">오늘 15:50</InfoItem></InfoList>
      </SettingsCard></div>
      <div style={W(1040)}><SettingsCard id="g5-set-gcal" icon={<IconCalendar />} title="Google Calendar" footerAction={{ label: '직원별 보기', onClick: () => {} }}>
        <InfoList><InfoItem label="연결한 직원">8명 중 3명 · 연결 끊김 1명</InfoItem><InfoItem label="공개 범위">본인 일정 화면에만 표시 · 관리자도 내용은 볼 수 없어요</InfoItem></InfoList>
      </SettingsCard></div>
      <div style={W(1040)}><SettingsCard id="g5-set-slack" icon={<LogoSlack />} title="Slack" status={{ label: '설정 완료', tone: 'success' }} actions={<><Button variant="secondary">연결 테스트</Button><Button variant="secondary">설정 변경</Button></>} footerAction={{ label: '직원별 보기', onClick: () => {} }}>
        <InfoList><InfoItem label="Client ID">7361598161778.116471</InfoItem><InfoItem label="Client Secret">저장됨</InfoItem><InfoItem label="연결한 직원">8명 중 5명</InfoItem></InfoList>
      </SettingsCard></div>
      <div style={W(1040)}><SettingsCard id="g5-set-keys" icon={<IconKey />} title="시나리오 알림" status={{ label: '키 2/10', tone: 'success' }} actions={<Button variant="secondary">새 키 발급</Button>} footerAction={{ label: '시나리오 호출 예시', onClick: () => {} }}>
        <ApiKeyList>
          <ApiKeyRow name="회의실 준비 시나리오" keyTail="…8sRb" issued="2026-11-20 · 오피스 관리자" lastUsed="오늘 13:52" onRevoke={() => {}} />
          <ApiKeyRow name="퇴근 절전 시나리오" keyTail="…Lw3N" issued="2026-12-02 · 오피스 관리자" lastUsed="어제 19:05" onRevoke={() => {}} />
        </ApiKeyList>
      </SettingsCard></div>
      <div style={W(350)}><ResultNote id="g5-result">필터를 교체했어요.</ResultNote></div>
    </section>
  );
}
