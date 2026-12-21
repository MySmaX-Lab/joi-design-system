/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { Stepper } from './Stepper';

const meta = preview.meta({ title: '입력/Stepper', component: Stepper });

export const Default = meta.story({ render: () => <Stepper label="설정 온도" defaultValue={24} min={18} max={30} formatValue={(v) => `${v}°C`} /> });
