/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { CalendarEvent } from './CalendarEvent';

const meta = preview.meta({ title: '일정/CalendarEvent', component: CalendarEvent });

export const Default = meta.story({ render: () => <div style={{ width: 240 }}><CalendarEvent title="일정 제목" /></div> });
export const Range = meta.story({ render: () => <div style={{ width: 240 }}><CalendarEvent title="워크숍" range="11/26–12/3" /></div> });
