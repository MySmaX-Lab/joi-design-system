import type { HTMLAttributes } from 'react';
import { IconCheck } from '../../icons';
import { cx } from '../../utils/cx';
import styles from './PanelTodo.module.css';

/**
 * 패널의 할 일 행 — Figma `Row/PanelTodo`
 * 오른쪽 날짜 패널의 '할 일' 묶음에 써요. 체크로 완료, 제목을 누르면 할 일 상세로 바뀌어요.
 * 완료 표현(체크 + 흐린 글자 + 가운데 줄)은 달력의 CalendarTodo와 같아요.
 *
 * Figma 속성 → 코드 prop
 * - Title · Due → `title` · `due`
 * - Done → `done`
 * - State: Hover · Focus → CSS (:hover · :focus-visible)
 */
export interface PanelTodoProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'onToggle'> {
  title: string;
  /** 마감 표시 글자 (예: "12월 31일 (목)까지") */
  due: string;
  done?: boolean;
  onToggle?: (done: boolean) => void;
  onOpen?: () => void;
}

export function PanelTodo({ title, due, done = false, onToggle, onOpen, className, ...rest }: PanelTodoProps) {
  const text = (<><span className={styles.title}>{title}</span><span className={styles.due}>{due}</span></>);
  return (
    <div className={cx(styles.row, done && styles.done, className)} {...rest}>
      <span className={styles.box}>
        <input type="checkbox" className={styles.input} checked={done} onChange={(e) => onToggle?.(e.target.checked)}
          readOnly={!onToggle} aria-label={`${title} 완료`} />
        <span className={styles.mark} aria-hidden="true"><IconCheck size={12} /></span>
      </span>
      {onOpen
        ? <button type="button" className={styles.text} onClick={onOpen}>{text}</button>
        : <span className={styles.text}>{text}</span>}
    </div>
  );
}
