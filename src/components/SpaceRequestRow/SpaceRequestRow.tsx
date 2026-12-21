import type { HTMLAttributes, ReactNode } from 'react';
import { Badge } from '../Badge';
import type { BadgeTone } from '../Badge';
import { IconSensor } from '../../icons';
import { cx } from '../../utils/cx';
import styles from './SpaceRequestRow.module.css';

/**
 * 공간 요청 한 줄 (관리자) — Figma `Row/SpaceRequest`
 * 상태 배지 · 공간/분류 · 내용 · 요청자 · 시간. 센서가 자동으로 낸 요청은 요청자 대신 '자동 감지'.
 * 줄을 누르면 상세가 열리면 `onClick`을 주세요(줄 전체가 버튼이 돼요).
 *
 * Figma 속성 → 코드 prop
 * - Status badge → `status` ({ label, tone })
 * - 1~5 글자 → `space` · `category` · `description` · `requester` · `time`
 * - Show requester · Auto detected → `autoDetected` (true면 요청자 대신 '자동 감지')
 */
export interface SpaceRequestRowProps extends Omit<HTMLAttributes<HTMLElement>, 'onClick'> {
  status: { label: string; tone: BadgeTone };
  space: string;
  category: string;
  description: ReactNode;
  requester?: string;
  autoDetected?: boolean;
  time: string;
  selected?: boolean;
  onClick?: () => void;
}

export function SpaceRequestRow({ status, space, category, description, requester, autoDetected = false, time, selected = false, onClick, className, ...rest }: SpaceRequestRowProps) {
  const body = (
    <>
      <span className={styles.cell}><Badge tone={status.tone}>{status.label}</Badge></span>
      <span className={styles.stack}><span className={styles.space}>{space}</span><span className={styles.sub}>{category}</span></span>
      <span className={styles.desc}>{description}</span>
      <span className={styles.who}>
        {autoDetected ? <span className={styles.auto}><IconSensor />자동 감지</span> : requester}
      </span>
      <span className={styles.time}>{time}</span>
    </>
  );
  const cls = cx(styles.row, selected && styles.selected, onClick && styles.clickable, className);
  return onClick
    ? <button type="button" className={cls} onClick={onClick} aria-current={selected || undefined} {...rest}>{body}</button>
    : <div className={cls} {...rest}>{body}</div>;
}
