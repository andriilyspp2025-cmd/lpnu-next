import { defineMiddleware } from 'astro:middleware';

const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://tile.openstreetmap.org https:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'"
].join('; ');

const COMPRESSIBLE_RE = /^(?:text\/|application\/(?:json|xml|javascript|ld\+json)|image\/svg\+xml)/i;

function applySecurityHeaders(headers: Headers, hostname: string): void {
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('X-Frame-Options', 'SAMEORIGIN');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  headers.set('Content-Security-Policy', CSP);
  if (hostname.endsWith('.workers.dev')) {
    headers.set('X-Robots-Tag', 'noindex, nofollow');
  }
}

function applyEdgeCacheHeader(
  headers: Headers,
  pathname: string,
  method: string,
  status: number,
  contentType: string
): void {
  if ((method !== 'GET' && method !== 'HEAD') || status !== 200 || headers.has('cache-control')) return;
  if (!/^text\/html\b/i.test(contentType)) return;
  if (pathname === '/search' || pathname === '/en/search') {
    headers.set('Cache-Control', 'public, max-age=0, s-maxage=60, stale-while-revalidate=300');
    return;
  }
  headers.set('Cache-Control', 'public, max-age=0, s-maxage=300, stale-while-revalidate=86400');
}

interface ProcessLike {
  env?: Record<string, string | undefined>;
}

function isCloudflareRuntime(): boolean {
  if (typeof navigator !== 'undefined' && navigator.userAgent === 'Cloudflare-Workers') return true;
  if ('WebSocketPair' in globalThis) return true;
  const env = (globalThis as { process?: ProcessLike }).process?.env;
  if (env?.CF_PAGES || env?.WORKERS_CI || env?.DEPLOY_TARGET === 'cloudflare') return true;
  return false;
}

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  const acceptEncoding = context.request.headers.get('accept-encoding') ?? '';
  const contentType = response.headers.get('content-type') ?? '';
  const canGzip =
    !isCloudflareRuntime() &&
    typeof CompressionStream !== 'undefined' &&
    context.request.method === 'GET' &&
    response.status === 200 &&
    Boolean(response.body) &&
    !response.headers.get('content-encoding') &&
    /\bgzip\b/i.test(acceptEncoding) &&
    COMPRESSIBLE_RE.test(contentType);

  if (canGzip && response.body) {
    const headers = new Headers(response.headers);
    applySecurityHeaders(headers, context.url.hostname);
    applyEdgeCacheHeader(headers, context.url.pathname, context.request.method, response.status, contentType);
    headers.delete('content-length');
    headers.set('Content-Encoding', 'gzip');
    headers.append('Vary', 'Accept-Encoding');
    const compressed = response.body.pipeThrough(new CompressionStream('gzip'));
    return new Response(compressed, { status: response.status, statusText: response.statusText, headers });
  }

  const headers = new Headers(response.headers);
  applySecurityHeaders(headers, context.url.hostname);
  applyEdgeCacheHeader(headers, context.url.pathname, context.request.method, response.status, contentType);
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers
  });
});
