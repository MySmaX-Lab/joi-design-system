import { forwardRef, useId, useState } from 'react';
import type { HTMLAttributes, KeyboardEvent } from 'react';
import { IconMinus, IconPlus } from '../../icons';
import styles from './Stepper.module.css';

/**
 * JOI Office 스테퍼 — Figma `Stepper`
 * 숫자를 한 칸씩 줄이고 늘려요(− 값 +). 반복 주기, 일수, 공조 온도처럼 범위가 정해진 숫자에 써요.
 *
 * Figma 속성 → 코드 prop
 * - Style → `appearance`: 'boxed' 테두리 칸(기본) · 'inline' 카드 너비를 채우는 줄(기기 카드 온도)
 * - State=Disabled → `disabled`
 * - Value(글자) → `value`·`defaultValue`(숫자) + `formatValue`(보이는 글자, 예: 24 → "24°C")
 * - 코드에만: `min`·`max`·`step`, 끝에 닿으면 그쪽 버튼만 막혀요
 *
 * 키보드(WAI-ARIA APG Spinbutton): 값에 Tab으로 들어와 ↑ 늘리기, ↓ 줄이기, Home 최솟값, End 최댓값.
 * − + 버튼은 Tab 순서에서 빠져 있어요(마우스·터치용).
 */
type StepperName =
  | { /** 무엇의 값인지 (예: "설정 온도"). 화면 낭독기가 읽어요. */ label: string; 'aria-labelledby'?: never }
  | { label?: never; /** 화면에 보이는 이름 요소의 id */ 'aria-labelledby': string };

export type StepperProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'onChange' | 'defaultValue' | 'children' | 'aria-labelledby'
> &
  StepperName & {
    value?: number;
    defaultValue?: number;
    onValueChange?: (value: number) => void;
    min?: number;
    max?: number;
    step?: number;
    /** 보이는 글자이자 화면 낭독기가 읽는 값. 기본은 숫자 그대로 */
    formatValue?: (value: number) => string;
    appearance?: 'boxed' | 'inline';
    disabled?: boolean;
    /** − 버튼 이름. 기본 "{label} 줄이기" */
    decrementLabel?: string;
    /** + 버튼 이름. 기본 "{label} 늘리기" */
    incrementLabel?: string;
  };

const decimals = (n: number) => (String(n).split('.')[1] ?? '').length;

export const Stepper = forwardRef<HTMLDivElement, StepperProps>(function Stepper(
  {
    value,
    defaultValue = 0,
    onValueChange,
    min = -Infinity,
    max = Infinity,
    step = 1,
    formatValue = String,
    appearance = 'boxed',
    disabled = false,
    label,
    'aria-labelledby': labelledBy,
    decrementLabel,
    incrementLabel,
    className,
    ...rest
  },
  ref,
) {
  const id = useId();
  const [inner, setInner] = useState(defaultValue);
  const isControlled = value !== undefined;
  const current = isControlled ? value : inner;
  const atMin = current <= min;
  const atMax = current >= max;
  const places = Math.max(decimals(step), decimals(current));

  const commit = (next: number) => {
    const clamped = Math.min(max, Math.max(min, Number(next.toFixed(places))));
    if (disabled || clamped === current) return;
    if (!isControlled) setInner(clamped);
    onValueChange?.(clamped);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, () => void> = {
      ArrowUp: () => commit(current + step),
      ArrowDown: () => commit(current - step),
      ...(Number.isFinite(min) && { Home: () => commit(min) }),
      ...(Number.isFinite(max) && { End: () => commit(max) }),
    };
    const run = keys[event.key];
    if (!run) return;
    event.preventDefault();
    run();
  };

  const name = label ?? '값';
  const text = formatValue(current);
  const iconSize = appearance === 'inline' ? 24 : 16;

  const button = (kind: 'dec' | 'inc') => {
    const blocked = disabled || (kind === 'dec' ? atMin : atMax);
    return (
      <button
        type="button"
        tabIndex={-1}
        className={styles.button}
        aria-label={kind === 'dec' ? decrementLabel ?? `${name} 줄이기` : incrementLabel ?? `${name} 늘리기`}
        aria-controls={id}
        aria-disabled={blocked || undefined}
        // 마우스로 눌러도 포커스가 값에 그대로 남아 ↑↓ 키를 이어 쓸 수 있게 해요
        onMouseDown={(event) => event.preventDefault()}
        onClick={() => !blocked && commit(kind === 'dec' ? current - step : current + step)}
      >
        <span className={styles.icon} aria-hidden="true">
          {kind === 'dec' ? <IconMinus size={iconSize} /> : <IconPlus size={iconSize} />}
        </span>
      </button>
    );
  };

  return (
    <div
      ref={ref}
      className={[styles.stepper, styles[appearance], disabled && styles.disabled, className].filter(Boolean).join(' ')}
      {...rest}
    >
      {button('dec')}
      <div
        id={id}
        role="spinbutton"
        tabIndex={disabled ? -1 : 0}
        className={styles.value}
        aria-label={label}
        aria-labelledby={labelledBy}
        aria-valuenow={current}
        aria-valuemin={Number.isFinite(min) ? min : undefined}
        aria-valuemax={Number.isFinite(max) ? max : undefined}
        aria-valuetext={text !== String(current) ? text : undefined}
        aria-disabled={disabled || undefined}
        onKeyDown={onKeyDown}
      >
        {text}
      </div>
      {button('inc')}
    </div>
  );
});
