import type { HTMLAttributes, ReactNode } from 'react';
import { IconClose, IconPlus } from '../../icons';
import { cx } from '../../utils/cx';
import styles from './InputChip.module.css';

/**
 * 넣은 값 칩 — Figma `InputChip`
 * 참석자·태그처럼 넣은 값을 보여 주는 둥근 칩. 지울 수 있으면 오른쪽에 × 버튼이 붙어요.
 * Add 톤은 '+ 추가' 버튼 칩이에요(점선 테두리).
 *
 * Figma 속성 → 코드 prop
 * - Label · Detail · Show detail → `children` · `detail`(주면 보여요)
 * - Tone: Brand · Neutral · Add → `tone` ('add'는 `onClick`으로 동작)
 * - Removable → `onRemove`(주면 × 버튼), `removeLabel`로 버튼 이름
 * - State: Hover · Focus → CSS, Disabled → `disabled`
 */
export interface InputChipProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  children: ReactNode;
  tone?: 'brand' | 'neutral' | 'add';
  detail?: ReactNode;
  onRemove?: () => void;
  /** × 버튼 이름. 기본: '{children} 빼기' */
  removeLabel?: string;
  disabled?: boolean;
}

export function InputChip({ children, tone = 'brand', detail, onRemove, removeLabel, disabled = false, className, onClick, ...rest }: InputChipProps) {
  const cls = cx(styles.chip, styles[tone], onRemove && styles.removable, disabled && styles.disabled, className);
  const body = (
    <>
      {tone === 'add' && <IconPlus size={14} />}
      <span className={styles.label}>{children}</span>
      {detail && <span className={styles.detail}>{detail}</span>}
    </>
  );
  if (tone === 'add') {
    return <button type="button" className={cls} disabled={disabled} onClick={onClick} {...rest}>{body}</button>;
  }
  return (
    <span className={cls} {...rest}>
      {body}
      {onRemove && (
        <button type="button" className={styles.remove} onClick={onRemove} disabled={disabled}
          aria-label={removeLabel ?? `${typeof children === 'string' ? children : ''} 빼기`.trim()}>
          <IconClose size={12} />
        </button>
      )}
    </span>
  );
}
