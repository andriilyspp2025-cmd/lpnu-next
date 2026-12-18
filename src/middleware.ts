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

function applySecurityHeaders(headers: Headers): void {
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('X-Frame-Options', 'SAMEORIGIN');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  headers.set('Content-Security-Policy', CSP);
}

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  const acceptEncoding = context.request.headers.get('accept-encoding') ?? '';
  const contentType = response.headers.get('content-type') ?? '';
  const canGzip =
    typeof CompressionStream !== 'undefined' &&
    context.request.method === 'GET' &&
    response.status === 200 &&
    Boolean(response.body) &&
    !response.headers.get('content-encoding') &&
    /\bgzip\b/i.test(acceptEncoding) &&
    COMPRESSIBLE_RE.test(contentType);

  if (canGzip && response.body) {
    const headers = new Headers(response.headers);
    applySecurityHeaders(headers);
    headers.delete('content-length');
    headers.set('Content-Encoding', 'gzip');
    headers.append('Vary', 'Accept-Encoding');
    const compressed = response.body.pipeThrough(new CompressionStream('gzip'));
    return new Response(compressed, { status: response.status, statusText: response.statusText, headers });
  }

  applySecurityHeaders(response.headers);
  return response;
});
