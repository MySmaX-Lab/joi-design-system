/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { SegmentedControl } from './SegmentedControl';
import { useState } from 'react';
function Controlled() { const [v, setV] = useState('day'); return <SegmentedControl aria-label="보기" options={[{ value: 'day', label: '일' }, { value: 'week', label: '주' }, { value: 'month', label: '월' }]} value={v} onChange={setV} />; }

const meta = preview.meta({ title: '입력/SegmentedControl', component: SegmentedControl });

export const Default = meta.story({ render: () => <Controlled /> });
