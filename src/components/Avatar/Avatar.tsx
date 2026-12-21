import type { HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import styles from './Avatar.module.css';

/**
 * 아바타 — Figma `Avatar`
 * 사람을 이름 첫 글자로 보여 주는 동그라미예요.
 *
 * Figma 속성 → 코드 prop
 * - Tone: Brand · Neutral · Warning → `tone` (오피스 멤버 · 방문객/이용 중지 · 외부 참석자)
 * - Size: xs 24 · sm 28 · md 32 · lg 36 · xl 44 · 2xl 56 → `size`
 * - Initial (글자) → `name`에서 첫 글자를 뽑아요. 다른 글자를 쓰려면 `initial`
 */
export type AvatarTone = 'brand' | 'neutral' | 'warning';
export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  /** 사람 이름. 낭독기가 읽고, 첫 글자를 보여 줘요 */
  name: string;
  initial?: string;
  tone?: AvatarTone;
  size?: AvatarSize;
  /** 옆에 이름이 이미 보이면 true로 두어 두 번 읽히지 않게 해요 */
  decorative?: boolean;
}

export function Avatar({ name, initial, tone = 'brand', size = 'md', decorative = false, className, ...rest }: AvatarProps) {
  const letter = (initial ?? [...name.trim()][0] ?? '').toUpperCase();
  return (
    <span
      className={cx(styles.avatar, styles[tone], styles[`s${size}`], className)}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : name}
      aria-hidden={decorative || undefined}
      {...rest}
    >
      {letter}
    </span>
  );
}
