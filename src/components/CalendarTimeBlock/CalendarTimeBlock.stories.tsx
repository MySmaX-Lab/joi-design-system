/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { CalendarTimeBlock } from './CalendarTimeBlock';

const meta = preview.meta({ title: '일정/CalendarTimeBlock', component: CalendarTimeBlock });

export const Stack = meta.story({ render: () => <div style={{ width: 160 }}><CalendarTimeBlock title="고객사 미팅" meta="10:00 · 108호 회의실" style={{ height: 80 }} /></div> });
export const Row = meta.story({ render: () => <div style={{ width: 160 }}><CalendarTimeBlock title="주간 스탠드업" meta="09:00" layout="row" /></div> });
export const Private = meta.story({ render: () => <div style={{ width: 160 }}><CalendarTimeBlock title="1:1 면담" meta="15:00 · 316호" isPrivate style={{ height: 80 }} /></div> });
