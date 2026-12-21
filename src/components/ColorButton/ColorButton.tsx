import { forwardRef } from 'react';
import type { ButtonHTMLAttributes } from 'react';
import { IconChevronDown } from '../../icons';
import { cx } from '../../utils/cx';
import styles from './ColorButton.module.css';

/**
 * 일정 색 버튼 — Figma `ColorButton` (● ⌄)
 * 누르면 ColorSwatch 고르기 창이 열려요. TitleInput 오른쪽 48 자리에 넣어요.
 * 이름은 '일정 색: 파랑'처럼 지금 색을 넣어 주세요(`colorName`).
 */
export interface ColorButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 점 색 (CSS 색) */
  color: string;
  /** 지금 색 이름. 예: '파랑' */
  colorName: string;
  expanded?: boolean;
}

export const ColorButton = forwardRef<HTMLButtonElement, ColorButtonProps>(function ColorButton({ color, colorName, expanded = false, className, type = 'button', ...rest }, ref) {
  return (
    <button ref={ref} type={type} aria-label={`일정 색: ${colorName}`} aria-haspopup="true" aria-expanded={expanded} className={cx(styles.button, className)} {...rest}>
      <span className={styles.dot} style={{ background: color }} />
      <IconChevronDown size={14} className={styles.chevron} />
    </button>
  );
});
