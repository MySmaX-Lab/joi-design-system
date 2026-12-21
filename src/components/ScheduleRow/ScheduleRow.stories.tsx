/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { ScheduleRow } from './ScheduleRow';

const meta = preview.meta({ title: '일정/ScheduleRow', component: ScheduleRow });

export const Default = meta.story({ render: () => <ul style={{ width: 737, padding: 0 }}><ScheduleRow time="오전 9:30–10:00" title="데일리 스크럼 · 이도윤" /></ul> });
