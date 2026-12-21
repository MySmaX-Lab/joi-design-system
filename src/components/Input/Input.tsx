import { forwardRef } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './Input.module.css';

/**
 * 한 줄 입력 칸 — Figma `Input`
 * 글자 입력·검색·날짜/시간 칸에 써요. 드롭다운처럼 누르는 칸은 `as="button"` 대신 InlineSelect나 별도 선택 칸을 써요.
 *
 * Figma 속성 → 코드 prop
 * - Text (안내 문구) → `placeholder`, Value: Empty/Filled → 입력값에 따라 자동
 * - Size: sm 32 · md 36 · lg 40 · xl 48 → `size` (HTML size 속성 대신 이 이름을 써요)
 * - Leading icon · Trailing icon (+ swap) → `leadingIcon` · `trailingIcon`
 * - State: Hover · Focus → CSS, Error → `invalid`, Disabled → `disabled`
 */
export type InputSize = 'sm' | 'md' | 'lg' | 'xl';
export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  size?: InputSize;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  invalid?: boolean;
  /** 바깥 칸(테두리)에 붙일 클래스 */
  fieldClassName?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { size = 'lg', leadingIcon, trailingIcon, invalid = false, disabled, className, fieldClassName, ...rest }, ref,
) {
  return (
    <span className={cx(styles.field, styles[size], invalid && styles.invalid, disabled && styles.disabled, fieldClassName)}>
      {leadingIcon && <span className={styles.icon} aria-hidden="true">{leadingIcon}</span>}
      <input ref={ref} className={cx(styles.input, className)} disabled={disabled} aria-invalid={invalid || undefined} {...rest} />
      {trailingIcon && <span className={styles.icon} aria-hidden="true">{trailingIcon}</span>}
    </span>
  );
});
