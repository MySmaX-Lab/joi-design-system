import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './ResultNote.module.css';

/**
 * 처리 결과 카드 — Figma `Card/ResultNote`
 * 요청을 끝낸 뒤 남긴 결과. 연한 초록 바탕에 '처리 결과' 라벨과 내용.
 */
export interface ResultNoteProps extends HTMLAttributes<HTMLDivElement> {
  label?: string;
  children: ReactNode;
}

export function ResultNote({ label = '처리 결과', children, className, ...rest }: ResultNoteProps) {
  return (
    <div className={cx(styles.note, className)} {...rest}>
      <span className={styles.label}>{label}</span>
      <p className={styles.message}>{children}</p>
    </div>
  );
}
