import { expect, test } from '@playwright/test';

test('health, GEO, RAG, and search API endpoints return valid payloads', async ({ request }) => {
  const health = await request.get('/api/health');
  expect(health.status()).toBe(200);
  const hJson = (await health.json()) as { status: string; cmsProvider: string; uptimeSeconds: number };
  expect(hJson.status).toBe('ok');
  expect(typeof hJson.cmsProvider).toBe('string');
  expect(hJson.uptimeSeconds).toBeGreaterThanOrEqual(0);

  const rag = await request.get('/api/v1/rag-feed.json');
  expect(rag.status()).toBe(200);
  const rJson = (await rag.json()) as { totalChunks: number; countsByType: Record<string, number> };
  expect(rJson.totalChunks).toBeGreaterThan(200);
  expect(rJson.countsByType.institute).toBe(17);
  expect(rJson.countsByType.department).toBe(125);
  expect(rJson.countsByType.campus).toBe(66);

  const search = await request.get('/api/search.json?q=' + encodeURIComponent('інженерія'));
  expect(search.status()).toBe(200);
  const sJson = (await search.json()) as { totalHits: number; engine: string };
  expect(sJson.totalHits).toBeGreaterThan(0);
  expect(['fallback', 'meilisearch']).toContain(sJson.engine);

  for (const path of ['/llms.txt', '/llms-full.txt', '/robots.txt', '/sitemap.xml']) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
    expect((await res.text()).length, path).toBeGreaterThan(50);
  }
});
