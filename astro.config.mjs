// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Demo pentru GitHub Pages (repo RTR-TECH-SOLUTIONS/condor-music-events), servit pe https://demo.mrwebsites.ro/condor-music-events/.
// TODO(real): pe domeniul formației se pune domeniul în `site` și se șterge `base`.
// Linkurile interne trec prin u() din src/data/site.ts, deci restul merge neschimbat.
export default defineConfig({
  site: 'https://demo.mrwebsites.ro',
  base: '/condor-music-events',
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()],
  },
});
