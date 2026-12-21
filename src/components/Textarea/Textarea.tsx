import { forwardRef } from 'react';
import type { TextareaHTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import styles from './Textarea.module.css';

/**
 * 여러 줄 입력 칸 — Figma `Textarea`
 * 메모·사유·결과처럼 긴 글. 기본 높이 88, 놓는 자리에 맞춰 늘려요.
 *
 * Figma 속성 → 코드 prop
 * - Text → `placeholder`, Value → 입력값에 따라 자동
 * - State: Hover · Focus → CSS, Error → `invalid`, Disabled → `disabled`
 */
export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea({ invalid = false, className, ...rest }, ref) {
  return <textarea ref={ref} className={cx(styles.textarea, invalid && styles.invalid, className)} aria-invalid={invalid || undefined} {...rest} />;
});
