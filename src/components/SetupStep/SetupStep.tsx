import { useState } from 'react';
import type { LiHTMLAttributes } from 'react';
import { Button } from '../Button';
import { cx } from '../../utils/cx';
import styles from './SetupStep.module.css';

/**
 * 설정 단계 한 줄 — Figma `Row/SetupStep`
 * 번호 · 안내 · 복사할 값. `<ol>` 안에 넣고 `number`를 주면 왼쪽 바깥(21px)에 번호가 보여요.
 */
export interface SetupStepProps extends LiHTMLAttributes<HTMLLIElement> {
  title: string;
  number?: number;
  value: string;
  /** 복사 버튼 글자. 기본 '복사' */
  copyLabel?: string;
}

export function SetupStep({ title, number, value, copyLabel = '복사', className, ...rest }: SetupStepProps) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(value); setCopied(true); window.setTimeout(() => setCopied(false), 1600); } catch { /* 권한이 없으면 사용자가 직접 선택해요 */ }
  };
  return (
    <li className={cx(styles.step, className)} {...rest}>
      {number !== undefined && <span className={styles.num} aria-hidden="true">{number}.</span>}
      <span className={styles.title}>{title}</span>
      <span className={styles.line}>
        <code className={styles.code}>{value}</code>
        <Button variant="secondary" size="sm" onClick={copy} aria-label={`${title} 값 ${copyLabel}`}>{copied ? '복사됨' : copyLabel}</Button>
      </span>
      <span className={styles.live} role="status">{copied ? '복사했어요' : ''}</span>
    </li>
  );
}
