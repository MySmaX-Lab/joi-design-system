import { useId } from 'react';
import type { HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import styles from './SegmentedControl.module.css';

/**
 * 구간 선택 — Figma `SegmentedControl` + `Segment`
 * 일·주·월처럼 보기 방식을 하나 고르는 칸. 안쪽은 같은 이름의 라디오라서 ←→로 옮기면 바로 바뀌어요(브라우저 기본).
 *
 * Figma 속성 → 코드 prop
 * - Size: md(40) · lg(48) → `size`
 * - Width: Hug · Fill → `fill`
 * - Segment Label · Selected · Disabled → `options[].label` · `value` · `options[].disabled`
 */
export interface SegmentOption { value: string; label: string; disabled?: boolean }
export interface SegmentedControlProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  options: SegmentOption[];
  value: string;
  onChange: (value: string) => void;
  size?: 'md' | 'lg';
  fill?: boolean;
  name?: string;
  disabled?: boolean;
  /** 묶음 이름 (낭독기) */
  'aria-label'?: string;
}

export function SegmentedControl({ options, value, onChange, size = 'md', fill = false, name, disabled = false, className, ...rest }: SegmentedControlProps) {
  const auto = useId();
  const group = name ?? auto;
  return (
    <div role="radiogroup" className={cx(styles.control, styles[size], fill && styles.fill, className)} {...rest}>
      {options.map((o) => {
        const off = disabled || o.disabled;
        return (
          <label key={o.value} className={cx(styles.segment, off && styles.disabled)}>
            <input type="radio" className={styles.input} name={group} value={o.value} checked={o.value === value}
              disabled={off} onChange={() => onChange(o.value)} />
            <span className={styles.label}>{o.label}</span>
          </label>
        );
      })}
    </div>
  );
}
