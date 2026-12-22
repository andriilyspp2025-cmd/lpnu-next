import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import node from '@astrojs/node';
import svelte from '@astrojs/svelte';
import tailwindcss from '@tailwindcss/vite';

const isCloudflare =
  process.env.DEPLOY_TARGET === 'cloudflare' ||
  Boolean(process.env.CF_PAGES) ||
  Boolean(process.env.WORKERS_CI);

export default defineConfig({
  site: 'https://lpnu.ua',
  output: 'server',
  adapter: isCloudflare
    ? cloudflare({ imageService: 'passthrough' })
    : node({ mode: 'standalone' }),
  integrations: [svelte()],
  i18n: {
    defaultLocale: 'uk',
    locales: ['uk', 'en'],
    routing: {
      prefixDefaultLocale: false
    }
  },
  vite: {
    plugins: [tailwindcss()]
  }
});
