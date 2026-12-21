/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { ColorSwatch } from './ColorSwatch';
import { useState } from 'react';
import { ColorSwatchGroup } from './ColorSwatch';
function Controlled() { const [v, setV] = useState('blue'); return <ColorSwatchGroup aria-label="일정 색" colors={[{ value: 'blue', color: '#3f57e0', name: '파랑' }, { value: 'green', color: '#12b886', name: '초록' }]} value={v} onChange={setV} />; }

const meta = preview.meta({ title: '입력/ColorSwatch', component: ColorSwatch });

export const Group = meta.story({ render: () => <Controlled /> });
