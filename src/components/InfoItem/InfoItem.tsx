import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './InfoItem.module.css';

/**
 * 라벨 · 값 한 줄 — Figma `Row/InfoItem`
 * 오피스 정보, 설정 카드 안. `<dl>` 안에 넣어요(라벨은 dt, 값은 dd). 여러 줄은 `InfoList`로 감싸요.
 *
 * Figma 속성 → 코드 prop
 * - 1. 라벨 · 2. 값 → `label` · `children`
 * - Show link (+ 지도 보기) → `link` (주면 보여요)
 */
export interface InfoItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  label: ReactNode;
  children: ReactNode;
  /** 값 옆 링크. href가 있으면 링크, 없으면 버튼 */
  link?: { label: string; href?: string; onClick?: () => void };
}

export function InfoItem({ label, children, link, className, ...rest }: InfoItemProps) {
  return (
    <div className={cx(styles.row, className)} {...rest}>
      <dt className={styles.label}>{label}</dt>
      <dd className={styles.value}>
        <span>{children}</span>
        {link && (link.href
          ? <a className={styles.link} href={link.href} target="_blank" rel="noreferrer">{link.label}</a>
          : <button type="button" className={styles.link} onClick={link.onClick}>{link.label}</button>)}
      </dd>
    </div>
  );
}

/** 라벨 · 값 목록 (`<dl>`) */
export function InfoList({ className, ...rest }: HTMLAttributes<HTMLDListElement>) {
  return <dl className={cx(styles.list, className)} {...rest} />;
}
