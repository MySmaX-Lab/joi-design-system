import {
  Avatar, RequestHistoryRow, PanelHeader, Snackbar, NavItem, Sidebar, sidebarMenus, PageHeader, FloatingButton, JoiMascot, MenuOption,
  IconNavHome,
} from '../../src';
import type { AvatarTone, AvatarSize } from '../../src';

const tones: AvatarTone[] = ['brand', 'neutral', 'warning'];
const sizes: AvatarSize[] = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'];

export function Space2() {
  return (
    <section style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 24 }}>
      <h2 style={{ font: 'var(--font-heading-section)' }}>공간 탭 ②</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, auto)', gap: 16, justifyContent: 'start', alignItems: 'center' }}>
        {tones.map((t) => sizes.map((z) => <Avatar key={t + z} id={`av-${t}-${z}`} name="Lindy" initial="L" tone={t} size={z} />))}
      </div>
      <ol style={{ width: 364, padding: 0, margin: 0 }}><RequestHistoryRow id="hist" event="의견 보냄" time="오늘 오전 10:42" /></ol>
      <div style={{ width: 350 }}><PanelHeader id="panel-header" title="패널 제목" onClose={() => {}} /></div>
      <div><Snackbar id="snackbar" floating={false}>의견을 보냈어요</Snackbar></div>
      <div style={{ display: 'flex', gap: 24 }}>
        <div style={{ width: 126 }}><NavItem id="nav-off" label="홈" icon={<IconNavHome />} href="#" /></div>
        <div style={{ width: 126 }}><NavItem id="nav-on" label="홈" icon={<IconNavHome />} href="#" selected /></div>
        <div style={{ width: 126 }}><NavItem id="nav-badge" label="관리자" icon={<IconNavHome />} href="#" badge={12} /></div>
      </div>
      <div style={{ display: 'flex', gap: 40 }}>
        <div style={{ height: 960 }}><Sidebar id="sb-staff" items={[...sidebarMenus.staff]} current="home" profile={{ name: 'Lindy님', role: '마이스맥스' }} /></div>
        <div style={{ height: 960 }}><Sidebar id="sb-admin" items={[...sidebarMenus.admin]} current="home" profile={{ name: 'Lindy님', role: '마이스맥스' }} /></div>
      </div>
      <div style={{ width: 1040 }}><PageHeader id="page-header" title="관리자" onSettings={() => {}} notifications={{ count: 5, onClick: () => {} }} /></div>
      <div style={{ width: 1040 }}><PageHeader id="page-header-full" title="홈" meta={['12월 16일 (수) 15:51', '316호 사무실', '5.8°C 맑음']} status="Google 동기화 · 2분 전" onSettings={() => {}} notifications={{ count: 5 }} action={{ label: '새 일정' }} /></div>
      <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start', paddingTop: 12 }}>
        <FloatingButton id="fab" />
        <JoiMascot id="mascot" />
      </div>
      <div role="listbox" aria-label="예시" style={{ width: 300 }}>
        <MenuOption id="menu-opt" name="Isaac" detail="개발" avatar />
        <MenuOption id="menu-opt-place" name="316호 사무실" meta="예약 가능" />
      </div>
    </section>
  );
}
