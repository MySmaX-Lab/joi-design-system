/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { SpaceRequestRow } from './SpaceRequestRow';

const meta = preview.meta({ title: '목록/SpaceRequestRow', component: SpaceRequestRow });

export const Default = meta.story({ render: () => <div style={{ width: 998 }}><SpaceRequestRow status={{ label: "처리 중", tone: "warning" }} space="108호 회의실" category="청소" description="화이트보드가 지워지지 않았어요" requester="David" time="20시간 전" onClick={() => {}} /></div> });
export const AutoDetected = meta.story({ render: () => <div style={{ width: 998 }}><SpaceRequestRow status={{ label: "처리 중", tone: "warning" }} space="317호 회의실" category="장비 고장" description="디스플레이가 켜지지 않아요" autoDetected time="3분 전" /></div> });
