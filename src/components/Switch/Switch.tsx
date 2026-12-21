import { forwardRef, useState } from 'react';
import type { ButtonHTMLAttributes, MouseEvent } from 'react';
import styles from './Switch.module.css';

/**
 * JOI Office 스위치 — Figma `Switch`
 * 바로 적용되는 설정을 켜고 끌 때 써요. 저장 버튼을 눌러야 반영되는 선택은 체크박스를 써요.
 *
 * Figma 속성 → 코드 prop
 * - Checked → `checked`(제어) 또는 `defaultChecked`(비제어) + `onCheckedChange(checked)`
 * - Size → `size`: 'md' 36×20(기본) · 'sm' 28×16
 * - State: Hover·Focus는 CSS가 처리, Disabled → `disabled`
 *
 * 스위치는 무엇을 켜고 끄는지 이름이 꼭 필요해요. 옆 문구의 id를 `aria-labelledby`로 연결하거나 `aria-label`을 주세요.
 */
export interface SwitchProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  size?: 'md' | 'sm';
}

export const Switch = forwardRef<HTMLButtonElement, SwitchProps>(function Switch(
  { checked, defaultChecked = false, onCheckedChange, size = 'md', disabled, className, onClick, ...rest },
  ref,
) {
  const [inner, setInner] = useState(defaultChecked);
  const isControlled = checked !== undefined;
  const on = isControlled ? checked : inner;

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (!isControlled) setInner(!on);
    onCheckedChange?.(!on);
  };

  return (
    <button
      ref={ref}
      type="button"
      role="switch"
      aria-checked={on}
      data-state={on ? 'on' : 'off'}
      disabled={disabled}
      className={[styles.switch, styles[size], className].filter(Boolean).join(' ')}
      onClick={handleClick}
      {...rest}
    >
      <span className={styles.thumb} aria-hidden="true" />
    </button>
  );
});
