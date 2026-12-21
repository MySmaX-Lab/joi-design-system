/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { SpaceFeedbackRow } from './SpaceFeedbackRow';

const meta = preview.meta({ title: '목록/SpaceFeedbackRow', component: SpaceFeedbackRow });

export const Default = meta.story({ render: () => <div style={{ width: 582 }}><SpaceFeedbackRow status={{ label: "확인 중", tone: "brand" }} space="316호 사무실" floor="3층" votes={[{ kind: "hot", label: "덥다", count: 6 }, { kind: "cold", label: "춥다", count: 1 }]} temperature="27.6°C" level={{ label: "높음", tone: "high" }} time="45분 전" /></div> });
