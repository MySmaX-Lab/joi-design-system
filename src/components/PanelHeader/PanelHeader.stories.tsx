/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { PanelHeader } from './PanelHeader';

const meta = preview.meta({ title: '배치/PanelHeader', component: PanelHeader });

export const Default = meta.story({ render: () => <div style={{ width: 364 }}><PanelHeader title="문제 알리기" onClose={() => {}} /></div> });
