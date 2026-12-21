import type { HTMLAttributes } from 'react';
import styles from './CountBadge.module.css';

/**
 * JOI Office 숫자 배지 — Figma `CountBadge`
 *
 * - Tone → `tone`: 'brand'(고른 탭·새 알림, 기본) · 'neutral'(일반 탭) · 'danger'(처리해야 할 일)
 * - Size → `size`: 'md' 20(탭 옆, 기본) · 'sm' 18(아이콘 버튼·메뉴 위)
 * - Count → `count`: 99를 넘으면 '99+'로 보여 줘요.
 */
export interface CountBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  count: number;
  tone?: 'brand' | 'neutral' | 'danger';
  size?: 'md' | 'sm';
  max?: number;
}

export function CountBadge({ count, tone = 'brand', size = 'md', max = 99, className, ...rest }: CountBadgeProps) {
  const cls = [styles.count, styles[tone], styles[size], className].filter(Boolean).join(' ');
  return (
    <span className={cls} {...rest}>
      {count > max ? `${max}+` : count}
    </span>
  );
}
