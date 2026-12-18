import type { APIRoute } from 'astro';
import { buildLlmsFullTxt } from '@/lib/seo/geo';

export const GET: APIRoute = async ({ site }) => {
  const origin = site?.toString().replace(/\/$/, '') ?? 'https://lpnu.ua';
  const body = await buildLlmsFullTxt(origin);
  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600'
    }
  });
};
