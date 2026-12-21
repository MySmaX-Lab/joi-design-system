/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { ListToggle } from './ListToggle';

const meta = preview.meta({ title: '입력/ListToggle', component: ListToggle });

export const On = meta.story({ render: () => <ListToggle on /> });
export const Off = meta.story({ render: () => <ListToggle on={false} /> });
