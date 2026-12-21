import { defineMain } from '@storybook/react-vite/node';

/** JOI Office 컴포넌트 전시장. `npm run storybook`으로 열고, `npm run build-storybook`으로 묶어요. */
export default defineMain({
  framework: '@storybook/react-vite',
  stories: ['../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-a11y'],
  async viteFinal(config) {
    // vite.config.ts는 데모(demo/)용이라 root를 프로젝트로 되돌려요
    return { ...config, root: process.cwd(), build: { ...config.build, outDir: undefined, emptyOutDir: undefined } };
  },
});
