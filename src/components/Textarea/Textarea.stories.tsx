/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { Textarea } from './Textarea';

const meta = preview.meta({ title: '입력/Textarea', component: Textarea });

export const Default = meta.story({ render: () => <div style={{ width: 320 }}><Textarea aria-label="메모" placeholder="내용을 입력해 주세요" /></div> });
