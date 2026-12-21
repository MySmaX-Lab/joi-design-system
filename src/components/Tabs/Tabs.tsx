import { useId, useRef } from 'react';
import type { HTMLAttributes, KeyboardEvent } from 'react';
import { CountBadge } from '../CountBadge';
import { cx } from '../../utils/cx';
import styles from './Tabs.module.css';

/**
 * 탭 묶음 — Figma `TabList` + `Tab`
 * Underline: 카드 안에서 내용을 바꾸는 밑줄 탭. Pill: 관리자 메뉴처럼 화면 구역을 바꾸는 탭.
 * 키보드(WAI-ARIA APG Tabs, 자동 활성화): Tab으로 고른 탭에 들어와 ←→로 옮기면 바로 바뀌어요. Home · End.
 *
 * Figma 속성 → 코드 prop
 * - TabList Type · Tab Type (Underline · Pill) → `variant`
 * - TabList Items (2 · 3 · 4) + 안쪽 Tab 1~4 → `items` 배열 (개수 제한 없음)
 * - Tab Selected → `value` (고른 탭 key 하나)
 * - Tab Label · Show count + Count → `items[].label` · `items[].count`
 * - Tab State: Hover · Focus → CSS, Disabled → `items[].disabled`
 * 탭 내용(tabpanel)은 `tabPanelProps(id, key)`로 연결해요.
 */
export interface TabItem { key: string; label: string; count?: number; disabled?: boolean }
export interface TabsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  items: TabItem[];
  value: string;
  onChange: (key: string) => void;
  variant?: 'underline' | 'pill';
  /** 탭 묶음 이름 (낭독기). 보이는 제목이 있으면 aria-labelledby를 써요 */
  'aria-label'?: string;
  /** 탭·패널 id 앞부분. tabPanelProps에도 같은 값을 써요 */
  idBase?: string;
}

export const tabPanelProps = (idBase: string, key: string) => ({ id: `${idBase}-panel-${key}`, role: 'tabpanel' as const, 'aria-labelledby': `${idBase}-tab-${key}`, tabIndex: 0 });

export function Tabs({ items, value, onChange, variant = 'underline', idBase, className, ...rest }: TabsProps) {
  const auto = useId();
  const base = idBase ?? auto;
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const enabled = items.filter((t) => !t.disabled);
  const move = (e: KeyboardEvent, key: string) => {
    const i = enabled.findIndex((t) => t.key === key);
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: enabled.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const next = enabled[(to + enabled.length) % enabled.length];
    onChange(next.key);
    refs.current[next.key]?.focus();
  };
  return (
    <div role="tablist" className={cx(styles.list, styles[variant], className)} {...rest}>
      {items.map((t) => {
        const sel = t.key === value;
        return (
          <button key={t.key} ref={(el) => { refs.current[t.key] = el; }} type="button" role="tab" id={`${base}-tab-${t.key}`}
            aria-selected={sel} aria-controls={`${base}-panel-${t.key}`} tabIndex={sel ? 0 : -1} disabled={t.disabled}
            className={cx(styles.tab, sel && styles.selected)} onClick={() => onChange(t.key)} onKeyDown={(e) => move(e, t.key)}>
            <span className={styles.label}>{t.label}</span>
            {t.count !== undefined && <CountBadge count={t.count} tone={sel ? 'brand' : 'neutral'} aria-hidden="true" />}
          </button>
        );
      })}
    </div>
  );
}
