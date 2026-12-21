import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import { IconCheck, IconMinus } from '../../icons';
import { cx } from '../../utils/cx';
import styles from './Checkbox.module.css';

/**
 * 체크박스 — Figma `Checkbox`
 * 저장을 눌러야 반영되는 선택, 여러 개를 고르는 목록에 써요. 바로 적용되는 켜기·끄기는 Switch.
 *
 * Figma 속성 → 코드 prop
 * - Label · Show label → `label` (없으면 `aria-label`을 꼭 주세요)
 * - Checked: false · true · indeterminate → `checked`/`defaultChecked` + `indeterminate`
 * - State: Hover · Focus → CSS, Disabled → `disabled`
 */
export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: ReactNode;
  indeterminate?: boolean;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, indeterminate = false, className, disabled, ...rest }, ref,
) {
  const inner = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inner.current as HTMLInputElement);
  useEffect(() => { if (inner.current) inner.current.indeterminate = indeterminate; }, [indeterminate]);
  return (
    <label className={cx(styles.wrap, disabled && styles.disabled, className)}>
      <span className={styles.box}>
        <input ref={inner} type="checkbox" className={cx(styles.input, indeterminate && styles.mixed)} disabled={disabled} {...rest} />
        <span className={styles.mark} aria-hidden="true">{indeterminate ? <IconMinus size={14} /> : <IconCheck size={14} />}</span>
      </span>
      {label && <span className={styles.label}>{label}</span>}
    </label>
  );
});
