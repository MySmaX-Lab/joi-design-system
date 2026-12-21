/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { SetupStep } from './SetupStep';

const meta = preview.meta({ title: '목록/SetupStep', component: SetupStep });

export const Default = meta.story({ render: () => <ol style={{ width: 952, paddingLeft: 21 }}><SetupStep number={1} title="Redirect URL" value="https://office.joi-platform.com/callback" /></ol> });
