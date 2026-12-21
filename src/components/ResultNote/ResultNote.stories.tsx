/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { ResultNote } from './ResultNote';

const meta = preview.meta({ title: '카드/ResultNote', component: ResultNote });

export const Default = meta.story({ render: () => <div style={{ width: 350 }}><ResultNote>필터를 교체했어요.</ResultNote></div> });
