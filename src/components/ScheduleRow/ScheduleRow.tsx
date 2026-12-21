import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './ScheduleRow.module.css';

/**
 * 공간 일정 한 줄 — Figma `Row/SpaceSchedule`
 * 시간 · 제목(회의 이름 · 예약한 사람) · 오른쪽 배지.
 *
 * Figma 속성 → 코드 prop
 * - Time · Title (글자) → `time` · `title`
 * - Status badge (안쪽 인스턴스) → `badge`
 *
 * 지난 일정도 흐리게 하지 않아요 — 모든 표·목록 줄은 같은 글자색 규칙을 따라요(docs/README.md '표 글자색 규칙').
 */
export interface ScheduleRowProps extends HTMLAttributes<HTMLLIElement> {
  time: string;
  title: string;
  badge?: ReactNode;
}

export function ScheduleRow({ time, title, badge, className, ...rest }: ScheduleRowProps) {
  return (
    <li className={cx(styles.row, className)} {...rest}>
      <span className={styles.time}>{time}</span>
      <span className={styles.title}>{title}</span>
      <span className={styles.badge}>{badge}</span>
    </li>
  );
}
