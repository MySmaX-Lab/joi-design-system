import type { ButtonHTMLAttributes } from 'react';
import mascot from '../../assets/joi-mascot.png';
import { cx } from '../../utils/cx';
import styles from './JoiMascot.module.css';

/**
 * JOI 캐릭터 — Figma `JOIMascot`
 * 화면 오른쪽 아래의 JOI 그림과 이름표예요. 누르면 JOI 대화를 열어요.
 *
 * Figma 속성 → 코드 prop
 * - (속성 없음) 그림 · 'JOI' 이름표는 고정
 * - (코드에만) `label` 낭독기 이름(기본 'JOI 대화 열기' — 보이는 이름표 'JOI'가 이름 앞에 오게(WCAG 2.5.3)), `onClick`
 */
export interface JoiMascotProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
}

export function JoiMascot({ label = 'JOI 대화 열기', className, ...rest }: JoiMascotProps) {
  return (
    <button type="button" className={cx(styles.mascot, className)} aria-label={label} {...rest}>
      <img className={styles.img} src={mascot} alt="" width={86} height={86} />
      <span className={styles.name} aria-hidden="true">JOI</span>
    </button>
  );
}
