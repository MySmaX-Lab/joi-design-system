import { IconNavHome, IconNavCalendar, IconNavGrid, IconNavAutomation, IconNavSettings } from '../../icons';
import type { SidebarItem } from './Sidebar';

/** Figma Sidebar의 Menu 변형 두 가지 (Staff · Admin) */
const home: SidebarItem = { key: 'home', label: '홈', icon: <IconNavHome /> };
const calendar: SidebarItem = { key: 'calendar', label: '일정', icon: <IconNavCalendar /> };
const spaces: SidebarItem = { key: 'spaces', label: '공간', icon: <IconNavGrid /> };
const automation: SidebarItem = { key: 'automation', label: '자동화', icon: <IconNavAutomation /> };
const admin: SidebarItem = { key: 'admin', label: '관리자', icon: <IconNavSettings /> };

export const sidebarMenus = {
  /** 직원: 홈 · 일정 · 공간 */
  staff: [home, calendar, spaces],
  /** 관리자: 홈 · 일정 · 공간 · 자동화 · 관리자 */
  admin: [home, calendar, spaces, automation, admin],
} as const;
