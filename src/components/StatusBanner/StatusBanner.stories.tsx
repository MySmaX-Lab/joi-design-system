/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { StatusBanner } from './StatusBanner';

const meta = preview.meta({ title: '공간/StatusBanner', component: StatusBanner });

export const Empty = meta.story({ render: () => <div style={{ width: 737 }}><StatusBanner state="empty" description="14:00까지 사용 가능" action={{ label: "회의 시작", onClick: () => {} }} /></div> });
