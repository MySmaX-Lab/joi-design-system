import { createRoot } from 'react-dom/client';
import { useState } from 'react';
import type React from 'react';
import 'pretendard/dist/web/static/pretendard.css';
import { Space1 } from './sections/Space1';
import { Space2 } from './sections/Space2';
import { Inputs } from './sections/Inputs';
import { Group5 } from './sections/Group5';
import { SpaceScreen } from './screens/SpaceScreen';
import '../src/tokens/tokens.css';
import { Button, IconButton, Badge, CountBadge, Switch, Stepper, IconPlus, IconChevronRight, IconClose, IconBell, IconSettings } from '../src';
import type { ButtonSize, ButtonVariant, BadgeTone } from '../src';

const row = { display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' as const };
const cell = { padding: 8 };
const h2 = { font: 'var(--font-heading-section)', margin: '24px 0 4px', color: 'var(--text-neutral-primary)' };

const variants: ButtonVariant[] = ['primary', 'secondary', 'ghost'];
const states = ['Default', 'Hover', 'Pressed', 'Focus', 'Disabled', 'Loading'] as const;
const sizes: ButtonSize[] = ['sm', 'md', 'lg', 'xl'];
const tones: BadgeTone[] = ['brand', 'success', 'warning', 'danger', 'neutral'];
const ibStates = ['Default', 'Hover', 'Pressed', 'Focus', 'Disabled'] as const;

function LiveSwitch() {
  const [on, setOn] = useState(true);
  return (
    <label style={{ display: 'inline-flex', gap: 8, alignItems: 'center', font: 'var(--font-body-md-regular)' }}>
      <Switch id="live-switch" checked={on} onCheckedChange={setOn} aria-label="조명" /> 조명 {on ? '켜짐' : '꺼짐'}
    </label>
  );
}

function App() {
  return (
    <div style={{ padding: 24, background: 'var(--background-neutral-canvas)', display: 'flex', flexDirection: 'column', gap: 12 }}>
      <h2 style={h2}>Button</h2>
      {variants.flatMap((v) => [false, true].map((d) => (
        <div key={v + d} style={row}>
          {states.map((s) => (
            <div key={s} style={cell}>
              <Button id={`b-${v}-${d}-md-${s}`} variant={v} danger={d} disabled={s === 'Disabled'} loading={s === 'Loading'}>버튼</Button>
            </div>
          ))}
        </div>
      )))}
      {variants.map((v) => (
        <div key={v} style={row}>
          {sizes.map((z) => (<div key={z} style={cell}><Button id={`s-${v}-${z}`} variant={v} size={z}>버튼</Button></div>))}
        </div>
      ))}
      <div style={{ ...row, padding: 8 }}>
        <Button id="ex-icon" iconStart={<IconPlus />}>새 요청</Button>
        <Button id="ex-icon-end" variant="secondary" iconEnd={<IconChevronRight />}>전체 일정</Button>
        <Button id="ex-meeting" loading>기기 켜는 중</Button>
        <Button id="ex-xl" size="xl" iconStart={<IconPlus />}>회의 시작</Button>
      </div>

      <h2 style={h2}>Badge · CountBadge</h2>
      {(['md', 'sm'] as const).map((z) => (
        <div key={z} style={row}>
          {tones.map((t) => (<div key={t} style={cell}><Badge id={`badge-${t}-${z}`} tone={t} size={z}>상태</Badge></div>))}
          {(['brand', 'neutral', 'danger'] as const).map((t) => (<div key={t} style={cell}><CountBadge id={`count-${t}-${z}`} tone={t} size={z} count={3} /></div>))}
        </div>
      ))}
      <div style={{ ...row, padding: 8 }}>
        <Badge tone="success">사람 있음</Badge><Badge tone="warning">처리 중</Badge><Badge tone="neutral" dot={false}>비어 있음</Badge><CountBadge count={128} tone="danger" />
      </div>

      <h2 style={h2}>Switch</h2>
      {([false, true] as const).map((c) => (['md', 'sm'] as const).map((z) => (
        <div key={`${c}${z}`} style={row}>
          {(['Default', 'Hover', 'Focus', 'Disabled'] as const).map((s) => (
            <div key={s} style={cell}><Switch id={`sw-${c}-${z}-${s}`} size={z} defaultChecked={c} disabled={s === 'Disabled'} aria-label="예시" /></div>
          ))}
        </div>
      )))}
      <div style={{ ...row, padding: 8 }}><LiveSwitch /></div>

      <h2 style={h2}>IconButton</h2>
      {(['ghost', 'secondary', 'primary'] as const).flatMap((v) => (['square', 'round'] as const).map((sh) => (
        <div key={v + sh} style={row}>
          {ibStates.map((s) => (
            <div key={s} style={cell}><IconButton id={`ib-${v}-${sh}-md-${s}`} variant={v} shape={sh} icon={<IconClose />} label="닫기" disabled={s === 'Disabled'} /></div>
          ))}
        </div>
      )))}
      <div style={row}>
        {(['sm', 'md', 'lg', 'xl'] as const).map((z) => (<div key={z} style={cell}><IconButton id={`ibs-${z}`} size={z} icon={<IconClose />} label="닫기" /></div>))}
        <div style={cell}><IconButton id="ib-badge" shape="round" variant="secondary" icon={<IconBell />} label="알림" badge={2} /></div>
        <div style={cell}><IconButton shape="round" variant="secondary" icon={<IconSettings />} label="설정" /></div>
      </div>
    </div>
  );
}

function StepperSection() {
  const [temp, setTemp] = useState(24);
  const cellS: React.CSSProperties = { padding: 16, display: 'inline-block', verticalAlign: 'top' };
  return (
    <section style={{ padding: 24 }}>
      <h2 style={{ font: 'var(--font-heading-section)' }}>Stepper</h2>
      <div>
        <div style={cellS}><Stepper id="step-boxed-default" label="반복 주기" defaultValue={2} min={1} max={99} /></div>
        <div style={cellS}><Stepper id="step-boxed-disabled" label="반복 주기" defaultValue={2} min={1} max={99} disabled /></div>
        <div style={cellS}><Stepper id="step-boxed-wide" label="보관 기간" defaultValue={1} min={0} max={30} formatValue={(v) => `${v}일`} style={{ width: 178 }} /></div>
        <div style={cellS}><Stepper id="step-boxed-min" label="반복 주기" defaultValue={1} min={1} max={99} /></div>
      </div>
      <div style={{ width: 204, padding: 16 }}><Stepper id="step-inline-default" appearance="inline" label="설정 온도" value={temp} onValueChange={setTemp} min={18} max={30} formatValue={(v) => `${v}°C`} /></div>
      <div style={{ width: 204, padding: 16 }}><Stepper id="step-inline-cmp-default" appearance="inline" label="값" defaultValue={2} /></div>
      <div style={{ width: 204, padding: 16 }}><Stepper id="step-inline-cmp-disabled" appearance="inline" label="값" defaultValue={2} disabled /></div>
      <div style={{ width: 204, padding: 16 }}><Stepper id="step-inline-disabled" appearance="inline" label="설정 온도" value={24} min={18} max={30} formatValue={(v) => `${v}°C`} disabled /></div>
    </section>
  );
}

const screen = new URLSearchParams(location.search).get('screen');
if (screen) document.body.style.margin = '0';
createRoot(document.getElementById('root')!).render(
  screen === 'space' ? <SpaceScreen initial={new URLSearchParams(location.search).get('id') ?? '108'} /> : <><App /><StepperSection /><Space1 /><Space2 /><Inputs /><Group5 /></>,
);
