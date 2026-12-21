/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { FilterChip } from './FilterChip';

const meta = preview.meta({ title: '입력/FilterChip', component: FilterChip });

export const Default = meta.story({ render: () => <div role="group" aria-label="상태" style={{ display: "flex", gap: 8 }}><FilterChip selected count={12}>전체</FilterChip><FilterChip count={3}>대기</FilterChip></div> });
