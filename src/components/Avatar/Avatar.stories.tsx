/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { Avatar } from './Avatar';

const meta = preview.meta({ title: '표시/Avatar', component: Avatar });

export const Default = meta.story({ render: () => <Avatar name="Lindy" /> });
export const Warning = meta.story({ render: () => <Avatar name="김민지" tone="warning" size="lg" /> });
