import type { APIRoute } from 'astro';
import { resolveCmsProviderName } from '@/lib/cms/adapter';

interface ProcessLike {
  uptime?: () => number;
}

const STARTED_AT = Date.now();

export const GET: APIRoute = async () => {
  const proc = (globalThis as { process?: ProcessLike }).process;
  const uptimeSeconds = proc?.uptime ? proc.uptime() : (Date.now() - STARTED_AT) / 1000;

  return new Response(
    JSON.stringify({
      status: 'ok',
      service: 'lpnu-next',
      cmsProvider: resolveCmsProviderName(),
      uptimeSeconds: Number(uptimeSeconds.toFixed(2)),
      timestamp: new Date().toISOString()
    }),
    {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store'
      }
    }
  );
};
