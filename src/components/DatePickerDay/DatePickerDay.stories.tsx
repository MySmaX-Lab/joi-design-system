/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { DatePickerDay } from './DatePickerDay';

const meta = preview.meta({ title: '일정/DatePickerDay', component: DatePickerDay });

export const States = meta.story({ render: () => <div style={{ display: "flex", gap: 8 }}>{(["default", "outside", "holiday", "selected", "today"] as const).map((s) => <DatePickerDay key={s} day={1} state={s} label={`12월 1일 (${s})`} />)}</div> });
