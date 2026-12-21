import type { HTMLAttributes, ReactNode } from 'react';
import { Avatar } from '../Avatar';
import { cx } from '../../utils/cx';
import styles from './MenuOption.module.css';

/**
 * 펼침 메뉴 선택지 한 줄 — Figma `Row/MenuOption`
 * 사람은 아바타 · 이름 · 역할, 장소는 이름 · 오른쪽 상태 글자.
 *
 * Figma 속성 → 코드 prop
 * - Name · Detail · Meta (글자) → `name` · `detail` · `meta`
 * - Show avatar → `avatar` (true면 이름으로 아바타를 만들고, 요소를 주면 그대로 써요)
 * - Show detail · Show meta → 글자를 주면 보여요
 * - 고른 줄 바탕(화면에서 덮어쓰던 것) → `selected` (`aria-selected`, 연한 파랑 + 파란 이름)
 * - 고를 수 없는 줄(예약 불가: 회색 바탕 + 흐린 글자) → `disabled` (`aria-disabled`)
 * - Meta 글자색(예약 가능 초록 · 주소 입력 회색 · ✓ 파랑) → `metaTone`
 * 목록(`role="listbox"`) 안에서 `role="option"`으로 써요.
 */
export interface MenuOptionProps extends HTMLAttributes<HTMLDivElement> {
  name: string;
  detail?: string;
  meta?: string;
  avatar?: boolean | ReactNode;
  selected?: boolean;
  disabled?: boolean;
  /** 오른쪽 글자 색: success(예약 가능) · neutral(주소 입력) · brand(✓). 기본 success */
  metaTone?: 'success' | 'neutral' | 'brand';
}

export function MenuOption({ name, detail, meta, avatar = false, selected = false, disabled = false, metaTone = 'success', className, ...rest }: MenuOptionProps) {
  return (
    <div role="option" aria-selected={selected} aria-disabled={disabled || undefined} tabIndex={-1} className={cx(styles.option, selected && styles.selected, disabled && styles.disabled, className)} {...rest}>
      {avatar === true ? <Avatar name={name} size="sm" decorative /> : avatar || null}
      <span className={styles.text}>
        <span className={styles.name}>{name}</span>
        {detail && <span className={styles.detail}>{detail}</span>}
      </span>
      {meta && <span className={cx(styles.meta, styles[metaTone])}>{meta}</span>}
    </div>
  );
}
