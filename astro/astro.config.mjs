// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://patrickgraham.net',
  server: {
    host: '127.0.0.1',
    port: 80,
  },
  vite: {
    server: {
      allowedHosts: [
        'spensa.home',
        'spensa.local',
        'patrickgraham.spensa.local',
      ],
      strictPort: true,
    },
  },
});
