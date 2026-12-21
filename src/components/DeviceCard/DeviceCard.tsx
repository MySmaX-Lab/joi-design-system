import type { HTMLAttributes, ReactNode } from 'react';
import { useId } from 'react';
import { Switch } from '../Switch';
import { Stepper } from '../Stepper';
import { cx } from '../../utils/cx';
import styles from './DeviceCard.module.css';

/**
 * 기기 카드 — Figma `Row/Device`
 * 공간 상세의 조명·디스플레이·공조 카드예요. 상태 글자는 '전원 상태 · 모드' 규칙을 따라요(예: '켜짐 · 60%').
 *
 * Figma 속성 → 코드 prop
 * - Type: ReadOnly · Brightness · Toggle · Temperature → `type`: 'readonly' | 'brightness' | 'toggle' | 'temperature'
 * - State: On · Off · Changing · Error → `state`: 'on' | 'off' | 'changing' | 'error'
 *   (Error = 기기 응답 없음: 빨간 아이콘 칸·상태 글자, 스위치는 꺼진 모양이지만 눌러서 다시 켤 수 있어요)
 * - 이름·아이콘·상태 글자 → `name` · `icon` · `status`
 * - 밝기 막대 → `brightness`(0~100) + `onBrightnessChange`
 * - − 온도 + → `temperature` + `onTemperatureChange` (+ `min`·`max`)
 * - 스위치 → `onPowerChange(켜기)`
 */
export type DeviceType = 'readonly' | 'brightness' | 'toggle' | 'temperature';
export type DeviceState = 'on' | 'off' | 'changing' | 'error';

export interface DeviceCardProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
  type: DeviceType;
  state: DeviceState;
  name: string;
  icon: ReactNode;
  /** '전원 상태 · 모드' (예: '켜짐 · 자동', '꺼짐', '켜는 중', '응답 없음') */
  status: string;
  onPowerChange?: (on: boolean) => void;
  brightness?: number;
  onBrightnessChange?: (value: number) => void;
  temperature?: number;
  onTemperatureChange?: (value: number) => void;
  min?: number;
  max?: number;
}

export function DeviceCard({
  type, state, name, icon, status,
  onPowerChange, brightness = 0, onBrightnessChange,
  temperature = 24, onTemperatureChange, min = 18, max = 30,
  className, ...rest
}: DeviceCardProps) {
  const nameId = useId();
  const on = state === 'on' || state === 'changing';
  const busy = state === 'changing';
  const controllable = type !== 'readonly';
  return (
    <article className={cx(styles.card, styles[state], !controllable && styles.readonly, className)} aria-labelledby={nameId} aria-busy={busy || undefined} {...rest}>
      <div className={styles.top}>
        <div className={styles.info}>
          <span className={styles.tile} aria-hidden="true">{icon}</span>
          <div className={styles.text}>
            <span id={nameId} className={styles.name}>{name}</span>
            <span className={styles.status} aria-live="polite">{status}</span>
          </div>
        </div>
        {controllable && (
          <Switch aria-labelledby={nameId} checked={on} disabled={busy} onCheckedChange={onPowerChange} />
        )}
      </div>
      {type === 'brightness' && (
        <input
          className={styles.range}
          type="range"
          min={0}
          max={100}
          step={10}
          value={brightness}
          disabled={state !== 'on'}
          aria-label={`${name} 밝기`}
          aria-valuetext={`${brightness}%`}
          style={{ ['--level' as string]: `${on ? brightness : 0}%` }}
          onChange={(e) => onBrightnessChange?.(Number(e.target.value))}
        />
      )}
      {type === 'temperature' && (
        <Stepper
          appearance="inline"
          label={`${name} 설정 온도`}
          value={temperature}
          min={min}
          max={max}
          formatValue={(v) => `${v}°C`}
          disabled={state !== 'on'}
          onValueChange={onTemperatureChange}
        />
      )}
    </article>
  );
}
