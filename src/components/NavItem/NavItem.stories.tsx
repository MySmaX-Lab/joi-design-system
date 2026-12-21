/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { NavItem } from './NavItem';
import { IconNavHome } from '../../icons';

const meta = preview.meta({ title: '배치/NavItem', component: NavItem });

export const Default = meta.story({ render: () => <div style={{ width: 126 }}><NavItem label="홈" icon={<IconNavHome />} href="#" /></div> });
export const Selected = meta.story({ render: () => <div style={{ width: 126 }}><NavItem label="홈" icon={<IconNavHome />} href="#" selected /></div> });
