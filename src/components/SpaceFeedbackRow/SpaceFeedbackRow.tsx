import type { HTMLAttributes } from 'react';
import { Badge } from '../Badge';
import type { BadgeTone } from '../Badge';
import { cx } from '../../utils/cx';
import styles from './SpaceFeedbackRow.module.css';

/**
 * 공간 온도 의견 한 줄 (관리자) — Figma `Row/SpaceFeedback`
 * 상태 · 공간/층 · 의견 수(덥다 6 · 춥다 1) · 온도(+ 높음/낮음) · 시간.
 *
 * Figma 속성 → 코드 prop
 * - Status badge → `status`, 글자 → `space` · `floor` · `temperature` · `time`
 * - Vote 1/2 + Count · Show vote 2 → `votes` 배열 (1~2개)
 * - Level · Show level → `level` ({ label, tone: 'high' | 'low' })
 */
export interface FeedbackVote { kind: 'hot' | 'cold'; label: string; count: number }
export interface SpaceFeedbackRowProps extends Omit<HTMLAttributes<HTMLElement>, 'onClick'> {
  status: { label: string; tone: BadgeTone };
  space: string;
  floor: string;
  votes: FeedbackVote[];
  temperature: string;
  level?: { label: string; tone: 'high' | 'low' };
  time: string;
  selected?: boolean;
  onClick?: () => void;
}

export function SpaceFeedbackRow({ status, space, floor, votes, temperature, level, time, selected = false, onClick, className, ...rest }: SpaceFeedbackRowProps) {
  const body = (
    <>
      <span className={styles.cell}><Badge tone={status.tone}>{status.label}</Badge></span>
      <span className={styles.stack}><span className={styles.space}>{space}</span><span className={styles.sub}>{floor}</span></span>
      <span className={styles.votes}>
        {votes.map((v) => (
          <span key={v.kind} className={styles.vote}>
            <span className={cx(styles.dot, styles[v.kind])} aria-hidden="true" />{v.label}<b className={styles.count}>{v.count}</b>
          </span>
        ))}
      </span>
      <span className={styles.temp}>{temperature}{level && <span className={cx(styles.level, styles[level.tone])}>{level.label}</span>}</span>
      <span className={styles.time}>{time}</span>
    </>
  );
  const cls = cx(styles.row, selected && styles.selected, onClick && styles.clickable, className);
  return onClick
    ? <button type="button" className={cls} onClick={onClick} aria-current={selected || undefined} {...rest}>{body}</button>
    : <div className={cls} {...rest}>{body}</div>;
}
