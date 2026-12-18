import { INSTITUTES, type InstituteItem } from '@/lib/data/institutes';
import type { InstituteRecord } from './institute-types';
import { RECORDS_A } from './institutes-records-a';
import { RECORDS_B } from './institutes-records-b';

export type {
  InstitutePhone,
  InstituteSocial,
  InstituteDepartment,
  InstituteDocument,
  InstitutePartner,
  InstituteRecord
} from './institute-types';

export interface InstituteDetail extends InstituteItem, InstituteRecord {
  email: string;
  heroEmblem?: string;
}

const ALL_RECORDS: Record<string, InstituteRecord> = {
  ...RECORDS_A,
  ...RECORDS_B
};

export const INSTITUTE_DETAILS: InstituteDetail[] = INSTITUTES.map((inst) => {
  const rec = ALL_RECORDS[inst.slug] ?? ALL_RECORDS['/ikni'];
  const heroEmblem = rec.emblem ? rec.emblem.replace(/\.svg$/, '-hero.svg') : undefined;
  return {
    ...inst,
    ...rec,
    heroEmblem,
    email: rec.emails[0] ?? ''
  };
});

export function getInstituteDetail(slug: string): InstituteDetail | undefined {
  const normalized = slug.startsWith('/') ? slug : `/${slug}`;
  return INSTITUTE_DETAILS.find((i) => i.slug === normalized);
}
