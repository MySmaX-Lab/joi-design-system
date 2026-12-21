import type { HTMLAttributes } from 'react';
import { Button } from '../Button';
import { IconSnowflake, IconSun } from '../../icons';
import { cx } from '../../utils/cx';
import styles from './FeedbackPrompt.module.css';

/**
 * 온도 의견 배너 — Figma `Card/FeedbackPrompt`
 * 테두리 없는 회색 바탕. 왼쪽 제목·설명, 오른쪽 '춥다'·'덥다' 보조 버튼이에요.
 *
 * Figma 속성 → 코드 prop
 * - Title · Description (글자) → `title` · `description`
 * - 두 버튼 → `onSelect('cold' | 'hot')`, 보내는 중에는 `disabled`
 */
export type FeedbackChoice = 'cold' | 'hot';
export interface FeedbackPromptProps extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'onSelect'> {
  title?: string;
  description?: string;
  onSelect?: (choice: FeedbackChoice) => void;
  disabled?: boolean;
}

export function FeedbackPrompt({
  title = '온도가 불편한가요?',
  description = '의견은 담당자에게 전달되어 처리됩니다.',
  onSelect,
  disabled,
  className,
  ...rest
}: FeedbackPromptProps) {
  return (
    <section className={cx(styles.prompt, className)} aria-label={title} {...rest}>
      <div className={styles.text}>
        <p className={styles.title}>{title}</p>
        <p className={styles.desc}>{description}</p>
      </div>
      <div className={styles.actions}>
        <Button variant="secondary" size="md" iconStart={<IconSnowflake />} disabled={disabled} onClick={() => onSelect?.('cold')}>
          춥다
        </Button>
        <Button variant="secondary" size="md" iconStart={<IconSun />} disabled={disabled} onClick={() => onSelect?.('hot')}>
          덥다
        </Button>
      </div>
    </section>
  );
}
