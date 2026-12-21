/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { MenuOption } from './MenuOption';

const meta = preview.meta({ title: '공간/MenuOption', component: MenuOption });

export const Default = meta.story({ render: () => <div role="listbox" aria-label="참석자" style={{ width: 300 }}><MenuOption name="Isaac" detail="개발" avatar /></div> });
