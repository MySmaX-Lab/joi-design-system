import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { CountBadge } from '../CountBadge';
import { cx } from '../../utils/cx';
import styles from './NavItem.module.css';

/**
 * 사이드바 메뉴 한 줄 — Figma `NavItem`
 * 고른 메뉴는 연한 파란 바탕 · 파란 굵은 글자 · 파란 아이콘이에요.
 *
 * Figma 속성 → 코드 prop
 * - Label (글자) · Icon (instance swap) → `label` · `icon`
 * - Selected → `selected` (`aria-current="page"`)
 * - Show badge + 안쪽 CountBadge → `badge` (숫자를 주면 메뉴 이름 바로 옆에 보여요)
 * - State: Hover · Focus → CSS가 처리
 * - (코드에만) 이동할 주소 → `href`
 */
export interface NavItemProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  label: string;
  icon: ReactNode;
  selected?: boolean;
  badge?: number;
}

export function NavItem({ label, icon, selected = false, badge, className, ...rest }: NavItemProps) {
  return (
    <a className={cx(styles.item, selected && styles.selected, className)} aria-current={selected ? 'page' : undefined} {...rest}>
      <span className={styles.icon} aria-hidden="true">{icon}</span>
      <span className={styles.labelGroup}>
        <span className={styles.label}>{label}</span>
        {badge !== undefined && badge > 0 && <CountBadge count={badge} tone="danger" size="sm" aria-label={`새 항목 ${badge}개`} />}
      </span>
    </a>
  );
}
