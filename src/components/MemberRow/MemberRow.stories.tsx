/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { MemberRow } from './MemberRow';

const meta = preview.meta({ title: '목록/MemberRow', component: MemberRow });

export const Wide = meta.story({ render: () => <div style={{ width: 998 }}><MemberRow name="오피스 관리자" username="admin" memberRole="전체 관리자" workspace="316호 사무실" spaces="모든 공간" employment="정규직 · 월–금" onClick={() => {}} /></div> });
export const Compact = meta.story({ render: () => <div style={{ width: 542 }}><MemberRow layout="compact" name="오피스 관리자" username="admin" memberRole="전체 관리자" workspace="316호 사무실" /></div> });
