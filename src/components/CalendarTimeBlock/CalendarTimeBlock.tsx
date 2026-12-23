import type { ButtonHTMLAttributes, CSSProperties } from 'react';
import { IconLock } from '../../icons';
import { cx } from '../../utils/cx';
import styles from './CalendarTimeBlock.module.css';

/**
 * 시간표 일정 블록 — Figma `CalendarTimeBlock`
 * 주 · 일 보기 시간표 위에 얹어요. 높이는 일정 길이에 맞춰 쓰는 쪽에서 `style.height`로 줘요(최소 40px).
 * 줄 수 규칙: 주 보기 1시간 이상 → 'stack'(제목 / 시간 · 장소), 주 보기 1시간 미만 · 일 보기 → 'row'(한 줄).
 *
 * Figma 속성 → 코드 prop
 * - Title · Meta → `title` · `meta`
 * - Layout: Stack · Row → `layout` ('stack' · 'row')
 * - State: Hover · Focus → CSS (:hover · :focus-visible)
 * - (코드에만) `color` 일정 색, `isPrivate` 내 비공개 일정 자물쇠
 */
export interface BlockColor { bg: string; bar: string; hover?: string }
export interface CalendarTimeBlockProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'title' | 'color' | 'type'> {
  title: string;
  meta?: string;
  layout?: 'stack' | 'row';
  color?: BlockColor;
  isPrivate?: boolean;
}

export function CalendarTimeBlock({ title, meta, layout = 'stack', color, isPrivate = false, className, style, ...rest }: CalendarTimeBlockProps) {
  const vars = color ? ({ '--block-bg': color.bg, '--block-bar': color.bar, '--block-hover': color.hover ?? color.bg } as CSSProperties) : undefined;
  return (
    <button type="button" className={cx(styles.block, layout === 'row' && styles.row, className)} style={{ ...vars, ...style }}
      {...rest}>
      <span className={styles.title}>
        {isPrivate && <><span className={styles.lock} aria-hidden="true"><IconLock size={12} /></span><span className={styles.sr}>비공개 일정, </span></>}
        {title}
      </span>
      {meta && <><span className={styles.sr}>, </span><span className={styles.meta}>{meta}</span></>}
    </button>
  );
}
