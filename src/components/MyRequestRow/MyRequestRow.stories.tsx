/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { MyRequestRow } from './MyRequestRow';
import { Badge } from '../Badge';

const meta = preview.meta({ title: '공간/MyRequestRow', component: MyRequestRow });

export const Default = meta.story({ render: () => <div style={{ width: 737 }}><MyRequestRow badge={<Badge tone="warning">처리 중</Badge>} title="에어컨에서 소음이 나요" time="오늘 오전 9:40" /></div> });
