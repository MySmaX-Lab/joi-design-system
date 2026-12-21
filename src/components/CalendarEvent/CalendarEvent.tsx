import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './CalendarEvent.module.css';

/**
 * 일정 막대 — Figma `CalendarEvent`
 * 월간 달력 칸 위에 얹는 막대. 여러 날 일정은 너비를 늘리고 `range`로 기간을 보여 줘요.
 * 색은 일정 색(팔레트)에서 와요 → `color` ({ bg, bar, text }). 기본은 Figma 원본 청록.
 *
 * Figma 속성 → 코드 prop
 * - Title · Range · Show range → `title` · `range`
 * - Show logo → `logo` (예: Google Calendar 표시)
 */
export interface EventColor { bg: string; bar: string; text: string }
export interface CalendarEventProps extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'color'> {
  title: string;
  range?: string;
  logo?: ReactNode;
  color?: EventColor;
  onClick?: () => void;
}

export function CalendarEvent({ title, range, logo, color, onClick, className, style, ...rest }: CalendarEventProps) {
  const vars = color ? ({ '--event-bg': color.bg, '--event-bar': color.bar, '--event-text': color.text } as CSSProperties) : undefined;
  const body = (
    <>
      {logo && <span className={styles.logo} aria-hidden="true">{logo}</span>}
      <span className={styles.title}>{title}</span>
      {range && <span className={styles.range}>{range}</span>}
    </>
  );
  const props = { className: cx(styles.event, className), style: { ...vars, ...style }, ...rest };
  return onClick ? <button type="button" onClick={onClick} {...props}>{body}</button> : <div {...props}>{body}</div>;
}
