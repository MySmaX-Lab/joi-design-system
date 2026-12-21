import { forwardRef } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './TitleInput.module.css';

/**
 * 큰 제목 입력 칸 — Figma `TitleInput`
 * 창 맨 위의 제목 칸. 테두리 없이 밑줄만 있고, 입력 중이면 파란 밑줄(2), 오류면 빨간 밑줄.
 * 오른쪽 48은 색 고르기 버튼 자리라 `trailing`으로 넣어요.
 *
 * Figma 속성 → 코드 prop
 * - Text → `placeholder`, Value → 입력값에 따라 자동
 * - State: Focus → CSS, Error → `invalid`
 */
export interface TitleInputProps extends InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
  trailing?: ReactNode;
}

export const TitleInput = forwardRef<HTMLInputElement, TitleInputProps>(function TitleInput({ invalid = false, trailing, className, ...rest }, ref) {
  return (
    <span className={cx(styles.field, invalid && styles.invalid, className)}>
      <input ref={ref} className={styles.input} aria-invalid={invalid || undefined} {...rest} />
      <span className={styles.trailing}>{trailing}</span>
    </span>
  );
});
