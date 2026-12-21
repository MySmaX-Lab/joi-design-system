/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { Input } from './Input';
import { IconCalendar, IconChevronDown } from '../../icons';

const meta = preview.meta({ title: '입력/Input', component: Input });

export const Default = meta.story({ render: () => <div style={{ width: 240 }}><Input aria-label="제목" placeholder="입력해 주세요" /></div> });
export const Invalid = meta.story({ render: () => <div style={{ width: 240 }}><Input aria-label="제목" invalid defaultValue="잘못된 값" /></div> });
export const WithIcons = meta.story({ render: () => <div style={{ width: 240 }}><Input aria-label="날짜" placeholder="날짜 고르기" leadingIcon={<IconCalendar />} trailingIcon={<IconChevronDown />} /></div> });
