/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { DayToggle } from './DayToggle';
import { useState } from 'react';
function Controlled({ shape }: { shape?: 'round' }) { const [v, setV] = useState(['월', '수']); return <div style={{ width: 344 }}><DayToggle aria-label="출근 요일" value={v} onChange={setV} shape={shape} /></div>; }

const meta = preview.meta({ title: '입력/DayToggle', component: DayToggle });

export const Square = meta.story({ render: () => <Controlled /> });
export const Round = meta.story({ render: () => <Controlled shape="round" /> });
