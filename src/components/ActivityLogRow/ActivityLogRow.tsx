import type { LiHTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import styles from './ActivityLogRow.module.css';

/**
 * 처리 이력 한 줄 — Figma `Row/ActivityLog`
 * 점 · 내용 · 시간. 시간은 오른쪽 끝. `<ol>` 안에 시간 순서대로 넣어요.
 */
export interface ActivityLogRowProps extends LiHTMLAttributes<HTMLLIElement> {
  event: string;
  time: string;
}

export function ActivityLogRow({ event, time, className, ...rest }: ActivityLogRowProps) {
  return (
    <li className={cx(styles.row, className)} {...rest}>
      <span className={styles.dot} aria-hidden="true" />
      <span className={styles.event}>{event}</span>
      <span className={styles.time}>{time}</span>
    </li>
  );
}
