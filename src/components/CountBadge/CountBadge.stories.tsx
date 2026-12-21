/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { CountBadge } from './CountBadge';

const meta = preview.meta({ title: '표시/CountBadge', component: CountBadge });

export const Default = meta.story({ render: () => <CountBadge count={5} /> });
export const Over99 = meta.story({ render: () => <CountBadge count={120} /> });
