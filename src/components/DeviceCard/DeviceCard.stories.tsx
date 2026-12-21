/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { DeviceCard } from './DeviceCard';
import { IconMonitor, IconLightbulb } from '../../icons';

const meta = preview.meta({ title: '공간/DeviceCard', component: DeviceCard });

export const Toggle = meta.story({ render: () => <div style={{ width: 239 }}><DeviceCard type="toggle" state="off" name="디스플레이" icon={<IconMonitor />} status="꺼짐" onPowerChange={() => {}} /></div> });
export const ReadOnly = meta.story({ render: () => <div style={{ width: 239 }}><DeviceCard type="readonly" state="on" name="조명" icon={<IconLightbulb />} status="켜짐 · 자동" /></div> });
export const Error = meta.story({ render: () => <div style={{ width: 239 }}><DeviceCard type="toggle" state="error" name="디스플레이" icon={<IconMonitor />} status="응답 없음" onPowerChange={() => {}} /></div> });
