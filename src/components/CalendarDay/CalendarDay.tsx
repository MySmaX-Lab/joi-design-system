import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './CalendarDay.module.css';

/**
 * 월간 달력 날짜 칸 — Figma `CalendarDay`
 * State: Default(이번 달) · Outside(앞뒤 달) · Selected(고른 날) · Today(오늘, 파란 동그라미 숫자).
 * 칸 안 일정 막대(CalendarEvent)는 `children`으로 넣어요. 달력 표(grid)는 쓰는 화면이 만들어요.
 */
export type CalendarDayState = 'default' | 'outside' | 'selected' | 'today';
export interface CalendarDayProps extends HTMLAttributes<HTMLDivElement> {
  day: number;
  state?: CalendarDayState;
  /** 낭독기용 전체 날짜. 예: '12월 18일 금요일' */
  label?: string;
  children?: ReactNode;
}

export function CalendarDay({ day, state = 'default', label, children, className, ...rest }: CalendarDayProps) {
  return (
    <div role="gridcell" aria-selected={state === 'selected' || undefined} aria-current={state === 'today' ? 'date' : undefined}
      className={cx(styles.day, styles[state], className)} {...rest}>
      <span className={styles.num} aria-label={label}>{day}</span>
      {children}
    </div>
  );
}
