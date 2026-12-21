import { forwardRef } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './Radio.module.css';

/**
 * 라디오 — Figma `Radio`
 * 여러 선택지 중 하나만 고르는 동그라미. 같은 `name`끼리 묶이고 ←→↑↓로 옮겨 다녀요(브라우저 기본).
 * 묶음 전체는 `<fieldset><legend>` 또는 `role="radiogroup"` + 이름으로 감싸요. 상자형은 RadioCard.
 *
 * Figma 속성 → 코드 prop
 * - Label · Show label → `label`
 * - Checked → `checked`/`defaultChecked`
 * - State: Hover · Focus → CSS, Disabled → `disabled`
 */
export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: ReactNode;
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio({ label, className, disabled, ...rest }, ref) {
  return (
    <label className={cx(styles.wrap, disabled && styles.disabled, className)}>
      <input ref={ref} type="radio" className={styles.input} disabled={disabled} {...rest} />
      {label && <span className={styles.label}>{label}</span>}
    </label>
  );
});
