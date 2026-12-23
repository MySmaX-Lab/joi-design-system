import { forwardRef } from 'react';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode, Ref } from 'react';
import { cx } from '../../utils/cx';
import styles from './Link.module.css';

/**
 * 글자 링크 — Figma `Link`
 * 화면 · 패널 사이 이동에 써요 (예: ‹ 12월 23일 목록, 전체 보기 ›). 안쪽 여백이 0이라 콘텐츠 왼쪽 선에 바로 맞아요.
 * 동작(저장 · 삭제 · 시작)은 Button. 이동은 Link.
 * `href`가 있으면 `<a>`, 없으면 같은 화면 안에서 보기만 바꾸는 이동이라 `<button type="button">`으로 그려요.
 *
 * Figma 속성 → 코드 prop
 * - Label → `children`
 * - Icon start · Icon start swap → `iconStart` / Icon end · Icon end swap → `iconEnd`
 * - Tone: Neutral · Brand → `tone`
 * - State: Hover · Focus → CSS (:hover · :focus-visible)
 */
type Common = { tone?: 'neutral' | 'brand'; iconStart?: ReactNode; iconEnd?: ReactNode; children: ReactNode };
export type LinkProps = Common & (
  | ({ href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'>)
  | ({ href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'type'>)
);

export const Link = forwardRef<HTMLAnchorElement | HTMLButtonElement, LinkProps>(function Link(
  { tone = 'neutral', iconStart, iconEnd, children, className, ...rest }, ref,
) {
  const cls = cx(styles.link, tone === 'brand' && styles.brand, className);
  const body = (
    <>
      {iconStart && <span className={styles.icon} aria-hidden="true">{iconStart}</span>}
      <span className={styles.label}>{children}</span>
      {iconEnd && <span className={styles.icon} aria-hidden="true">{iconEnd}</span>}
    </>
  );
  if (typeof (rest as { href?: string }).href === 'string') {
    return <a ref={ref as Ref<HTMLAnchorElement>} className={cls} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>{body}</a>;
  }
  return <button ref={ref as Ref<HTMLButtonElement>} type="button" className={cls} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>{body}</button>;
});
