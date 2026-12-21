/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { ColorButton } from './ColorButton';

const meta = preview.meta({ title: '입력/ColorButton', component: ColorButton });

export const Default = meta.story({ render: () => <ColorButton color="#3f57e0" colorName="파랑" /> });
