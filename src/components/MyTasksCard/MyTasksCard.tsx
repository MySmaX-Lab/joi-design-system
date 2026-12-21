import type { HTMLAttributes } from 'react';
import { Checkbox } from '../Checkbox';
import { cx } from '../../utils/cx';
import styles from './MyTasksCard.module.css';

/**
 * 홈 카드 · 내 업무 — Figma `Card/MyTasks`
 * 체크박스 · 업무 · 마감. 체크하면 끝낸 업무로 표시돼요(`onToggle`).
 */
export interface MyTask { id: string; title: string; due: string; done?: boolean }
export interface MyTasksCardProps extends Omit<HTMLAttributes<HTMLElement>, 'onToggle'> {
  title?: string;
  tasks: MyTask[];
  onToggle?: (id: string, done: boolean) => void;
  emptyText?: string;
}

export function MyTasksCard({ title = '내 업무', tasks, onToggle, emptyText = '맡은 업무가 없어요', className, ...rest }: MyTasksCardProps) {
  return (
    <section className={cx(styles.card, className)} aria-label={title} {...rest}>
      <h2 className={styles.title}>{title}</h2>
      {tasks.length === 0 ? <p className={styles.empty}>{emptyText}</p> : (
        <ul className={styles.list}>
          {tasks.map((t) => (
            <li key={t.id} className={cx(styles.row, t.done && styles.done)}>
              <Checkbox label={t.title} checked={!!t.done} onChange={(e) => onToggle?.(t.id, e.target.checked)} className={styles.check} />
              <span className={styles.due}>{t.due}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
