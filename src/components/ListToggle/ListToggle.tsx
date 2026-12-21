import type { ButtonHTMLAttributes } from 'react';
import { IconSidebar } from '../../icons';
import { cx } from '../../utils/cx';
import styles from './ListToggle.module.css';

/**
 * 일정 목록 열기·닫기 — Figma `ListToggle` (38)
 * State: On(목록 열림, 옅은 파랑) · Off. 눌렀다 떼는 버튼이라 `aria-pressed`로 알려요.
 */
export interface ListToggleProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  on: boolean;
  /** 버튼 이름. 기본 '일정 목록' */
  label?: string;
}

export function ListToggle({ on, label = '일정 목록', className, type = 'button', ...rest }: ListToggleProps) {
  return (
    <button type={type} aria-pressed={on} aria-label={label} className={cx(styles.toggle, on && styles.on, className)} {...rest}>
      <IconSidebar />
    </button>
  );
}
