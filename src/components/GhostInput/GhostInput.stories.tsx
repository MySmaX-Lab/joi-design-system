/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { GhostInput } from './GhostInput';

const meta = preview.meta({ title: '입력/GhostInput', component: GhostInput });

export const Default = meta.story({ render: () => <div style={{ width: 320 }}><GhostInput aria-label="메모" placeholder="입력해 주세요" /></div> });
