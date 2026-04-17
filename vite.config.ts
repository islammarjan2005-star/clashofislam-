import { defineConfig } from 'vite';

// GitHub Pages serves the site under /<repo>/ unless a custom domain is set.
// The repository is `clashofislam-` (trailing dash intentional), so the
// production base path must match. Dev server keeps the default `/` base.
const REPO_NAME = 'clashofislam-';

export default defineConfig(({ command }) => ({
  root: '.',
  base: command === 'build' ? `/${REPO_NAME}/` : '/',
  server: {
    port: 5173,
    host: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
    target: 'es2022',
  },
}));
