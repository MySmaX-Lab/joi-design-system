/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { Switch } from './Switch';

const meta = preview.meta({ title: '입력/Switch', component: Switch });

export const Off = meta.story({ render: () => <Switch aria-label="알림" /> });
export const On = meta.story({ render: () => <Switch aria-label="알림" defaultChecked /> });
export const Disabled = meta.story({ render: () => <Switch aria-label="알림" disabled /> });
