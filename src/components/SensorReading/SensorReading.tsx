import type { HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import styles from './SensorReading.module.css';

/**
 * 센서 수치 카드 — Figma `Row/SensorReading`
 * 온도·습도·CO₂ 같은 숫자를 크게 보여 줘요.
 *
 * Figma 속성 → 코드 prop
 * - Label · Value · Unit (글자) → `label` · `value` · `unit`
 * - Show status + Status (글자) → `status` (있으면 보이고, 없으면 숨김)
 * - 상태 글자 색(빨강 '높음' / 회색 '확인 중') → `statusTone`: 'danger' | 'neutral'
 */
export interface SensorReadingProps extends HTMLAttributes<HTMLDListElement> {
  label: string;
  value: string | number;
  unit?: string;
  status?: string;
  statusTone?: 'danger' | 'neutral';
}

export function SensorReading({ label, value, unit, status, statusTone = 'danger', className, ...rest }: SensorReadingProps) {
  return (
    <dl className={cx(styles.card, className)} {...rest}>
      <div className={styles.group}>
        <dt className={styles.label}>{label}</dt>
        {status && <dd className={cx(styles.status, styles[statusTone])}>{status}</dd>}
        <dd className={styles.reading}>
        <span className={styles.value}>{value}</span>
        {unit && <span className={styles.unit}>{unit}</span>}
        </dd>
      </div>
    </dl>
  );
}
