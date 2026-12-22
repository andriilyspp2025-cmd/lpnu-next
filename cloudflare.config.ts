import { defineConfig } from '@cloudflare/config';

export default defineConfig({
  worker: {
    name: 'lpnu-next',
    compatibilityDate: '2026-12-01',
    compatibilityFlags: ['nodejs_compat'],
    entrypoint: '@astrojs/cloudflare/entrypoints/server',
    workersDev: true,
    previewUrls: true
  }
});
