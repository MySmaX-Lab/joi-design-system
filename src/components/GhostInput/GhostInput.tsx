import { forwardRef } from 'react';
import type { InputHTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import styles from './GhostInput.module.css';

/**
 * 테두리 없는 입력 칸 — Figma `GhostInput`
 * 메모 줄, JOI에게 일정 말하기 줄처럼 이미 줄·카드가 칸 역할을 할 때. 입력 중이면 파란 커서.
 * 보이는 테두리가 없으니 이름(`aria-label` 또는 `<label>`)을 꼭 주세요.
 *
 * Figma 속성 → 코드 prop
 * - Text → `placeholder`, Value → 입력값에 따라 자동
 * - State: Focus → CSS(파란 커서), Disabled → `disabled`
 */
export type GhostInputProps = InputHTMLAttributes<HTMLInputElement>;

export const GhostInput = forwardRef<HTMLInputElement, GhostInputProps>(function GhostInput({ className, ...rest }, ref) {
  return <input ref={ref} className={cx(styles.input, className)} {...rest} />;
});
