import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { IconChevronRight } from '../../icons';
import { cx } from '../../utils/cx';
import styles from './MyRequestRow.module.css';

/**
 * 내 요청 한 줄 — Figma `Row/MyRequest`
 * 상태 배지 · 종류 · 제목 | 시간 | 화살표. 누르면 요청 내역을 열어요.
 *
 * Figma 속성 → 코드 prop
 * - Status badge (안쪽 인스턴스) → `badge`
 * - Type · Title · Time (글자) → `type`(선택, Figma 기본 숨김) · `title` · `time`
 */
export interface MyRequestRowProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type' | 'title'> {
  badge: ReactNode;
  /** 요청 종류 (예: '문제 알리기'). Figma 기본은 숨김 */
  type?: string;
  title: string;
  time: string;
}

export function MyRequestRow({ badge, type, title, time, className, ...rest }: MyRequestRowProps) {
  return (
    <button type="button" className={cx(styles.row, className)} {...rest}>
      <span className={styles.main}>
        {badge}
        {type && <span className={styles.type}>{type}</span>}
        <span className={styles.title}>{title}</span>
      </span>
      <span className={styles.time}>{time}</span>
      <IconChevronRight className={styles.chev} aria-hidden="true" />
    </button>
  );
}
