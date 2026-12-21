import type { HTMLAttributes, ReactNode } from 'react';
import { IconButton } from '../IconButton';
import { IconClose } from '../../icons';
import { cx } from '../../utils/cx';
import styles from './PanelHeader.module.css';

/**
 * 패널·창 머리 — Figma `PanelHeader`
 * 위 상태 배지, 20 굵은 제목, 아래 설명, 오른쪽 닫기 버튼.
 *
 * Figma 속성 → 코드 prop
 * - Title (글자) → `title`
 * - Show badge + 안쪽 Badge → `badge` (요소를 주면 보여요)
 * - Show subtitle + Subtitle → `subtitle`
 * - Show logo → `logo` (20px 그림 요소)
 * - Show close → `onClose` (주면 닫기 버튼이 보여요)
 */
export interface PanelHeaderProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: ReactNode;
  badge?: ReactNode;
  subtitle?: ReactNode;
  logo?: ReactNode;
  onClose?: () => void;
  closeLabel?: string;
  /** 제목 요소의 id (패널의 aria-labelledby로 연결할 때) */
  titleId?: string;
}

export function PanelHeader({ title, badge, subtitle, logo, onClose, closeLabel = '닫기', titleId, className, ...rest }: PanelHeaderProps) {
  return (
    <header className={cx(styles.header, className)} {...rest}>
      <div className={styles.content}>
        {badge && <div className={styles.badge}>{badge}</div>}
        <div className={styles.titleRow}>
          {logo && <span className={styles.logo} aria-hidden="true">{logo}</span>}
          <h2 id={titleId} className={styles.title}>{title}</h2>
        </div>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
      {onClose && <IconButton className={styles.close} icon={<IconClose />} label={closeLabel} variant="ghost" size="lg" onClick={onClose} />}
    </header>
  );
}
