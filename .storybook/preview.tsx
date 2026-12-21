import { definePreview } from '@storybook/react-vite';
import addonA11y from '@storybook/addon-a11y';
import 'pretendard/dist/web/static/pretendard.css';
import '../src/tokens/tokens.css';

export default definePreview({
  addons: [addonA11y()],
  parameters: {
    layout: 'padded',
    // 접근성 검사(axe)에서 위반이 나오면 테스트를 실패로 봐요
    a11y: { test: 'error' },
  },
  decorators: [(Story) => <div lang="ko" style={{ fontFamily: 'var(--font-family-base)', color: 'var(--text-neutral-primary)' }}><Story /></div>],
});
