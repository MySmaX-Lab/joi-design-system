/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { InlineSelect } from './InlineSelect';
import { useState } from 'react';
function Controlled() { const [v, setV] = useState(''); return <div style={{ minHeight: 280 }}><InlineSelect aria-label="장소" placeholder="장소 선택" listWidth={384} groups={[[{ value: '316', label: '316호 사무실', meta: '예약 가능' }, { value: '108', label: '108호 회의실', meta: '예약 불가', disabled: true }], [{ value: 'out', label: '외부 장소', meta: '주소 입력', metaTone: 'neutral' }]]} value={v} onChange={setV} /></div>; }

const meta = preview.meta({ title: '입력/InlineSelect', component: InlineSelect });

export const Default = meta.story({ render: () => <Controlled /> });
