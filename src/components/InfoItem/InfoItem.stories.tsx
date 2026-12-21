/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { InfoItem } from './InfoItem';

const meta = preview.meta({ title: '목록/InfoItem', component: InfoItem });

export const Default = meta.story({ render: () => <dl style={{ width: 600 }}><InfoItem label="주소" link={{ label: "지도 보기", href: "#" }}>서울특별시 관악구 관악로 1</InfoItem></dl> });
