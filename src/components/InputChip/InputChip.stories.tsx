/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { InputChip } from './InputChip';

const meta = preview.meta({ title: '입력/InputChip', component: InputChip });

export const Tones = meta.story({ render: () => <div style={{ display: "flex", gap: 8 }}><InputChip onRemove={() => {}}>Isaac</InputChip><InputChip tone="neutral" onRemove={() => {}}>김민지</InputChip><InputChip tone="add">참석자 추가</InputChip></div> });
