import type { HTMLAttributes, ReactNode } from 'react';
import { Button } from '../Button';
import { cx } from '../../utils/cx';
import styles from './ApiKeyRow.module.css';

/**
 * 연결 키 한 줄 — Figma `Row/ApiKey`
 * 키 이름 · 키 끝자리 · 발급 · 마지막 사용 · 폐기. 표 머리는 `ApiKeyList`가 그려요.
 */
export interface ApiKeyRowProps extends HTMLAttributes<HTMLDivElement> {
  name: string;
  keyTail: string;
  issued: string;
  lastUsed: string;
  onRevoke?: () => void;
}

export function ApiKeyRow({ name, keyTail, issued, lastUsed, onRevoke, className, ...rest }: ApiKeyRowProps) {
  return (
    <div role="row" className={cx(styles.row, className)} {...rest}>
      <span role="cell" className={styles.name}>{name}</span>
      <span role="cell" className={styles.key}>{keyTail}</span>
      <span role="cell" className={styles.issued}>{issued}</span>
      <span role="cell" className={styles.key}>{lastUsed}</span>
      <span role="cell" className={styles.action}>
        {onRevoke && <Button variant="ghost" danger size="sm" onClick={onRevoke} aria-label={`${name} 키 폐기`}>폐기</Button>}
      </span>
    </div>
  );
}

/** 연결 키 표 (머리 + 줄) */
export function ApiKeyList({ children, className, ...rest }: HTMLAttributes<HTMLDivElement> & { children: ReactNode }) {
  return (
    <div role="table" className={cx(styles.table, className)} {...rest}>
      <div role="row" className={cx(styles.row, styles.head)}>
        <span role="columnheader">키 이름</span><span role="columnheader">키</span><span role="columnheader">발급</span><span role="columnheader">마지막 사용</span>
        <span role="columnheader"><span className={styles.srOnly}>관리</span></span>
      </div>
      {children}
    </div>
  );
}
