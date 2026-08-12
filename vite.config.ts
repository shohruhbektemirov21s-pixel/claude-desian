import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: {
    port: 5173,
    open: false,
  },
  build: {
    target: 'es2022',
    outDir: 'dist',
    assetsInlineLimit: 2048,
    /* Two pages, two entries — paths are relative to root, so no __dirname is
       needed in what is an ES module config. The shared shell and behaviour are
       hoisted into a common chunk, so the gallery does not re-download them. */
    rollupOptions: {
      input: {
        main: 'index.html',
        gallery: 'gallery.html',
      },
    },
  },
});
