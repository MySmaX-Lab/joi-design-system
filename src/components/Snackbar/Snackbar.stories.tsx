/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { Snackbar } from './Snackbar';

const meta = preview.meta({ title: '표시/Snackbar', component: Snackbar });

export const Default = meta.story({ render: () => <Snackbar floating={false}>의견을 보냈어요</Snackbar> });
