interface ProcessLike {
  env?: Record<string, string | undefined>;
}

export function readCmsEnv(key: string): string {
  const proc = (globalThis as { process?: ProcessLike }).process;
  const procVal = proc?.env?.[key];
  const viteEnv = import.meta.env as Record<string, string | undefined>;
  return (procVal ?? viteEnv[key] ?? '').trim();
}
