import type { ButtonHTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import styles from './DatePickerDay.module.css';

/**
 * 작은 달력 날짜 칸 — Figma `DatePickerDay`
 * State: Default · Outside(앞뒤 달) · Holiday(일요일·공휴일 빨강) · Selected · Today.
 * 고른 날은 `aria-pressed`, 오늘은 `aria-current="date"`. 낭독기용 전체 날짜는 `label`(예: '12월 1일 화요일')로 주세요 —
 * 보이는 숫자 뒤에 숨은 글자로 붙여서 보이는 글자가 이름에 그대로 들어가요(WCAG 2.5.3).
 */
export type DatePickerDayState = 'default' | 'outside' | 'holiday' | 'selected' | 'today';
export interface DatePickerDayProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  day: number;
  state?: DatePickerDayState;
  /** 낭독기용 전체 날짜 */
  label?: string;
}

export function DatePickerDay({ day, state = 'default', label, className, type = 'button', ...rest }: DatePickerDayProps) {
  return (
    <button type={type} aria-pressed={state === 'selected'} aria-current={state === 'today' ? 'date' : undefined}
      className={cx(styles.day, styles[state], className)} {...rest}>
      {label ? <><span aria-hidden="true">{day}</span><span className={styles.sr}>{label}</span></> : day}
    </button>
  );
}
