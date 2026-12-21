/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { IconButton } from './IconButton';
import { IconSettings } from '../../icons';

const meta = preview.meta({ title: '동작/IconButton', component: IconButton });

export const Default = meta.story({ render: () => <IconButton label="설정" icon={<IconSettings />} /> });
