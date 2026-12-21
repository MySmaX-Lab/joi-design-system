/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { Tabs } from './Tabs';
import { useState } from 'react';
import { tabPanelProps } from './Tabs';
const items = [{ key: 'all', label: '전체', count: 12 }, { key: 'doing', label: '진행 중' }, { key: 'done', label: '완료' }];
function Controlled({ variant }: { variant?: 'pill' }) { const [v, setV] = useState('all'); return <><Tabs idBase="ex" aria-label="예시" items={items} value={v} onChange={setV} variant={variant} />{items.map((t) => <div key={t.key} {...tabPanelProps('ex', t.key)} hidden={t.key !== v}>{t.label} 내용</div>)}</>; }

const meta = preview.meta({ title: '입력/Tabs', component: Tabs });

export const Underline = meta.story({ render: () => <Controlled /> });
export const Pill = meta.story({ render: () => <Controlled variant="pill" /> });
