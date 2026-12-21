import type { HTMLAttributes, ReactNode } from 'react';
import { IconButton } from '../IconButton';
import { Button } from '../Button';
import { IconSettings, IconBell } from '../../icons';
import { cx } from '../../utils/cx';
import styles from './PageHeader.module.css';

/**
 * 페이지 머리 — Figma `PageHeader`
 * 왼쪽 큰 제목, 오른쪽 날짜·장소·날씨(meta), 동기화 상태, 설정·알림 버튼, 주요 행동 버튼.
 *
 * Figma 속성 → 코드 prop (Show ○○ 켜고 끄기 → 값을 주면 보여요)
 * - Title → `title`
 * - Show meta + Meta 1~3 → `meta` (글자 배열)
 * - Show status + Status → `status` (초록 점 + 글자)
 * - Show settings → `onSettings`
 * - Show notifications → `notifications` ({ count, onClick })
 * - Show action + 안쪽 Button → `action` ({ label, onClick, icon, variant }) — 공간 탭의 '문제 알리기'는 secondary
 */
export interface PageHeaderProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: string;
  meta?: string[];
  status?: string;
  onSettings?: () => void;
  notifications?: { count?: number; onClick?: () => void };
  action?: { label: string; onClick?: () => void; icon?: ReactNode; variant?: 'primary' | 'secondary' };
}

export function PageHeader({ title, meta, status, onSettings, notifications, action, className, ...rest }: PageHeaderProps) {
  return (
    <header className={cx(styles.header, className)} {...rest}>
      <h1 className={styles.title}>{title}</h1>
      <div className={styles.actions}>
        {meta && meta.length > 0 && (
          <p className={styles.meta}>
            {meta.map((m, i) => (<span key={i} className={styles.metaItem}>{m}</span>))}
          </p>
        )}
        {status && <p className={styles.status}><span className={styles.dot} aria-hidden="true" />{status}</p>}
        {onSettings && <IconButton icon={<IconSettings />} label="설정" variant="secondary" shape="round" size="lg" onClick={onSettings} />}
        {notifications && <IconButton icon={<IconBell />} label="알림" variant="secondary" shape="round" size="lg" badge={notifications.count} onClick={notifications.onClick} />}
        {action && <Button variant={action.variant ?? 'primary'} size="lg" iconStart={action.icon} onClick={action.onClick}>{action.label}</Button>}
      </div>
    </header>
  );
}
