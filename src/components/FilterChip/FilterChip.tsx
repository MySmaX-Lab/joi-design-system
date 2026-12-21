import { forwardRef } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './FilterChip.module.css';

/**
 * 거르기 칩 — Figma `FilterChip`
 * 목록 위에서 전체·대기·승인처럼 보기를 거르는 칩. 눌렀다 떼는 버튼이라 `aria-pressed`로 고른 상태를 알려요.
 * 하나만 고르는 묶음이면 role="group"과 이름으로 감싸 주세요.
 *
 * Figma 속성 → 코드 prop
 * - Label · Show count + Count → `children` · `count`
 * - Selected → `selected`, State: Hover · Focus → CSS, Disabled → `disabled`
 */
export interface FilterChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  count?: number;
  children: ReactNode;
}

export const FilterChip = forwardRef<HTMLButtonElement, FilterChipProps>(function FilterChip({ selected = false, count, children, className, type = 'button', ...rest }, ref) {
  return (
    <button ref={ref} type={type} aria-pressed={selected} className={cx(styles.chip, selected && styles.selected, className)} {...rest}>
      <span className={styles.label}>{children}</span>
      {count !== undefined && <span className={styles.count}>{count}</span>}
    </button>
  );
});
