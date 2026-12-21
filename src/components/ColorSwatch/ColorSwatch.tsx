import type { ButtonHTMLAttributes, KeyboardEvent } from 'react';
import { cx } from '../../utils/cx';
import styles from './ColorSwatch.module.css';

/**
 * 일정 색 고르기 칸 — Figma `ColorSwatch` (28 원)
 * 묶음은 `role="radiogroup"` + 이름으로 감싸요. 칸마다 `role="radio"`라 고른 칸을 낭독기가 알아요.
 *
 * Figma 속성 → 코드 prop
 * - Selected → `selected` (✓ 표시)
 * - 바탕 색(팔레트) → `color` · 이름 `colorName`
 */
export interface ColorSwatchProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  color: string;
  colorName: string;
  selected?: boolean;
}

export function ColorSwatch({ color, colorName, selected = false, className, style, type = 'button', ...rest }: ColorSwatchProps) {
  return (
    <button type={type} role="radio" aria-checked={selected} aria-label={colorName} tabIndex={selected ? 0 : -1}
      className={cx(styles.swatch, selected && styles.selected, className)} style={{ background: color, ...style }} {...rest}>
      {selected && <span aria-hidden="true">✓</span>}
    </button>
  );
}

export interface SwatchColor { value: string; color: string; name: string }
export interface ColorSwatchGroupProps { colors: SwatchColor[]; value: string; onChange: (value: string) => void; 'aria-label'?: string; className?: string }

/** 색 고르기 묶음 — WAI-ARIA APG 라디오 묶음처럼 ←→↑↓로 옮기며 바로 골라요 */
export function ColorSwatchGroup({ colors, value, onChange, className, ...rest }: ColorSwatchGroupProps) {
  const move = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const i = colors.findIndex((c) => c.value === value);
    const next = colors[(i + step + colors.length) % colors.length];
    onChange(next.value);
    (e.currentTarget.querySelector(`[data-value="${CSS.escape(next.value)}"]`) as HTMLElement | null)?.focus();
  };
  return (
    // oxlint-disable-next-line jsx-a11y/interactive-supports-focus -- 포커스는 안쪽 radio가 받고, 화살표는 여기서 처리해요
    <div role="radiogroup" className={cx(styles.group, className)} onKeyDown={move} {...rest}>
      {colors.map((c) => <ColorSwatch key={c.value} data-value={c.value} color={c.color} colorName={c.name} selected={c.value === value} onClick={() => onChange(c.value)} />)}
    </div>
  );
}
