import type { HTMLAttributes } from 'react';
import { Badge } from '../Badge';
import type { BadgeTone } from '../Badge';
import { cx } from '../../utils/cx';
import styles from './LeaveRecordRow.module.css';

/**
 * 휴가 내역 한 줄 — Figma `Row/LeaveRecord`
 * 이름 · 종류 · 기간(+ 상태 배지) · 일수. 지난 내역도 흐리게 하지 않아요(Figma와 같음).
 *
 * Figma 속성 → 코드 prop
 * - 1~4 글자 → `name` · `type` · `period` · `days`
 * - Show badge → `badge` (주면 보여요)
 */
export interface LeaveRecordRowProps extends Omit<HTMLAttributes<HTMLElement>, 'onClick'> {
  name: string;
  type: string;
  period: string;
  days: string;
  badge?: { label: string; tone: BadgeTone };
  onClick?: () => void;
}

export function LeaveRecordRow({ name, type, period, days, badge, onClick, className, ...rest }: LeaveRecordRowProps) {
  const body = (
    <>
      <span className={styles.name}>{name}</span>
      <span className={styles.type}>{type}</span>
      <span className={styles.period}>{period}{badge && <Badge tone={badge.tone}>{badge.label}</Badge>}</span>
      <span className={styles.days}>{days}</span>
    </>
  );
  const cls = cx(styles.row, onClick && styles.clickable, className);
  return onClick ? <button type="button" className={cls} onClick={onClick} {...rest}>{body}</button> : <div className={cls} {...rest}>{body}</div>;
}
