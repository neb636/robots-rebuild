import { defineConfig } from 'vite';

// BASE_PATH is set by the deploy workflows:
//   main:     /robots-rebuild/
//   previews: /robots-rebuild/pr-preview/pr-<n>/
// Locally it falls back to '/' so `npm run dev` works unchanged.
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  server: { port: 5173, host: true },
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 2000,
    // The film pages are standalone entries. The game never loads their artwork.
    rollupOptions: {
      input: {
        main: 'index.html', stage: 'stage.html',
        story: 'story-draft/winter-train.html', trailer: 'story-draft/trailer.html',
      },
      // the harbor district and the tunnel walk load on demand (their own chunks, from
      // src/<area>/index.ts): name each for itself
      output: { chunkFileNames: (c) => { const m = c.facadeModuleId?.match(/\/src\/(harbor|tunnel)\/index\.ts$/); return m ? `assets/${m[1]}-[hash].js` : 'assets/[name]-[hash].js'; } },
    },
  },
});
