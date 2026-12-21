import { forwardRef } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './RadioCard.module.css';

/**
 * 상자형 라디오 — Figma `RadioCard`
 * 사유 고르기, 연차 부여 기준처럼 선택지를 크게 보여 줄 때. 고른 상자는 연한 파란 바탕과 파란 테두리.
 *
 * Figma 속성 → 코드 prop
 * - Title · Description · Show description → `title` · `description`(주면 보여요)
 * - Checked → `checked`/`defaultChecked`, State → CSS · `disabled`
 */
export interface RadioCardProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'title'> {
  title: ReactNode;
  description?: ReactNode;
}

export const RadioCard = forwardRef<HTMLInputElement, RadioCardProps>(function RadioCard({ title, description, className, disabled, ...rest }, ref) {
  return (
    <label className={cx(styles.card, disabled && styles.disabled, className)}>
      <span className={styles.control}><input ref={ref} type="radio" className={styles.input} disabled={disabled} {...rest} /></span>
      <span className={styles.content}>
        <span className={styles.title}>{title}</span>
        {description && <span className={styles.desc}>{description}</span>}
      </span>
    </label>
  );
});
