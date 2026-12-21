import type { HTMLAttributes } from 'react';
import { Button } from '../Button';
import { IconChevronRight } from '../../icons';
import { cx } from '../../utils/cx';
import styles from './StatusBanner.module.css';

/**
 * 회의 공간 상태 배너 — Figma `Card/StatusBanner`
 * 위: 지금 상태(점 · 제목 · 설명 · 주 버튼). 아래: 오늘 회의 일정(단계 막대).
 *
 * Figma 속성 → 코드 prop
 * - State: Empty · InMeeting → `state`: 'empty' | 'inMeeting'
 * - 제목·설명 글자 → `title` · `description` (title은 상태마다 기본값)
 * - Show action + 버튼 → `action` ({ label, onClick, loading }) — 없으면 숨김
 * - Show schedule + 일정 → `schedule` (배열) + `onViewAll` — 배열이 없거나 비면 숨김
 */
export interface MeetingStep {
  time: string;
  title: string;
  host?: string;
  /** 'now' 지금 진행 중, 'next' 다음 회의. 강조(파란 점 · 글자표)는 한 번에 하나만:
   *  'now'가 있으면 '지금'만, 없으면 '다음'만 보여요. 나머지는 빈 동그라미 */
  status?: 'now' | 'next';
}
export interface StatusBannerProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  state: 'empty' | 'inMeeting';
  title?: string;
  description?: string;
  action?: { label: string; onClick?: () => void; loading?: boolean; disabled?: boolean };
  schedule?: MeetingStep[];
  onViewAll?: () => void;
}

export function StatusBanner({ state, title, description, action, schedule, onViewAll, className, ...rest }: StatusBannerProps) {
  const heading = title ?? (state === 'empty' ? '비어 있음' : '회의 중');
  const highlight = schedule?.some((s) => s.status === 'now') ? 'now' : 'next';
  return (
    <section className={cx(styles.banner, className)} aria-label="회의실 상태" {...rest}>
      <div className={styles.now}>
        <div className={styles.text}>
          <p className={styles.headline}>
            <span className={cx(styles.dot, state === 'inMeeting' && styles.live)} aria-hidden="true" />
            {heading}
          </p>
          {description && <p className={styles.desc}>{description}</p>}
        </div>
        {action && (
          <Button variant="primary" size="md" loading={action.loading} disabled={action.disabled} onClick={action.onClick}>
            {action.label}
          </Button>
        )}
      </div>
      {schedule && schedule.length > 0 && (
        <div className={styles.today}>
          <div className={styles.head}>
            <h3 className={styles.label}>회의 일정</h3>
            {onViewAll && (
              <button type="button" className={styles.link} onClick={onViewAll}>
                전체 일정 <IconChevronRight size={14} aria-hidden="true" />
              </button>
            )}
          </div>
          <ol className={styles.steps}>
            {schedule.map((s, i) => {
              const hi = s.status === highlight;
              return (
              <li key={i} className={cx(styles.step, hi && styles.isHi, hi && s.status === 'now' && styles.isNow)} aria-current={s.status === 'now' ? 'step' : undefined}>
                <span className={styles.rail} aria-hidden="true"><span className={styles.node} /><span className={styles.line} /></span>
                <span className={styles.body}>
                  <span className={styles.time}>{s.time}{hi && <span className={styles.tag}>{s.status === 'now' ? '지금' : '다음'}</span>}</span>
                  <span className={styles.title}>{s.title}</span>
                  {s.host && <span className={styles.host}>{s.host}</span>}
                </span>
              </li>
              );
            })}
          </ol>
        </div>
      )}
    </section>
  );
}
