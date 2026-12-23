/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { PanelTodo } from './PanelTodo';

const meta = preview.meta({ title: '일정/PanelTodo', component: PanelTodo });

export const Default = meta.story({ render: () => <div style={{ width: 354 }}><PanelTodo title="4분기 보고서 제출" due="12월 31일 (목)까지" onToggle={() => {}} onOpen={() => {}} /></div> });
export const Done = meta.story({ render: () => <div style={{ width: 354 }}><PanelTodo title="4분기 보고서 제출" due="12월 31일 (목)까지" done onToggle={() => {}} onOpen={() => {}} /></div> });
