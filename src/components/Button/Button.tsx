import { forwardRef } from 'react';
import type { ButtonHTMLAttributes, MouseEvent, ReactNode } from 'react';
import styles from './Button.module.css';

/**
 * JOI Office 버튼 — Figma `Button` 컴포넌트와 1:1로 맞춘 코드예요.
 *
 * Figma 속성 → 코드 prop
 * - Type (Primary / Secondary / Ghost) → `variant` ('primary' | 'secondary' | 'ghost')
 *   HTML 버튼의 `type` 속성(submit 등)과 이름이 겹쳐서 `variant`로 불러요.
 * - Danger → `danger`
 * - Size (sm 32 · md 36 · lg 40 · xl 48) → `size`
 * - State: Hover·Pressed·Focus는 CSS가 알아서 처리하고, Disabled → `disabled`, Loading → `loading`
 * - Label → `children`
 * - Icon start / Icon end → `iconStart` / `iconEnd` (아이콘 요소를 그대로 넣어요)
 *
 * 쓰는 원칙 (Figma 설명과 같아요)
 * - 화면 하나에 Primary는 1개를 권장해요.
 * - Danger는 되돌릴 수 없는 동작(삭제·취소·중지)에만 써요. Danger + Primary는 확인 창의 최종 버튼에만 써요.
 * - Loading 중에는 문구를 "…하는 중"으로 바꿔 주세요. 예: <Button loading>기기 켜는 중</Button>
 */
export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  danger?: boolean;
  size?: ButtonSize;
  loading?: boolean;
  iconStart?: ReactNode;
  iconEnd?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    danger = false,
    size = 'md',
    loading = false,
    iconStart,
    iconEnd,
    disabled,
    type = 'button',
    className,
    children,
    onClick,
    ...rest
  },
  ref,
) {
  const classes = [styles.button, styles[variant], styles[size], danger && styles.danger, className]
    .filter(Boolean)
    .join(' ');

  // 로딩 중에는 클릭을 막되, 키보드 포커스는 유지해요(진행 상황을 화면 낭독기가 읽을 수 있게).
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (loading) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  return (
    <button
      ref={ref}
      type={type}
      className={classes}
      disabled={disabled}
      aria-disabled={loading || undefined}
      aria-busy={loading || undefined}
      data-loading={loading || undefined}
      onClick={handleClick}
      {...rest}
    >
      {loading ? (
        <span className={styles.icon} aria-hidden="true">
          <Spinner />
        </span>
      ) : (
        iconStart && (
          <span className={styles.icon} aria-hidden="true">
            {iconStart}
          </span>
        )
      )}
      <span className={styles.label}>{children}</span>
      {!loading && iconEnd && (
        <span className={styles.icon} aria-hidden="true">
          {iconEnd}
        </span>
      )}
    </button>
  );
});

/** Figma `Spinner`: 두께 2px 원, 바탕 원은 글자색 30%, 움직이는 호는 135°. 크기는 버튼 아이콘 크기를 따라요. */
function Spinner() {
  const r = 7;
  const circumference = 2 * Math.PI * r;
  const arc = (circumference * 135) / 360;
  return (
    <svg className={styles.spinner} viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r={r} stroke="currentColor" strokeWidth="2" opacity="0.3" />
      <circle
        cx="8"
        cy="8"
        r={r}
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray={`${arc} ${circumference}`}
        transform="rotate(-90 8 8)"
      />
    </svg>
  );
}
