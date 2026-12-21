/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { SpaceHeader } from './SpaceHeader';

const meta = preview.meta({ title: '공간/SpaceHeader', component: SpaceHeader });

export const Default = meta.story({ render: () => <div style={{ width: 737 }}><SpaceHeader name="316호 사무실" /></div> });
