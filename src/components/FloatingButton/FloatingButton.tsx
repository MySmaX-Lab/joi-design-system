import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { IconMessage } from '../../icons';
import { cx } from '../../utils/cx';
import styles from './FloatingButton.module.css';

/**
 * 떠 있는 버튼 — Figma `FloatingButton`
 * 화면 오른쪽 아래의 둥근 네모 버튼(JOI와 대화). 흰 바탕 · 그림자 · 파란 아이콘.
 *
 * Figma 속성 → 코드 prop
 * - Icon (instance swap) → `icon` (기본 대화 아이콘)
 * - State: Hover · Focus → CSS가 처리
 * - (코드에만) 낭독기 이름 → `label` (기본 'JOI와 대화')
 */
export interface FloatingButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: ReactNode;
  label?: string;
}

export function FloatingButton({ icon = <IconMessage />, label = 'JOI와 대화', className, ...rest }: FloatingButtonProps) {
  return (
    <button type="button" className={cx(styles.fab, className)} aria-label={label} {...rest}>
      <span className={styles.icon} aria-hidden="true">{icon}</span>
    </button>
  );
}
