import { useEffect, useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';

/**
 * 고르기 전용 펼침 목록(WAI-ARIA APG 'Select-Only Combobox')의 공통 동작.
 * Select · InlineSelect가 함께 써요.
 * - ↓·↑·Enter·Space로 열고, ↑↓·Home·End로 옮기고, Enter·Space로 고르고, Esc로 닫고, Tab은 지금 옵션을 고르고 나가요.
 * - 지금 옵션은 aria-activedescendant로 알려요(포커스는 계속 combobox에 있어요).
 * - 목록 바깥을 누르면 닫혀요.
 *
 * `values`에는 고를 수 있는(막히지 않은) 옵션 값을 보이는 순서대로 줘요.
 */
export function useSelectOnly({ values, value, onChange, disabled = false }: {
  values: string[];
  value: string | null;
  onChange: (value: string) => void;
  disabled?: boolean;
}) {
  const base = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const optId = (v: string) => `${base}-opt-${v}`;
  const listId = `${base}-list`;

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => { if (!boxRef.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);
  useEffect(() => { if (open && active) document.getElementById(optId(active))?.scrollIntoView({ block: 'nearest' }); });

  const first = values[0] ?? null;
  const show = (to?: string | null) => {
    setOpen(true);
    setActive(to ?? (value && values.includes(value) ? value : first));
  };
  const pick = (v: string) => { onChange(v); setOpen(false); };
  const step = (d: number) => {
    const i = values.indexOf(active ?? '');
    setActive(values[Math.min(values.length - 1, Math.max(0, i + d))] ?? null);
  };
  const toggle = () => { if (!disabled) { if (open) setOpen(false); else show(); } };
  const onKeyDown = (e: KeyboardEvent) => {
    if (disabled) return;
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); show(e.key === 'ArrowUp' ? first : undefined); }
      return;
    }
    if (e.key === 'ArrowDown') { e.preventDefault(); step(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); if (e.altKey && active) pick(active); else step(-1); }
    else if (e.key === 'Home') { e.preventDefault(); setActive(first); }
    else if (e.key === 'End') { e.preventDefault(); setActive(values[values.length - 1] ?? null); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (active) pick(active); }
    else if (e.key === 'Escape') { e.preventDefault(); setOpen(false); }
    else if (e.key === 'Tab') { if (active) onChange(active); setOpen(false); }
  };

  return { base, open, setOpen, active, setActive, boxRef, optId, listId, show, pick, toggle, onKeyDown };
}
