import type { HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import styles from './LeaveBalanceRow.module.css';

/**
 * 연차 잔여 한 줄 — Figma `Row/LeaveBalance` (Layout: Compact · Wide)
 * 이름/입사일 · 부여 · 사용 · 예정 · 잔여 (+ Wide: 다음 부여일). 예정 0은 흐리게 보여요.
 */
export interface LeaveBalanceRowProps extends Omit<HTMLAttributes<HTMLElement>, 'onClick'> {
  layout?: 'compact' | 'wide';
  name: string;
  joined: string;
  granted: number;
  used: number;
  planned: number;
  remaining: number;
  nextGrant?: string;
  selected?: boolean;
  onClick?: () => void;
}

export function LeaveBalanceRow({ layout = 'wide', name, joined, granted, used, planned, remaining, nextGrant, selected = false, onClick, className, ...rest }: LeaveBalanceRowProps) {
  const body = (
    <>
      <span className={styles.person}><span className={styles.name}>{name}</span><span className={styles.joined}>{joined}</span></span>
      <span className={styles.num}>{granted}</span>
      <span className={styles.num}>{used}</span>
      <span className={styles.num}>{planned}</span>
      <span className={styles.remaining}>{remaining}</span>
      {layout === 'wide' && <span className={styles.next}>{nextGrant}</span>}
    </>
  );
  const cls = cx(styles.row, styles[layout], selected && styles.selected, onClick && styles.clickable, className);
  return onClick ? <button type="button" className={cls} onClick={onClick} aria-current={selected || undefined} {...rest}>{body}</button> : <div className={cls} {...rest}>{body}</div>;
}
