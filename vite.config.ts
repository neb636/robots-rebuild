import { cpSync } from 'node:fs';
import { defineConfig } from 'vite';

// story-draft/ is plain HTML for reading, plus a self-contained trailer page (no build step). The dev server serves it as it
// is at /story-draft/; the build copies it beside the game so PR previews and the main site have it.
const storyDraft = {
  name: 'copy-story-draft',
  apply: 'build' as const,
  closeBundle() { cpSync('story-draft', 'dist/story-draft', { recursive: true }); },
};

// BASE_PATH is set by the deploy workflows:
//   main:     /robots-rebuild/
//   previews: /robots-rebuild/pr-preview/pr-<n>/
// Locally it falls back to '/' so `npm run dev` works unchanged.
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  server: { port: 5173, host: true },
  plugins: [storyDraft],
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 2000,
    // stage.html is the character stage (src/stage.ts), shipped so previews can show it too
    rollupOptions: {
      input: { main: 'index.html', stage: 'stage.html' },
      // the harbor district and the tunnel walk load on demand (their own chunks, from
      // src/<area>/index.ts): name each for itself
      output: { chunkFileNames: (c) => { const m = c.facadeModuleId?.match(/\/src\/(harbor|tunnel)\/index\.ts$/); return m ? `assets/${m[1]}-[hash].js` : 'assets/[name]-[hash].js'; } },
    },
  },
});
