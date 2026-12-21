import { IconChevronDown } from '../../icons';
import { cx } from '../../utils/cx';
import { useSelectOnly } from '../../utils/useSelectOnly';
import styles from './Select.module.css';

/**
 * 선택 칸 (드롭다운) — Figma `Input`(오른쪽 ⌄) + `listbox` 팝오버
 * 문제 알리기의 공간·유형처럼 목록에서 하나를 고를 때. 층처럼 묶음 제목이 있으면 `groups`로 줘요.
 * 키보드(WAI-ARIA APG 'Select-Only Combobox'): ↓·Enter·Space로 열고, ↑↓·Home·End로 옮기고, Enter로 고르고, Esc로 닫아요.
 * 낭독기는 aria-activedescendant로 지금 옵션을 읽어요.
 *
 * Figma → 코드 prop
 * - Input Size(lg · xl) → `size`, Text(안내) → `placeholder`
 * - listbox 묶음 제목(3층 …) → `groups[].label`, 옵션 → `groups[].options` 또는 `options`
 * - 고른 옵션(연한 파랑 + ✓) → `value`
 */
export interface SelectOption { value: string; label: string; disabled?: boolean }
export interface SelectGroup { label: string; options: SelectOption[] }
export interface SelectProps {
  value: string | null;
  onChange: (value: string) => void;
  options?: SelectOption[];
  groups?: SelectGroup[];
  placeholder?: string;
  size?: 'lg' | 'xl';
  /** 보이는 라벨의 id (aria-labelledby) */
  labelledBy?: string;
  'aria-label'?: string;
  invalid?: boolean;
  disabled?: boolean;
  id?: string;
  className?: string;
}

export function Select({ value, onChange, options, groups, placeholder = '선택해 주세요', size = 'xl', labelledBy, invalid = false, disabled = false, id, className, ...rest }: SelectProps) {
  const all: (SelectGroup)[] = groups ?? [{ label: '', options: options ?? [] }];
  const flat = all.flatMap((g) => g.options).filter((o) => !o.disabled);
  const { base, open, active, setActive, boxRef, optId, listId, pick, toggle, onKeyDown: onKey } = useSelectOnly({ values: flat.map((o) => o.value), value, onChange, disabled });
  const selected = flat.find((o) => o.value === value);

  return (
    <div ref={boxRef} className={cx(styles.box, className)}>
      <div id={id} role="combobox" tabIndex={disabled ? -1 : 0} aria-haspopup="listbox" aria-expanded={open} aria-controls={listId}
        aria-labelledby={labelledBy} aria-activedescendant={open && active ? optId(active) : undefined} aria-invalid={invalid || undefined} aria-disabled={disabled || undefined}
        className={cx(styles.trigger, styles[size], open && styles.open, invalid && styles.invalid, disabled && styles.disabled)}
        onClick={toggle} onKeyDown={onKey} {...rest}>
        <span className={cx(styles.value, !selected && styles.placeholder)}>{selected ? selected.label : placeholder}</span>
        <IconChevronDown className={styles.chevron} />
      </div>
      {open && (
        <div id={listId} role="listbox" aria-labelledby={labelledBy} aria-label={labelledBy ? undefined : rest['aria-label']} className={styles.list} tabIndex={-1}>
          {all.map((g) => {
            const items = g.options.map((o) => {
              const sel = o.value === value;
              return (
                // oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/interactive-supports-focus -- 키보드는 combobox가 aria-activedescendant로 맡아요 (APG)
                <div key={o.value} id={optId(o.value)} role="option" aria-selected={sel} aria-disabled={o.disabled || undefined}
                  className={cx(styles.option, sel && styles.selected, o.value === active && styles.active, o.disabled && styles.optDisabled)}
                  onMouseDown={(e) => e.preventDefault()} onMouseEnter={() => !o.disabled && setActive(o.value)} onClick={() => !o.disabled && pick(o.value)}>
                  <span className={styles.optLabel}>{o.label}</span>
                  {sel && <span className={styles.check} aria-hidden="true">✓</span>}
                </div>
              );
            });
            if (!g.label) return items;
            const gid = `${base}-g-${g.label}`;
            return (
              <div key={g.label} role="group" aria-labelledby={gid}>
                <div id={gid} role="presentation" className={styles.groupLabel}>{g.label}</div>
                {items}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
