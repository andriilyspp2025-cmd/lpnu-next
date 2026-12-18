interface ProcessLike {
  env?: Record<string, string | undefined>;
  exit?: (code?: number) => never;
}

interface SearchExportDoc {
  id: string;
  type: string;
  locale: string;
  badge: string;
  title: string;
  description: string;
  href: string;
  external?: boolean;
  keywords: string;
  instituteSlug?: string;
  priority: number;
}

const proc = (globalThis as { process?: ProcessLike }).process;
const env = (key: string, fallback = ''): string => (proc?.env?.[key] ?? fallback).trim();

const MEILI_HOST = env('MEILI_HOST', 'http://127.0.0.1:7700').replace(/\/$/, '');
const MEILI_API_KEY = env('MEILI_API_KEY');
const MEILI_INDEX = env('MEILI_INDEX', 'lpnu_portal');
const SITE_URL = env('SITE_URL', 'http://127.0.0.1:4321').replace(/\/$/, '');
const BATCH_SIZE = 200;

function headers(): Record<string, string> {
  const h: Record<string, string> = { 'Content-Type': 'application/json' };
  if (MEILI_API_KEY) h.Authorization = `Bearer ${MEILI_API_KEY}`;
  return h;
}

async function meiliReq(path: string, method: string, body?: unknown): Promise<Record<string, unknown>> {
  const res = await fetch(`${MEILI_HOST}${path}`, {
    method,
    headers: headers(),
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(15_000)
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Meilisearch ${method} ${path} failed (${res.status}): ${text}`);
  }
  return (await res.json()) as Record<string, unknown>;
}

async function main(): Promise<void> {
  const exportUrl = `${SITE_URL}/api/search.json?export=1`;
  console.log(`Fetching search export from ${exportUrl}...`);
  const exportRes = await fetch(exportUrl, { signal: AbortSignal.timeout(15_000) });
  if (!exportRes.ok) throw new Error(`Failed to fetch search export: HTTP ${exportRes.status}`);
  const payload = (await exportRes.json()) as { documents: SearchExportDoc[] };
  const docs = payload.documents;
  console.log(`Loaded ${docs.length} documents.`);

  const indexPath = `/indexes/${encodeURIComponent(MEILI_INDEX)}`;
  try {
    await meiliReq('/indexes', 'POST', { uid: MEILI_INDEX, primaryKey: 'id' });
  } catch {
    console.log(`Index "${MEILI_INDEX}" already exists or creation queued.`);
  }

  const settingsTask = await meiliReq(`${indexPath}/settings`, 'PATCH', {
    searchableAttributes: ['badge', 'title', 'keywords', 'description'],
    filterableAttributes: ['type', 'locale', 'instituteSlug'],
    sortableAttributes: ['priority'],
    synonyms: {
      ікні: ['icsit'],
      icsit: ['ікні'],
      іпмт: ['уад', 'ipmt', 'uad'],
      уад: ['іпмт', 'ipmt', 'uad'],
      ші: ['ai', 'штучний інтелект'],
      ai: ['ші', 'штучний інтелект'],
      пз: ['software', 'програмне забезпечення'],
      software: ['пз'],
      брюховичі: ['briukhovychi'],
      гуртожиток: ['dormitory', 'dorm'],
      вступ: ['admissions', 'нмт'],
      інженерія: ['engineering']
    }
  });
  console.log('Settings task queued:', settingsTask.taskUid);

  const taskIds: unknown[] = [];
  for (let i = 0; i < docs.length; i += BATCH_SIZE) {
    const batch = docs.slice(i, i + BATCH_SIZE);
    const task = await meiliReq(`${indexPath}/documents`, 'POST', batch);
    taskIds.push(task.taskUid);
  }
  console.log(`Uploaded ${docs.length} docs across ${taskIds.length} batch(es). Task UIDs:`, taskIds.join(', '));
}

main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : err);
  proc?.exit?.(1);
});
