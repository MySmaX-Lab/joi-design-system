/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { Radio } from './Radio';

const meta = preview.meta({ title: '입력/Radio', component: Radio });

export const Group = meta.story({ render: () => <fieldset style={{ border: 0, display: "flex", gap: 16 }}><legend>알림 방법</legend><Radio name="r" label="앱" defaultChecked /><Radio name="r" label="메일" /><Radio name="r" label="끔" disabled /></fieldset> });
