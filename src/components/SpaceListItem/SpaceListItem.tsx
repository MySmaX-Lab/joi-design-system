import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './SpaceListItem.module.css';

/**
 * 공간 목록 한 칸 — Figma `Card/SpaceItem`
 * 아이콘 · 공간 이름 · 층/용도 · 상태(점 + 글자). 누르면 그 공간을 열어요.
 *
 * Figma 속성 → 코드 prop
 * - Icon (instance swap) → `icon`
 * - Name · Detail · Status (글자) → `name` · `detail` · `status`
 * - 상태 점 색(화면에서 덮어쓰던 것) → `occupied`: true면 파란 점, false면 빈 동그라미
 * - 고른 칸 바탕(화면에서 덮어쓰던 것) → `selected`
 */
export interface SpaceListItemProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  name: string;
  detail?: string;
  status: string;
  occupied?: boolean;
  selected?: boolean;
}

export function SpaceListItem({ icon, name, detail, status, occupied = false, selected = false, className, ...rest }: SpaceListItemProps) {
  return (
    <button type="button" className={cx(styles.item, selected && styles.selected, className)} aria-current={selected || undefined} {...rest}>
      <span className={styles.tile} aria-hidden="true">{icon}</span>
      <span className={styles.text}>
        <span className={styles.name}>{name}</span>
        {detail && <span className={styles.detail}>{detail}</span>}
      </span>
      <span className={cx(styles.state, occupied && styles.occupied)}>
        <span className={styles.dot} aria-hidden="true" />
        {status}
      </span>
    </button>
  );
}
