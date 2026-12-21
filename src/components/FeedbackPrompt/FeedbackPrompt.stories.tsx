/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { FeedbackPrompt } from './FeedbackPrompt';

const meta = preview.meta({ title: '공간/FeedbackPrompt', component: FeedbackPrompt });

export const Default = meta.story({ render: () => <div style={{ width: 737 }}><FeedbackPrompt onSelect={() => {}} /></div> });
