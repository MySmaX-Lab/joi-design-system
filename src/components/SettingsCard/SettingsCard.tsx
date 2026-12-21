import type { HTMLAttributes, ReactNode } from 'react';
import { Badge } from '../Badge';
import type { BadgeTone } from '../Badge';
import { Button } from '../Button';
import { IconChevronRight } from '../../icons';
import { cx } from '../../utils/cx';
import styles from './SettingsCard.module.css';

/**
 * 설정 카드 — Figma `Card/Settings/*` 5종(오피스 정보 · 출입 장치 · Google Calendar · Slack · 시나리오 알림)
 * 머리(아이콘 칸 · 제목 · 상태 배지 | 버튼 또는 안내) + 내용(InfoList, ApiKeyList …) + 아래 글자 버튼.
 * 5종은 이 카드 하나에 내용만 바꿔 넣어요.
 */
export interface SettingsCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  icon: ReactNode;
  title: string;
  status?: { label: string; tone: BadgeTone };
  /** 오른쪽 버튼들 (Button size="md" variant="secondary") */
  actions?: ReactNode;
  /** 오른쪽 작은 안내. 예: '변경은 JOI 문의' */
  note?: string;
  /** 아래 글자 버튼. 예: '직원별 보기' */
  footerAction?: { label: string; onClick: () => void };
  children?: ReactNode;
}

export function SettingsCard({ icon, title, status, actions, note, footerAction, children, className, ...rest }: SettingsCardProps) {
  return (
    <section className={cx(styles.card, className)} aria-label={title} {...rest}>
      <div className={styles.head}>
        <div className={styles.heading}>
          <span className={styles.tile} aria-hidden="true">{icon}</span>
          <h2 className={styles.title}>{title}</h2>
          {status && <Badge tone={status.tone}>{status.label}</Badge>}
        </div>
        {actions && <div className={styles.actions}>{actions}</div>}
        {note && <span className={styles.note}>{note}</span>}
      </div>
      <div className={styles.body}>
        {children}
        {footerAction && <div className={styles.footer}><Button variant="ghost" size="sm" iconStart={<IconChevronRight />} onClick={footerAction.onClick}>{footerAction.label}</Button></div>}
      </div>
    </section>
  );
}
