import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

const STATIC_FILES = [
  'config.js',
  'manifest.webmanifest',
  'sw.js',
  'icon-192.png',
  'icon-512.png',
  'apple-touch-icon.png',
];

function copyPwaFiles() {
  return {
    name: 'copy-pwa-files',
    closeBundle() {
      const outDir = resolve('dist');
      if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
      for (const file of STATIC_FILES) {
        const src = resolve(file);
        if (existsSync(src)) copyFileSync(src, resolve(outDir, file));
      }
    },
  };
}

export default defineConfig({
  base: './',
  publicDir: false,
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    target: 'es2022',
  },
  plugins: [copyPwaFiles()],
});
