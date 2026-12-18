import { readCmsEnv } from './env';
import { localCms } from './local';
import type {
  AdmissionsFaqItem,
  CampusBuilding,
  CmsProvider,
  EducationalProgram,
  ErasmusProject,
  FullEventItem,
  FullNewsItem,
  InstituteItem,
  Locale,
  SearchGroupLabels
} from './types';

interface PayloadCollection<T = Record<string, unknown>> {
  docs?: T[];
}

export class PayloadCmsProvider implements CmsProvider {
  readonly name = 'payload' as const;
  private readonly baseUrl = readCmsEnv('PAYLOAD_BASE_URL').replace(/\/$/, '');
  private readonly apiKey = readCmsEnv('PAYLOAD_API_KEY');

  private async fetchCollection<T>(collectionPath: string): Promise<T[] | null> {
    if (!this.baseUrl) return null;
    try {
      const headers: Record<string, string> = { Accept: 'application/json' };
      if (this.apiKey) headers.Authorization = `users API-Key ${this.apiKey}`;
      const res = await fetch(`${this.baseUrl}${collectionPath}`, {
        headers,
        signal: AbortSignal.timeout(5000)
      });
      if (!res.ok) return null;
      const body = (await res.json()) as PayloadCollection<T>;
      return Array.isArray(body.docs) ? body.docs : null;
    } catch {
      return null;
    }
  }

  async getInstitutes(): Promise<InstituteItem[]> {
    const docs = await this.fetchCollection<Record<string, unknown>>('/api/institutes?limit=50');
    if (!docs?.length) return localCms.getInstitutes();
    return docs.map((d) => {
      const slugRaw = String(d.slug ?? '/ikni');
      return {
        slug: slugRaw.startsWith('/') ? slugRaw : `/${slugRaw}`,
        acronymUk: String(d.acronymUk ?? 'ІНСТ'),
        acronymEn: String(d.acronymEn ?? 'INST'),
        nameUk: String(d.nameUk ?? ''),
        nameEn: String(d.nameEn ?? ''),
        focusUk: String(d.focusUk ?? ''),
        focusEn: String(d.focusEn ?? ''),
        category: (d.category as InstituteItem['category']) ?? 'engineering'
      };
    });
  }

  getInstituteDetails() { return localCms.getInstituteDetails(); }
  getInstituteBySlug(slug: string) { return localCms.getInstituteBySlug(slug); }
  getDepartmentMeta(instituteSlug: string, deptSlug: string) { return localCms.getDepartmentMeta(instituteSlug, deptSlug); }

  async getPrograms(instituteSlug?: string): Promise<EducationalProgram[]> {
    const docs = await this.fetchCollection<Record<string, unknown>>('/api/programs?limit=200');
    if (!docs?.length) return localCms.getPrograms(instituteSlug);
    return localCms.getPrograms(instituteSlug);
  }

  getNmtRules() { return localCms.getNmtRules(); }

  async getNews(): Promise<FullNewsItem[]> {
    const docs = await this.fetchCollection<Record<string, unknown>>('/api/news?limit=20');
    if (!docs?.length) return localCms.getNews();
    return localCms.getNews();
  }

  getNewsBySlug(slug: string) { return localCms.getNewsBySlug(slug); }

  async getEvents(): Promise<FullEventItem[]> {
    const docs = await this.fetchCollection<Record<string, unknown>>('/api/events?limit=20');
    if (!docs?.length) return localCms.getEvents();
    return localCms.getEvents();
  }

  getCoreServices() { return localCms.getCoreServices(); }
  getRankings() { return localCms.getRankings(); }
  getHubPage(slug: string, locale: Locale) { return localCms.getHubPage(slug, locale); }
  getCompliancePage(slug: string) { return localCms.getCompliancePage(slug); }

  async getCampusBuildings(): Promise<CampusBuilding[]> {
    const docs = await this.fetchCollection<Record<string, unknown>>('/api/campus-buildings?limit=100');
    if (!docs?.length) return localCms.getCampusBuildings();
    return localCms.getCampusBuildings();
  }

  async getAdmissionsFaq(): Promise<AdmissionsFaqItem[]> {
    const docs = await this.fetchCollection<Record<string, unknown>>('/api/admissions-faq?limit=50');
    if (!docs?.length) return localCms.getAdmissionsFaq();
    return localCms.getAdmissionsFaq();
  }

  async getErasmusProjects(): Promise<ErasmusProject[]> {
    const docs = await this.fetchCollection<Record<string, unknown>>('/api/erasmus-projects?limit=50');
    if (!docs?.length) return localCms.getErasmusProjects();
    return localCms.getErasmusProjects();
  }

  getSearchEntries(locale: Locale, groups: SearchGroupLabels) {
    return localCms.getSearchEntries(locale, groups);
  }
}
