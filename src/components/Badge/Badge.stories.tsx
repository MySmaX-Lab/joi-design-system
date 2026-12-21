/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { Badge } from './Badge';

const meta = preview.meta({ title: '표시/Badge', component: Badge });

export const Tones = meta.story({ render: () => <div style={{ display: "flex", gap: 8 }}><Badge tone="brand">사람 있음</Badge><Badge tone="success">연결됨</Badge><Badge tone="warning">처리 중</Badge><Badge tone="danger">오류</Badge><Badge tone="neutral">비어 있음</Badge></div> });
