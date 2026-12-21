import type { HTMLAttributes } from 'react';
import { Avatar } from '../Avatar';
import type { AvatarTone } from '../Avatar';
import { cx } from '../../utils/cx';
import styles from './MemberRow.module.css';

/**
 * 멤버 목록 한 줄 — Figma `Row/Member`(전체) · `Row/MemberCompact`(요약)
 * 아바타 · 이름/아이디 · 역할 · 근무 공간 (+ 전체: 관리 공간 · 고용 형태). 줄을 누르면 상세가 열려요.
 *
 * Figma → 코드 prop
 * - Row/Member · Row/MemberCompact → `layout`: 'wide' · 'compact'
 * - 1~6 글자 → `name` · `username` · `memberRole` · `workspace` · `spaces` · `employment`
 * - 고른 줄 바탕(화면에서 덮어씀) → `selected`
 */
export interface MemberRowProps extends Omit<HTMLAttributes<HTMLElement>, 'onClick'> {
  layout?: 'wide' | 'compact';
  name: string;
  username: string;
  /** 역할 (예: '전체 관리자'). ARIA role과 헷갈리지 않게 이름을 바꿨어요 */
  memberRole: string;
  workspace: string;
  spaces?: string;
  employment?: string;
  avatarTone?: AvatarTone;
  selected?: boolean;
  onClick?: () => void;
}

export function MemberRow({ layout = 'wide', name, username, memberRole, workspace, spaces, employment, avatarTone = 'brand', selected = false, onClick, className, ...rest }: MemberRowProps) {
  const body = (
    <>
      <span className={styles.person}>
        <Avatar name={name} tone={avatarTone} size="md" decorative />
        <span className={styles.names}><span className={styles.name}>{name}</span><span className={styles.username}>{username}</span></span>
      </span>
      <span className={styles.text}>{memberRole}</span>
      <span className={styles.text}>{workspace}</span>
      {layout === 'wide' && <><span className={styles.text}>{spaces}</span><span className={styles.text}>{employment}</span></>}
    </>
  );
  const cls = cx(styles.row, styles[layout], selected && styles.selected, onClick && styles.clickable, className);
  return onClick
    ? <button type="button" className={cls} onClick={onClick} aria-current={selected || undefined} {...rest}>{body}</button>
    : <div className={cls} {...rest}>{body}</div>;
}
