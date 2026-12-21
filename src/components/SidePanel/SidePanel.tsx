import { useEffect, useId, useRef } from 'react';
import type { HTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import { PanelHeader } from '../PanelHeader';
import { cx } from '../../utils/cx';
import styles from './SidePanel.module.css';

/**
 * 오른쪽 패널 — 화면의 `Container`(어두운 막) + `Dialog`(420) 틀
 * 문제 알리기, 요청 내역처럼 화면 위에 오른쪽에서 열리는 창이에요. WAI-ARIA APG 'Dialog (Modal)'처럼
 * 열리면 첫 입력 칸으로 포커스가 가고, Tab은 창 안에서만 돌고, Esc나 바깥을 누르면 닫히고, 닫히면 연 버튼으로 돌아가요.
 */
export interface SidePanelProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  open: boolean;
  title: string;
  onClose: () => void;
  /** 아래에 붙는 버튼 줄 */
  footer?: ReactNode;
  children: ReactNode;
}

const FOCUSABLE = 'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function SidePanel({ open, title, onClose, footer, children, className, ...rest }: SidePanelProps) {
  const titleId = useId();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const back = document.activeElement as HTMLElement | null;
    const first = ref.current?.querySelectorAll<HTMLElement>(FOCUSABLE);
    (first && (first[1] ?? first[0]))?.focus();
    return () => back?.focus();
  }, [open]);
  if (!open) return null;
  const trap = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && !e.defaultPrevented) { onClose(); return; }
    if (e.key !== 'Tab') return;
    const els = Array.from(ref.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []);
    if (!els.length) return;
    const [f, l] = [els[0], els[els.length - 1]];
    if (e.shiftKey && document.activeElement === f) { e.preventDefault(); l.focus(); }
    else if (!e.shiftKey && document.activeElement === l) { e.preventDefault(); f.focus(); }
  };
  return (
    // oxlint-disable-next-line jsx-a11y/no-static-element-interactions -- 바깥(막) 누르면 닫기. 키보드는 Esc로 같은 동작을 해요
    <div className={styles.scrim} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- 포커스 가두기·Esc 처리 (APG Dialog) */}
      <div ref={ref} role="dialog" aria-modal="true" aria-labelledby={titleId} className={cx(styles.panel, className)} onKeyDown={trap} {...rest}>
        <PanelHeader title={title} titleId={titleId} onClose={onClose} />
        <div className={styles.body}>{children}</div>
        {footer && <div className={styles.footer}>{footer}</div>}
      </div>
    </div>
  );
}
