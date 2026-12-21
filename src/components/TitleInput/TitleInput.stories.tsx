/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { TitleInput } from './TitleInput';

const meta = preview.meta({ title: '입력/TitleInput', component: TitleInput });

export const Default = meta.story({ render: () => <div style={{ width: 504 }}><TitleInput aria-label="일정 제목" placeholder="일정 제목" /></div> });
