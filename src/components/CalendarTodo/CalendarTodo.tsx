import type { HTMLAttributes } from 'react';
import { IconCheck } from '../../icons';
import { cx } from '../../utils/cx';
import styles from './CalendarTodo.module.css';

/**
 * 달력 칸의 할 일 — Figma `CalendarTodo`
 * 동그라미 체크(완료) + 제목(상세 열기). 막대 모양 일정(CalendarEvent)과 모양으로 구분해요.
 * 완료하면 제목이 흐려지고 가운데 줄이 그어져요.
 *
 * Figma 속성 → 코드 prop
 * - Title → `title`
 * - Done → `done`
 * - State: Hover · Focus → CSS (:hover · :focus-visible)
 */
export interface CalendarTodoProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'onToggle'> {
  title: string;
  done?: boolean;
  /** 동그라미를 눌렀을 때. 바뀐 완료 값을 넘겨요 */
  onToggle?: (done: boolean) => void;
  /** 제목을 눌렀을 때 (오른쪽 패널에 할 일 상세) */
  onOpen?: () => void;
}

export function CalendarTodo({ title, done = false, onToggle, onOpen, className, ...rest }: CalendarTodoProps) {
  return (
    <div className={cx(styles.todo, done && styles.done, className)} {...rest}>
      <span className={styles.box}>
        <input type="checkbox" className={styles.input} checked={done} onChange={(e) => onToggle?.(e.target.checked)}
          readOnly={!onToggle} aria-label={`${title} 완료`} />
        <span className={styles.mark} aria-hidden="true"><IconCheck size={8} /></span>
      </span>
      {onOpen
        ? <button type="button" className={styles.title} onClick={onOpen}>{title}</button>
        : <span className={styles.title}>{title}</span>}
    </div>
  );
}
