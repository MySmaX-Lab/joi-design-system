import type { HTMLAttributes } from 'react';
import styles from './Badge.module.css';

/**
 * JOI Office 상태 배지 (누를 수 없음) — Figma `Badge`
 *
 * Figma 속성 → 코드 prop
 * - Tone → `tone`: 'brand'(진행 전·안내) · 'success'(완료·연결됨) · 'warning'(처리 중) · 'danger'(확인 필요) · 'neutral'(꺼짐·없음)
 * - Size → `size`: 'md' 24(기본) · 'sm' 20
 * - Show dot → `dot` (기본 true)
 * - Label → `children`
 */
export type BadgeTone = 'brand' | 'success' | 'warning' | 'danger' | 'neutral';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  size?: 'md' | 'sm';
  dot?: boolean;
}

export function Badge({ tone = 'brand', size = 'md', dot = true, className, children, ...rest }: BadgeProps) {
  const cls = [styles.badge, styles[tone], styles[size], className].filter(Boolean).join(' ');
  return (
    <span className={cls} {...rest}>
      {dot && <span className={styles.dot} aria-hidden="true" />}
      {children}
    </span>
  );
}
