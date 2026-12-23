/* scripts/gen_stories.py로 만든 파일이에요. 고치려면 스크립트를 고친 뒤 다시 만드세요. */
import preview from '../../../.storybook/preview';
import { Link } from './Link';
import { IconChevronLeft, IconChevronRight } from '../../icons';

const meta = preview.meta({ title: '동작/Link', component: Link });

export const Neutral = meta.story({ render: () => <Link iconStart={<IconChevronLeft />} onClick={() => {}}>12월 23일 목록</Link> });
export const Brand = meta.story({ render: () => <Link tone="brand" iconEnd={<IconChevronRight />} href="#">전체 보기</Link> });
