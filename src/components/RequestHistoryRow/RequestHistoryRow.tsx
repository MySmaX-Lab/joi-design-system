import type { HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import styles from './RequestHistoryRow.module.css';

/**
 * 요청 이력 한 줄 — Figma `Row/RequestHistory`
 * 왼쪽 점과 세로선으로 이어지는 시간 순 기록이에요.
 *
 * Figma 속성 → 코드 prop
 * - Event · Time (글자) → `event` · `time`
 * - (코드에만) 마지막 줄 세로선 숨김 → `last`
 */
export interface RequestHistoryRowProps extends HTMLAttributes<HTMLLIElement> {
  event: string;
  time: string;
  last?: boolean;
}

export function RequestHistoryRow({ event, time, last = false, className, ...rest }: RequestHistoryRowProps) {
  return (
    <li className={cx(styles.row, last && styles.last, className)} {...rest}>
      <span className={styles.rail} aria-hidden="true"><span className={styles.dot} /><span className={styles.line} /></span>
      <span className={styles.body}>
        <span className={styles.event}>{event}</span>
        <span className={styles.time}>{time}</span>
      </span>
    </li>
  );
}
