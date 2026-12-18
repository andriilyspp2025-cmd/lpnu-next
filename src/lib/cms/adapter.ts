import { Drupal11CmsProvider } from './drupal11';
import { readCmsEnv } from './env';
import { localCms } from './local';
import { PayloadCmsProvider } from './payload';
import type { CmsProvider, CmsProviderName } from './types';

export type * from './types';

const cache = new Map<CmsProviderName, CmsProvider>();

export function resolveCmsProviderName(): CmsProviderName {
  const raw = readCmsEnv('CMS_PROVIDER').toLowerCase();
  if (raw === 'drupal11' || raw === 'payload' || raw === 'local') return raw;
  return 'local';
}

export function getCms(override?: CmsProviderName): CmsProvider {
  const name = override ?? resolveCmsProviderName();
  const cached = cache.get(name);
  if (cached) return cached;

  const instance: CmsProvider =
    name === 'drupal11'
      ? new Drupal11CmsProvider()
      : name === 'payload'
        ? new PayloadCmsProvider()
        : localCms;

  cache.set(name, instance);
  return instance;
}

export const cms = {
  get: getCms
};
