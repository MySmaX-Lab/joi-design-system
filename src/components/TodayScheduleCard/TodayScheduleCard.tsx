import type { HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import styles from './TodayScheduleCard.module.css';

/**
 * 홈 카드 · 오늘 일정 — Figma `Card/TodaySchedule`
 * 시간 · 일정 이름 · 장소 줄 목록. 일정이 없으면 `emptyText`를 보여 줘요.
 */
export interface TodayEvent { id: string; time: string; title: string; place?: string }
export interface TodayScheduleCardProps extends HTMLAttributes<HTMLElement> {
  title?: string;
  events: TodayEvent[];
  emptyText?: string;
}

export function TodayScheduleCard({ title = '오늘 일정', events, emptyText = '오늘 일정이 없어요', className, ...rest }: TodayScheduleCardProps) {
  return (
    <section className={cx(styles.card, className)} aria-label={title} {...rest}>
      <h2 className={styles.title}>{title}</h2>
      {events.length === 0 ? <p className={styles.empty}>{emptyText}</p> : (
        <ul className={styles.list}>
          {events.map((e) => (
            <li key={e.id} className={styles.row}>
              <span className={styles.time}>{e.time}</span>
              <span className={styles.body}><span className={styles.event}>{e.title}</span>{e.place && <span className={styles.place}>{e.place}</span>}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
