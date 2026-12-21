/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { SettingsCard } from './SettingsCard';
import { IconBuilding } from '../../icons';
import { Button } from '../Button';
import { InfoItem, InfoList } from '../InfoItem';

const meta = preview.meta({ title: '카드/SettingsCard', component: SettingsCard });

export const Default = meta.story({ render: () => <div style={{ width: 1040 }}><SettingsCard icon={<IconBuilding />} title="오피스 정보" actions={<Button variant="secondary">수정</Button>}><InfoList><InfoItem label="오피스 이름">마이스맥스 오피스</InfoItem></InfoList></SettingsCard></div> });
