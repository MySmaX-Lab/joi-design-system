import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/** 라이브러리 묶음: `npm run build:lib` → dist/ (ESM + style.css). react는 쓰는 앱의 것을 써요 */
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    lib: { entry: 'src/index.ts', formats: ['es'], fileName: 'index', cssFileName: 'style' },
    rolldownOptions: { external: ['react', 'react-dom', 'react/jsx-runtime'] },
    sourcemap: true,
  },
});
