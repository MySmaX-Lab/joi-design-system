import type { HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import styles from './DayToggle.module.css';

/**
 * 요일 고르기 — Figma `DayToggle`
 * 요일을 여러 개 고르는 칸 묶음. 칸마다 눌렀다 떼는 버튼(`aria-pressed`)이고 묶음은 role="group"이에요.
 * Square(40)는 폼 폭을 7칸으로 나눌 때(늘어나요), Round(34)는 반복 요일처럼 작게 넣을 때.
 *
 * Figma 속성 → 코드 prop
 * - Label → `days`(기본 월~일), Selected → `value`(고른 요일 배열)
 * - Shape: Square · Round → `shape`
 * - State: Hover · Focus → CSS, Disabled → `disabled`
 */
export interface DayToggleProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  value: string[];
  onChange: (value: string[]) => void;
  days?: string[];
  shape?: 'square' | 'round';
  disabled?: boolean;
  /** 묶음 이름 (낭독기). 예: '출근 요일' */
  'aria-label'?: string;
}

const WEEK = ['월', '화', '수', '목', '금', '토', '일'];

export function DayToggle({ value, onChange, days = WEEK, shape = 'square', disabled = false, className, ...rest }: DayToggleProps) {
  const toggle = (d: string) => onChange(value.includes(d) ? value.filter((v) => v !== d) : days.filter((x) => x === d || value.includes(x)));
  return (
    <div role="group" className={cx(styles.group, styles[shape], className)} {...rest}>
      {days.map((d) => {
        const on = value.includes(d);
        return (
          <button key={d} type="button" aria-pressed={on} disabled={disabled} className={cx(styles.day, on && styles.selected)} onClick={() => toggle(d)}>
            {d}
          </button>
        );
      })}
    </div>
  );
}
