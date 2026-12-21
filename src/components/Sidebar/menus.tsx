import { IconNavHome, IconNavCalendar, IconNavPeople, IconNavClock, IconNavMessage, IconNavGrid, IconNavRequest, IconNavSettings } from '../../icons';
import type { SidebarItem } from './Sidebar';

/** Figma Sidebar의 Menu 변형 세 가지 (Staff · Staff+Messenger · Admin) */
const home: SidebarItem = { key: 'home', label: '홈', icon: <IconNavHome /> };
const calendar: SidebarItem = { key: 'calendar', label: '일정', icon: <IconNavCalendar /> };
const attendance: SidebarItem = { key: 'attendance', label: '근태', icon: <IconNavPeople /> };
const tasks: SidebarItem = { key: 'tasks', label: '업무', icon: <IconNavClock /> };
const messenger: SidebarItem = { key: 'messenger', label: '메신저', icon: <IconNavMessage /> };
const spaces: SidebarItem = { key: 'spaces', label: '공간', icon: <IconNavGrid /> };
const requests: SidebarItem = { key: 'requests', label: '요청', icon: <IconNavRequest /> };
const admin: SidebarItem = { key: 'admin', label: '관리자', icon: <IconNavSettings /> };

export const sidebarMenus = {
  staff: [home, calendar, attendance, tasks, spaces, requests],
  staffMessenger: [home, calendar, attendance, tasks, messenger, spaces, requests],
  admin: [home, calendar, attendance, tasks, messenger, spaces, admin],
} as const;
