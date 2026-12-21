/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { ApiKeyRow } from './ApiKeyRow';
import { ApiKeyList } from './ApiKeyRow';

const meta = preview.meta({ title: '목록/ApiKeyRow', component: ApiKeyRow });

export const List = meta.story({ render: () => <div style={{ width: 998 }}><ApiKeyList><ApiKeyRow name="회의실 준비 시나리오" keyTail="…8sRb" issued="2026-11-20" lastUsed="오늘 13:52" onRevoke={() => {}} /></ApiKeyList></div> });
