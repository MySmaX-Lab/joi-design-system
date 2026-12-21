/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { PageHeader } from './PageHeader';

const meta = preview.meta({ title: '배치/PageHeader', component: PageHeader });

export const Default = meta.story({ render: () => <div style={{ width: 1040 }}><PageHeader title="공간" onSettings={() => {}} notifications={{ count: 2 }} /></div> });
