/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { Select } from './Select';
import { useState } from 'react';
function Controlled() { const [v, setV] = useState<string | null>(null); return <div style={{ width: 364, minHeight: 360 }}><span id="sel-l">공간</span><Select labelledBy="sel-l" groups={[{ label: '3층', options: [{ value: '316', label: '316호 사무실' }, { value: '318', label: '318호 탕비실' }] }, { label: '1층', options: [{ value: '108', label: '108호 회의실' }] }]} value={v} onChange={setV} /></div>; }

const meta = preview.meta({ title: '입력/Select', component: Select });

export const Grouped = meta.story({ render: () => <Controlled /> });
