/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { MyTasksCard } from './MyTasksCard';

const meta = preview.meta({ title: '카드/MyTasksCard', component: MyTasksCard });

export const Default = meta.story({ render: () => <div style={{ width: 497 }}><MyTasksCard tasks={[{ id: "1", title: "관리자 설정 화면 정리", due: "오늘" }]} /></div> });
