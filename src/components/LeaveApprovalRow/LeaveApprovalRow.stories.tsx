/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { LeaveApprovalRow } from './LeaveApprovalRow';

const meta = preview.meta({ title: '목록/LeaveApprovalRow', component: LeaveApprovalRow });

export const Wide = meta.story({ render: () => <div style={{ width: 998 }}><LeaveApprovalRow status={{ label: "승인 대기", tone: "brand" }} name="David" type="연차" period="12월 10일 (목) · 1일" requested="어제 18:40" /></div> });
