import { forwardRef } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { CountBadge } from '../CountBadge';
import styles from './IconButton.module.css';

/**
 * JOI Office 아이콘 버튼 — Figma `IconButton`
 *
 * Figma 속성 → 코드 prop
 * - Type → `variant`: 'ghost'(기본) · 'secondary'(테두리) · 'primary'(채움)
 * - Shape → `shape`: 'square'(기본) · 'round'(원형, 페이지 머리글)
 * - Size → `size`: 'sm' 32 · 'md' 36(기본) · 'lg' 40 · 'xl' 48 (아이콘 16 · 20 · 20 · 24)
 * - Icon → `icon` (src/icons의 아이콘을 넣어요)
 * - Show badge + Count → `badge` (숫자를 주면 오른쪽 위에 숫자 배지가 붙어요)
 * - 인스턴스 이름(예: IconButton - 닫기) → `label` (화면 낭독기가 읽는 이름, 꼭 넣어요)
 */
export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon: ReactNode;
  label: string;
  variant?: 'ghost' | 'secondary' | 'primary';
  shape?: 'square' | 'round';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  badge?: number;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { icon, label, variant = 'ghost', shape = 'square', size = 'md', badge, type = 'button', className, ...rest },
  ref,
) {
  const cls = [styles.iconButton, styles[variant], styles[shape], styles[size], className].filter(Boolean).join(' ');
  const hasBadge = badge !== undefined && badge > 0;
  return (
    <button ref={ref} type={type} className={cls} aria-label={hasBadge ? `${label} ${badge > 99 ? '99+' : badge}` : label} {...rest}>
      <span className={styles.icon} aria-hidden="true">{icon}</span>
      {hasBadge && <CountBadge className={styles.badge} count={badge} size="sm" aria-hidden="true" />}
    </button>
  );
});
