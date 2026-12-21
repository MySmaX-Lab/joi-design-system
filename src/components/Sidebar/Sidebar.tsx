import type { HTMLAttributes, ReactNode } from 'react';
import { NavItem } from '../NavItem';
import { Avatar } from '../Avatar';
import logo from '../../assets/joi-logo.png';
import { cx } from '../../utils/cx';
import styles from './Sidebar.module.css';

/**
 * 왼쪽 사이드바 — Figma `Sidebar`
 * 로고 · 메뉴 · 아래 프로필.
 *
 * Figma 속성 → 코드 prop
 * - Menu: Staff · Staff+Messenger · Admin → `items` (메뉴 배열을 직접 넘겨요. 아래 `sidebarMenus`에 세 가지가 준비돼 있어요)
 * - 고른 메뉴(Item의 Selected) → `current` (메뉴 key)
 * - Name · Role (글자) + Avatar → `profile` ({ name, role })
 */
export interface SidebarItem { key: string; label: string; icon: ReactNode; href?: string; badge?: number }
export interface SidebarProps extends HTMLAttributes<HTMLElement> {
  items: SidebarItem[];
  current?: string;
  profile: { name: string; role?: string };
  onNavigate?: (key: string) => void;
}

export function Sidebar({ items, current, profile, onNavigate, className, ...rest }: SidebarProps) {
  return (
    <nav className={cx(styles.sidebar, className)} aria-label="주 메뉴" {...rest}>
      <div className={styles.logo}><img src={logo} alt="JOI" width={72} height={34} /></div>
      <ul className={styles.menu}>
        {items.map((it) => (
          <li key={it.key}>
            <NavItem label={it.label} icon={it.icon} href={it.href ?? '#'} badge={it.badge} selected={it.key === current}
              onClick={onNavigate ? (e) => { e.preventDefault(); onNavigate(it.key); } : undefined} />
          </li>
        ))}
      </ul>
      <div className={styles.profile}>
        <Avatar name={profile.name} size="lg" decorative />
        <span className={styles.name}>{profile.name}</span>
        {profile.role && <span className={styles.role}>{profile.role}</span>}
      </div>
    </nav>
  );
}
