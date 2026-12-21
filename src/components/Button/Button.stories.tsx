/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { Button } from './Button';

const meta = preview.meta({ title: '동작/Button', component: Button });

export const Primary = meta.story({ render: () => <Button>저장</Button> });
export const Secondary = meta.story({ render: () => <Button variant="secondary">취소</Button> });
export const Ghost = meta.story({ render: () => <Button variant="ghost">더 보기</Button> });
export const Danger = meta.story({ render: () => <Button danger>삭제</Button> });
export const Loading = meta.story({ render: () => <Button loading>저장 중</Button> });
export const Disabled = meta.story({ render: () => <Button disabled>저장</Button> });
export const Sizes = meta.story({ render: () => <div style={{ display: "flex", gap: 12, alignItems: "center" }}><Button size="sm">sm</Button><Button size="md">md</Button><Button size="lg">lg</Button><Button size="xl">xl</Button></div> });
