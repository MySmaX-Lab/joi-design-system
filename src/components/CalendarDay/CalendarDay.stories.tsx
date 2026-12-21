/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { CalendarDay } from './CalendarDay';

const meta = preview.meta({ title: '일정/CalendarDay', component: CalendarDay });

export const States = meta.story({ render: () => <div role="grid" aria-label="달력"><div role="row" style={{ display: "flex", gap: 8 }}>{(["default", "outside", "selected", "today"] as const).map((s) => <div key={s} style={{ width: 120 }}><CalendarDay day={1} state={s} /></div>)}</div></div> });
