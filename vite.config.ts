/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import { resolve } from 'path';
import tsconfigPaths from 'vite-tsconfig-paths';
import dts from 'vite-plugin-dts';

export default defineConfig({
  plugins: [
    tsconfigPaths(),
    dts({ rollupTypes: true, tsconfigPath: './tsconfig.json' }),
  ],
  build: {
    // library settings
    lib: {
      entry: resolve(__dirname, 'lib/main.ts'),
      name: 'postedin-editor-standalone',
      fileName: 'postedin-editor-standalone',
    },
  },
});
