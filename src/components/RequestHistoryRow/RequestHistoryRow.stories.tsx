/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { RequestHistoryRow } from './RequestHistoryRow';

const meta = preview.meta({ title: '공간/RequestHistoryRow', component: RequestHistoryRow });

export const Default = meta.story({ render: () => <ol style={{ width: 364, padding: 0 }}><RequestHistoryRow event="의견 보냄" time="오늘 오전 10:42" last /></ol> });
