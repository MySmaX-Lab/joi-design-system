/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { SensorReading } from './SensorReading';

const meta = preview.meta({ title: '공간/SensorReading', component: SensorReading });

export const Default = meta.story({ render: () => <SensorReading label="온도" value="24.1" unit="°C" /> });
