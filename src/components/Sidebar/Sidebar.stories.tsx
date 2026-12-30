/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { Sidebar } from './Sidebar';
import { sidebarMenus } from './menus';

const meta = preview.meta({ title: '배치/Sidebar', component: Sidebar });

export const Staff = meta.story({ render: () => <div style={{ height: 720 }}><Sidebar items={[...sidebarMenus.staff]} current="home" profile={{ name: "Lindy님", role: "마이스맥스" }} /></div> });
export const Admin = meta.story({ render: () => <div style={{ height: 720 }}><Sidebar items={[...sidebarMenus.admin]} current="admin" profile={{ name: "오피스 관리자", role: "전체 관리자" }} /></div> });
