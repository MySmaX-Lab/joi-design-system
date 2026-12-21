import type { CSSProperties } from 'react';
import { IconChevronDown } from '../../icons';
import { MenuOption } from '../MenuOption';
import { cx } from '../../utils/cx';
import { useSelectOnly } from '../../utils/useSelectOnly';
import styles from './InlineSelect.module.css';

/**
 * 글자형 선택 칸 — Figma `InlineSelect` + 펼친 목록(`Row/MenuOption` 줄)
 * 테두리 없는 선택 칸(장소 선택 ⌄, 반복 안 함 ⌄). 고르기 전에는 파란 굵은 글자, 고른 뒤에는 기본 글자색.
 * 누르면 아래에 JOI 모양 목록이 펼쳐져요(새 일정 3-1 반복 목록, 6-2 장소 목록).
 * 키보드는 WAI-ARIA APG 'Select-Only Combobox'를 따라요(Select와 같은 동작).
 * 이름은 `aria-label`이나 보이는 라벨의 id(`labelledBy`)로 주세요.
 *
 * Figma 속성 → 코드 prop
 * - Text → `placeholder`(고르기 전 글자) / 고른 옵션 글자
 * - Value: Empty · Filled → `value`가 ''이면 Empty
 * - State: Hover · Focus → CSS, Disabled → `disabled`
 * - 목록 줄(Row/MenuOption): Name · Detail · Meta → `options[].label` · `detail` · `meta`
 *   (예약 불가처럼 막힌 줄 → `disabled`, 고른 줄은 연한 파랑 + ✓)
 * - 목록 안 구분선(외부 장소 위 선) → `groups` 묶음 사이
 */
export interface InlineSelectOption {
  value: string;
  label: string;
  detail?: string;
  /** 오른쪽 작은 글자(예약 가능 · 주소 입력) */
  meta?: string;
  metaTone?: 'success' | 'neutral';
  disabled?: boolean;
}
export interface InlineSelectProps {
  /** 한 묶음 목록. 구분선으로 나눈 목록이면 `groups` */
  options?: InlineSelectOption[];
  groups?: InlineSelectOption[][];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  'aria-label'?: string;
  /** 보이는 라벨의 id (aria-labelledby) */
  labelledBy?: string;
  /** 펼친 목록 너비(px). 기본은 내용에 맞춰 220px 이상 */
  listWidth?: number;
  id?: string;
  className?: string;
}

export function InlineSelect({ options, groups, value, onChange, placeholder = '선택', disabled = false, labelledBy, listWidth, id, className, ...rest }: InlineSelectProps) {
  const all = groups ?? [options ?? []];
  const flat = all.flat();
  const enabled = flat.filter((o) => !o.disabled).map((o) => o.value);
  const { open, active, setActive, boxRef, optId, listId, pick, toggle, onKeyDown } = useSelectOnly({ values: enabled, value: value || null, onChange, disabled });
  const selected = flat.find((o) => o.value === value);
  const empty = !selected;
  const listStyle: CSSProperties | undefined = listWidth ? { inlineSize: listWidth } : undefined;

  return (
    <div ref={boxRef} className={cx(styles.box, className)}>
      <div id={id} role="combobox" tabIndex={disabled ? -1 : 0} aria-haspopup="listbox" aria-expanded={open} aria-controls={listId}
        aria-labelledby={labelledBy} aria-label={labelledBy ? undefined : rest['aria-label']}
        aria-activedescendant={open && active ? optId(active) : undefined} aria-disabled={disabled || undefined}
        className={cx(styles.wrap, empty && styles.empty, open && styles.open, disabled && styles.disabled)}
        onClick={toggle} onKeyDown={onKeyDown}>
        <span className={styles.text}>{selected ? selected.label : placeholder}</span>
        <IconChevronDown size={14} className={styles.chevron} />
      </div>
      {open && (
        <div id={listId} role="listbox" aria-labelledby={labelledBy} aria-label={labelledBy ? undefined : rest['aria-label']} className={styles.list} style={listStyle} tabIndex={-1}>
          {all.map((g, gi) => (
            <div key={gi} role="group" className={styles.group}>
              {g.map((o) => {
                const sel = o.value === value;
                return (
                  <MenuOption key={o.value} id={optId(o.value)} name={o.label} detail={o.detail}
                    meta={o.meta ?? (sel ? '✓' : undefined)} metaTone={o.meta ? o.metaTone : 'brand'}
                    selected={sel} disabled={o.disabled} className={cx(o.value === active && styles.active)}
                    onMouseDown={(e) => e.preventDefault()} onMouseEnter={() => !o.disabled && setActive(o.value)}
                    onClick={() => !o.disabled && pick(o.value)} />
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
