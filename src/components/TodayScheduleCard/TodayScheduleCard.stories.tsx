/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { TodayScheduleCard } from './TodayScheduleCard';

const meta = preview.meta({ title: '카드/TodayScheduleCard', component: TodayScheduleCard });

export const Default = meta.story({ render: () => <div style={{ width: 695 }}><TodayScheduleCard events={[{ id: "a", time: "10:00 – 10:30", title: "주간 스탠드업", place: "108호 회의실" }]} /></div> });
export const Empty = meta.story({ render: () => <div style={{ width: 695 }}><TodayScheduleCard events={[]} /></div> });
