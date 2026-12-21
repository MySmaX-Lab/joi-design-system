import type { HTMLAttributes } from 'react';
import { Badge } from '../Badge';
import type { BadgeTone } from '../Badge';
import { cx } from '../../utils/cx';
import styles from './LeaveApprovalRow.module.css';

/**
 * 휴가 승인 한 줄 — Figma `Row/LeaveApproval` (Layout: Compact · Wide)
 * 상태 · 이름 · 종류 · 기간 (+ Wide: 요청 시각). 줄을 누르면 승인 창이 열려요.
 */
export interface LeaveApprovalRowProps extends Omit<HTMLAttributes<HTMLElement>, 'onClick'> {
  layout?: 'compact' | 'wide';
  status: { label: string; tone: BadgeTone };
  name: string;
  type: string;
  period: string;
  requested?: string;
  selected?: boolean;
  onClick?: () => void;
}

export function LeaveApprovalRow({ layout = 'wide', status, name, type, period, requested, selected = false, onClick, className, ...rest }: LeaveApprovalRowProps) {
  const body = (
    <>
      <span className={styles.cell}><Badge tone={status.tone}>{status.label}</Badge></span>
      <span className={styles.name}>{name}</span>
      <span className={styles.type}>{type}</span>
      <span className={styles.period}>{period}</span>
      {layout === 'wide' && <span className={styles.time}>{requested}</span>}
    </>
  );
  const cls = cx(styles.row, styles[layout], selected && styles.selected, onClick && styles.clickable, className);
  return onClick ? <button type="button" className={cls} onClick={onClick} aria-current={selected || undefined} {...rest}>{body}</button> : <div className={cls} {...rest}>{body}</div>;
}
