/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { Checkbox } from './Checkbox';

const meta = preview.meta({ title: '입력/Checkbox', component: Checkbox });

export const Default = meta.story({ render: () => <Checkbox label="체크박스" /> });
export const Checked = meta.story({ render: () => <Checkbox label="체크박스" defaultChecked /> });
export const Indeterminate = meta.story({ render: () => <Checkbox label="체크박스" indeterminate /> });
export const Disabled = meta.story({ render: () => <Checkbox label="체크박스" disabled /> });
