/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { SpaceListItem } from './SpaceListItem';
import { IconDesk } from '../../icons';

const meta = preview.meta({ title: '공간/SpaceListItem', component: SpaceListItem });

export const Default = meta.story({ render: () => <div style={{ width: 210 }}><SpaceListItem icon={<IconDesk />} name="316호 사무실" detail="3층" status="사람 있음" occupied /></div> });
