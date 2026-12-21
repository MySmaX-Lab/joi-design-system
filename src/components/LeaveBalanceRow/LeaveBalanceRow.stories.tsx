/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { LeaveBalanceRow } from './LeaveBalanceRow';

const meta = preview.meta({ title: '목록/LeaveBalanceRow', component: LeaveBalanceRow });

export const Wide = meta.story({ render: () => <div style={{ width: 998 }}><LeaveBalanceRow name="David" joined="입사 2025-11-17" granted={15} used={1} planned={0} remaining={14} nextGrant="2027-10-23" /></div> });
