/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { SidePanel } from './SidePanel';
import { Button } from '../Button';

const meta = preview.meta({ title: '배치/SidePanel', component: SidePanel });

export const Default = meta.story({ render: () => <SidePanel open title="문제 알리기" onClose={() => {}} footer={<Button size="xl">접수하기</Button>}><p>내용</p></SidePanel> });
