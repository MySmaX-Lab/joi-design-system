import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './Snackbar.module.css';

/**
 * 스낵바 — Figma `Snackbar`
 * 잠깐 떠서 결과를 알려 주는 어두운 알림이에요. 화면 아래 가운데에 두고 몇 초 뒤 없애요.
 *
 * Figma 속성 → 코드 prop
 * - Message (글자) → `children`
 * - (코드에만) 화면 아래 가운데 고정 → `floating` (기본 true)
 */
export interface SnackbarProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  floating?: boolean;
}

export function Snackbar({ children, floating = true, className, ...rest }: SnackbarProps) {
  return (
    <div role="status" aria-live="polite" className={cx(styles.snackbar, floating && styles.floating, className)} {...rest}>
      {children}
    </div>
  );
}
