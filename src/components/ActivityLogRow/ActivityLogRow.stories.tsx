/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { ActivityLogRow } from './ActivityLogRow';

const meta = preview.meta({ title: '목록/ActivityLogRow', component: ActivityLogRow });

export const Default = meta.story({ render: () => <ol style={{ width: 354, padding: 0 }}><ActivityLogRow event="접수 · Lindy" time="09:40" /></ol> });
