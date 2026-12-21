import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './SpaceHeader.module.css';

/**
 * 공간 상세 머리 — Figma `SpaceHeader`
 * 층 · 공간 이름 · 오른쪽 상태 배지.
 *
 * Figma 속성 → 코드 prop
 * - Floor · Name (글자) → `floor` · `name`
 * - Status badge (안쪽 인스턴스) → `badge` (예: <Badge tone="brand">사람 있음</Badge>)
 * - (코드에만) 제목 단계 → `headingLevel` (기본 2)
 */
export interface SpaceHeaderProps extends HTMLAttributes<HTMLElement> {
  floor?: string;
  name: string;
  badge?: ReactNode;
  headingLevel?: 1 | 2 | 3;
}

export function SpaceHeader({ floor, name, badge, headingLevel = 2, className, ...rest }: SpaceHeaderProps) {
  const H = `h${headingLevel}` as 'h2';
  return (
    <header className={cx(styles.header, className)} {...rest}>
      <div className={styles.text}>
        {floor && <p className={styles.floor}>{floor}</p>}
        <H className={styles.name}>{name}</H>
      </div>
      {badge}
    </header>
  );
}
