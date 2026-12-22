import type { APIRoute } from 'astro';

export const prerender = false;

export const GET: APIRoute = async ({ url, site }) => {
  const isWorkersDev = url.hostname.endsWith('.workers.dev');
  const origin = site?.toString().replace(/\/$/, '') ?? 'https://lpnu.ua';
  const body = isWorkersDev
    ? [
        '# Demo preview host: indexing disabled via X-Robots-Tag: noindex, nofollow',
        'User-agent: *',
        'Allow: /',
        ''
      ].join('\n')
    : ['User-agent: *', 'Allow: /', '', `Sitemap: ${origin}/sitemap.xml`, ''].join('\n');

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600'
    }
  });
};
