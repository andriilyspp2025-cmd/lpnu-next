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

interface JsonApiResource<T = Record<string, unknown>> {
  id: string;
  attributes?: T;
}

interface JsonApiCollection<T = Record<string, unknown>> {
  data?: JsonApiResource<T>[];
}

export class Drupal11CmsProvider implements CmsProvider {
  readonly name = 'drupal11' as const;
  private readonly baseUrl = readCmsEnv('DRUPAL_BASE_URL').replace(/\/$/, '');
  private readonly token = readCmsEnv('DRUPAL_API_TOKEN');

  private async fetchCollection<T>(endpoint: string): Promise<JsonApiResource<T>[] | null> {
    if (!this.baseUrl) return null;
    try {
      const headers: Record<string, string> = { Accept: 'application/vnd.api+json' };
      if (this.token) headers.Authorization = `Bearer ${this.token}`;
      const res = await fetch(`${this.baseUrl}${endpoint}`, {
        headers,
        signal: AbortSignal.timeout(5000)
      });
      if (!res.ok) return null;
      const body = (await res.json()) as JsonApiCollection<T>;
      return Array.isArray(body.data) ? body.data : null;
    } catch {
      return null;
    }
  }

  async getInstitutes(): Promise<InstituteItem[]> {
    const rows = await this.fetchCollection<Record<string, unknown>>('/jsonapi/node/institute?page[limit]=50');
    if (!rows?.length) return localCms.getInstitutes();
    return rows.map((r) => {
      const a = r.attributes ?? {};
      const slugRaw = String(a.field_slug ?? a.path ?? '/ikni');
      return {
        slug: slugRaw.startsWith('/') ? slugRaw : `/${slugRaw}`,
        acronymUk: String(a.field_acronym_uk ?? 'ІНСТ'),
        acronymEn: String(a.field_acronym_en ?? 'INST'),
        nameUk: String(a.title ?? ''),
        nameEn: String(a.field_title_en ?? a.title ?? ''),
        focusUk: String(a.field_focus_uk ?? ''),
        focusEn: String(a.field_focus_en ?? ''),
        category: (a.field_category as InstituteItem['category']) ?? 'engineering'
      };
    });
  }

  getInstituteDetails() { return localCms.getInstituteDetails(); }
  getInstituteBySlug(slug: string) { return localCms.getInstituteBySlug(slug); }
  getDepartmentMeta(instituteSlug: string, deptSlug: string) { return localCms.getDepartmentMeta(instituteSlug, deptSlug); }

  async getPrograms(instituteSlug?: string): Promise<EducationalProgram[]> {
    const rows = await this.fetchCollection<Record<string, unknown>>('/jsonapi/node/educational_program?page[limit]=200');
    if (!rows?.length) return localCms.getPrograms(instituteSlug);
    const local = await localCms.getPrograms(instituteSlug);
    return local.length > 0 ? local : [];
  }

  getNmtRules() { return localCms.getNmtRules(); }

  async getNews(): Promise<FullNewsItem[]> {
    const rows = await this.fetchCollection<Record<string, unknown>>('/jsonapi/node/news?sort=-created&page[limit]=20');
    if (!rows?.length) return localCms.getNews();
    return localCms.getNews();
  }

  getNewsBySlug(slug: string) { return localCms.getNewsBySlug(slug); }

  async getEvents(): Promise<FullEventItem[]> {
    const rows = await this.fetchCollection<Record<string, unknown>>('/jsonapi/node/event?page[limit]=20');
    if (!rows?.length) return localCms.getEvents();
    return localCms.getEvents();
  }

  getCoreServices() { return localCms.getCoreServices(); }
  getRankings() { return localCms.getRankings(); }
  getHubPage(slug: string, locale: Locale) { return localCms.getHubPage(slug, locale); }
  getCompliancePage(slug: string) { return localCms.getCompliancePage(slug); }

  async getCampusBuildings(): Promise<CampusBuilding[]> {
    const rows = await this.fetchCollection<Record<string, unknown>>('/jsonapi/node/campus_building?page[limit]=100');
    if (!rows?.length) return localCms.getCampusBuildings();
    return localCms.getCampusBuildings();
  }

  async getAdmissionsFaq(): Promise<AdmissionsFaqItem[]> {
    const rows = await this.fetchCollection<Record<string, unknown>>('/jsonapi/node/faq?page[limit]=50');
    if (!rows?.length) return localCms.getAdmissionsFaq();
    return localCms.getAdmissionsFaq();
  }

  async getErasmusProjects(): Promise<ErasmusProject[]> {
    const rows = await this.fetchCollection<Record<string, unknown>>('/jsonapi/node/erasmus_project?page[limit]=50');
    if (!rows?.length) return localCms.getErasmusProjects();
    return localCms.getErasmusProjects();
  }

  getSearchEntries(locale: Locale, groups: SearchGroupLabels) {
    return localCms.getSearchEntries(locale, groups);
  }
}
