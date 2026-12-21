import { useState } from 'react';
import {
  Checkbox, Radio, RadioCard, Input, Textarea, Tabs, tabPanelProps, SegmentedControl, FilterChip, InputChip, DayToggle,
  InlineSelect, TitleInput, GhostInput, IconCalendar, IconChevronDown,
} from '../../src';
import type { InputSize } from '../../src';
import type { ReactNode } from 'react';

const W = ({ id, children }: { id: string; children: ReactNode }) => <div id={id} style={{ display: 'inline-flex', flexDirection: 'column' }}>{children}</div>;

const tabs = [{ key: 'all', label: '전체' }, { key: 'doing', label: '진행 중' }, { key: 'done', label: '완료' }, { key: 'kept', label: '보관' }];
const opts = (n: number) => Array.from({ length: n }, (_, i) => ({ value: String(i + 1), label: `옵션 ${i + 1}` }));
const row = { display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' } as const;

// 새 일정 6-2 장소 목록 · 3-1 반복 목록과 같은 내용
const places = [
  [{ value: '316', label: '316호 사무실', meta: '예약 가능' }, { value: '317', label: '317호 회의실', meta: '예약 가능' }, { value: '108', label: '108호 회의실', meta: '예약 불가', disabled: true }],
  [{ value: 'out', label: '외부 장소', meta: '주소 입력', metaTone: 'neutral' as const }, { value: 'video', label: '화상회의', meta: '링크 입력', metaTone: 'neutral' as const }],
];
const repeats = [{ value: 'none', label: '반복 안 함' }, { value: 'day', label: '매일' }, { value: 'weekday', label: '평일 매일 (월–금)' }, { value: 'sat', label: '매주 토요일' }];

export function Inputs() {
  const [tab, setTab] = useState('all');
  const [seg, setSeg] = useState('1');
  const [days, setDays] = useState<string[]>(['화']);
  const [sel, setSel] = useState('');
  const [rep, setRep] = useState('none');
  return (
    <section style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 24 }}>
      <h2 style={{ font: 'var(--font-heading-section)' }}>입력·선택</h2>
      <div style={row}>
        <W id="cb-off"><Checkbox label="체크박스" /></W><W id="cb-off-dis"><Checkbox label="체크박스" disabled /></W>
        <W id="cb-on"><Checkbox label="체크박스" defaultChecked /></W><W id="cb-on-dis"><Checkbox label="체크박스" defaultChecked disabled /></W>
        <W id="cb-mixed"><Checkbox label="체크박스" indeterminate /></W><W id="cb-mixed-dis"><Checkbox label="체크박스" indeterminate disabled /></W>
      </div>
      <fieldset aria-label="라디오 예시" style={{ ...row, border: 0, padding: 0, margin: 0 }}>
                <W id="rd-off"><Radio name="r1" label="선택지" /></W><W id="rd-on"><Radio name="r1" label="선택지" defaultChecked /></W>
        <W id="rd-off-dis"><Radio name="r2" label="선택지" disabled /></W><W id="rd-on-dis"><Radio name="r2" label="선택지" defaultChecked disabled /></W>
      </fieldset>
      <div style={row}>
        {([['rc-off', false, false], ['rc-on', true, false], ['rc-off-dis', false, true], ['rc-on-dis', true, true]] as const).map(([id, c, d]) => (
          <div key={id} id={id} style={{ width: 320 }}><RadioCard name={'rc-' + id} title="선택지" defaultChecked={c} disabled={d} /></div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 240px)', alignItems: 'start', gap: 16 }}>
        {(['lg', 'sm', 'md', 'xl'] as InputSize[]).map((z) => (['', 'err', 'dis'] as const).map((s) => (
          <W key={z + s} id={`in-${z}-${s || 'def'}`}><Input size={z} placeholder="입력해 주세요" invalid={s === 'err'} disabled={s === 'dis'} aria-label="예시" /></W>
        )))}
      </div>
      <div style={{ width: 240 }}><Input placeholder="날짜 고르기" aria-label="날짜" leadingIcon={<IconCalendar />} trailingIcon={<IconChevronDown />} /></div>
      <div style={{ display: 'flex', gap: 16 }}>
        <div style={{ width: 320 }}><Textarea id="ta-def" placeholder="내용을 입력해 주세요" aria-label="예시" /></div>
        <div style={{ width: 320 }}><Textarea id="ta-err" placeholder="내용을 입력해 주세요" aria-label="예시" invalid /></div>
        <div style={{ width: 320 }}><Textarea id="ta-dis" placeholder="내용을 입력해 주세요" aria-label="예시" disabled /></div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}>
        <Tabs id="tabs-u2" idBase="tu2" aria-label="예시" items={tabs.slice(0, 2)} value={tab} onChange={setTab} />
        <Tabs id="tabs-u4" idBase="tu4" aria-label="예시" items={tabs} value={tab} onChange={setTab} />
        <Tabs id="tabs-p2" idBase="tp2" aria-label="예시" variant="pill" items={tabs.slice(0, 2)} value={tab} onChange={setTab} />
        <Tabs id="tabs-p4" idBase="tp4" aria-label="예시" variant="pill" items={tabs} value={tab} onChange={setTab} />
        <div {...tabPanelProps('tu4', tab)} hidden={false} style={{ font: 'var(--font-caption-regular)' }}>{tab} 내용</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}>
        <SegmentedControl id="seg-2-md" aria-label="예시" options={opts(2)} value={seg} onChange={setSeg} />
        <div style={{ width: 320 }}><SegmentedControl id="seg-2-md-fill" aria-label="예시" options={opts(2)} value={seg} onChange={setSeg} fill /></div>
        <SegmentedControl id="seg-2-lg" aria-label="예시" size="lg" options={opts(2)} value={seg} onChange={setSeg} />
        <SegmentedControl id="seg-3-md" aria-label="예시" options={opts(3)} value={seg} onChange={setSeg} />
        <SegmentedControl id="seg-3-lg" aria-label="예시" size="lg" options={opts(3)} value={seg} onChange={setSeg} />
      </div>
      <div style={row}>
        <FilterChip id="fc-off" count={0}>전체</FilterChip><FilterChip id="fc-on" count={0} selected>전체</FilterChip>
        <FilterChip id="fc-off-dis" count={0} disabled>전체</FilterChip><FilterChip id="fc-on-dis" count={0} selected disabled>전체</FilterChip>
      </div>
      <div style={row}>
        <InputChip id="ic-brand">이름</InputChip><InputChip id="ic-brand-rm" onRemove={() => {}}>이름</InputChip>
        <InputChip id="ic-neutral" tone="neutral">이름</InputChip><InputChip id="ic-neutral-rm" tone="neutral" onRemove={() => {}}>이름</InputChip>
        <InputChip id="ic-add" tone="add">이름</InputChip><InputChip id="ic-brand-dis" disabled>이름</InputChip>
        <InputChip id="ic-detail" detail="010-0000-0000">이름</InputChip>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}>
        <div style={{ width: 344 }}><DayToggle id="day-sq" aria-label="출근 요일" value={days} onChange={setDays} /></div>
        <DayToggle id="day-rd" aria-label="반복 요일" shape="round" value={days} onChange={setDays} />
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          {([['day1-sq', 'square', [], false], ['day1-sq-on', 'square', ['월'], false], ['day1-sq-dis', 'square', [], true], ['day1-rd', 'round', [], false], ['day1-rd-on', 'round', ['월'], false], ['day1-rd-dis', 'round', [], true]] as const).map(([id, sh, v, d]) => (
            <div key={id} id={id} style={{ display: 'inline-flex', width: sh === 'square' ? 44 : undefined }}><DayToggle aria-label="예시" days={['월']} shape={sh} value={[...v]} onChange={() => {}} disabled={d} style={{ flex: 1 }} /></div>
          ))}
        </div>
        <DayToggle id="day-dis" aria-label="예시" value={['화']} onChange={() => {}} disabled days={['월', '화']} />
      </div>
      <div style={row}>
        <InlineSelect id="is-empty" aria-label="장소" placeholder="장소 선택" listWidth={384} groups={places} value={sel} onChange={setSel} />
        <InlineSelect id="is-filled" aria-label="반복" options={repeats} value={rep} onChange={setRep} />
        <InlineSelect id="is-dis" aria-label="예시" options={[{ value: 'a', label: '선택' }]} value="" disabled onChange={() => {}} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: 504 }}>
        <W id="ti-empty"><TitleInput placeholder="일정 제목" aria-label="일정 제목" /></W>
        <W id="ti-filled"><TitleInput defaultValue="일정 제목" aria-label="일정 제목" /></W>
        <W id="ti-err"><TitleInput placeholder="일정 제목" aria-label="일정 제목" invalid /></W>
      </div>
      <div style={{ display: 'flex', gap: 16 }}>
        <div style={{ width: 320 }}><GhostInput id="gi-empty" placeholder="입력해 주세요" aria-label="메모" /></div>
        <div style={{ width: 320 }}><GhostInput id="gi-filled" defaultValue="입력해 주세요" aria-label="메모" /></div>
        <div style={{ width: 320 }}><GhostInput id="gi-dis" placeholder="입력해 주세요" aria-label="메모" disabled /></div>
      </div>
    </section>
  );
}
