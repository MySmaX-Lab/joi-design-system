/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { RadioCard } from './RadioCard';

const meta = preview.meta({ title: '입력/RadioCard', component: RadioCard });

export const Group = meta.story({ render: () => <div role="radiogroup" aria-label="문제 종류" style={{ display: "grid", gap: 8, width: 320 }}><RadioCard name="k" title="온도" description="덥거나 추워요" defaultChecked /><RadioCard name="k" title="조명" /><RadioCard name="k" title="기타" disabled /></div> });
