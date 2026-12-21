/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { LeaveRecordRow } from './LeaveRecordRow';

const meta = preview.meta({ title: '목록/LeaveRecordRow', component: LeaveRecordRow });

export const Default = meta.story({ render: () => <div style={{ width: 998 }}><LeaveRecordRow name="David" type="연차" period="2026-11-24" days="1일" /></div> });
