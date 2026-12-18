import type { Locale } from '@/lib/i18n/navigation';
import type {
  InstituteCategory,
  InstituteItem,
  ProgramItem,
  SearchEntry,
  ServiceItem
} from '@/lib/data/institutes';
import type { NmtProgramRule } from '@/lib/admissions/nmt';
import type { CampusBuilding, CampusBuildingType } from '@/data/campus';
import type { CompliancePageDef } from '@/data/compliance';
import type { DepartmentMeta } from '@/data/departments-meta';
import type { ErasmusProject } from '@/data/erasmus';
import type { AdmissionsFaqItem, FaqCategory } from '@/data/faq';
import type {
  InstituteDepartment,
  InstituteDetail,
  InstituteDocument,
  InstitutePartner
} from '@/data/institutes-detail';
import type { FullEventItem, FullNewsItem, NewsCategory } from '@/data/news-full';
import type { HubPageDef, RankingEntry } from '@/data/pages';
import type { DegreeLevel, EducationalProgram, StudyForm } from '@/data/programs';

export type {
  AdmissionsFaqItem,
  CampusBuilding,
  CampusBuildingType,
  CompliancePageDef,
  DegreeLevel,
  DepartmentMeta,
  EducationalProgram,
  ErasmusProject,
  FaqCategory,
  FullEventItem,
  FullNewsItem,
  HubPageDef,
  InstituteCategory,
  InstituteDepartment,
  InstituteDetail,
  InstituteDocument,
  InstituteItem,
  InstitutePartner,
  Locale,
  NewsCategory,
  NmtProgramRule,
  ProgramItem,
  RankingEntry,
  SearchEntry,
  ServiceItem,
  StudyForm
};

export type CmsProviderName = 'local' | 'drupal11' | 'payload';

export interface SearchGroupLabels {
  services: string;
  institutes: string;
  programs: string;
}

export interface CmsProvider {
  readonly name: CmsProviderName;
  getInstitutes(): Promise<InstituteItem[]>;
  getInstituteDetails(): Promise<InstituteDetail[]>;
  getInstituteBySlug(slug: string): Promise<InstituteDetail | undefined>;
  getDepartmentMeta(instituteSlug: string, deptSlug: string): Promise<DepartmentMeta | undefined>;
  getPrograms(instituteSlug?: string): Promise<EducationalProgram[]>;
  getNmtRules(): Promise<NmtProgramRule[]>;
  getNews(): Promise<FullNewsItem[]>;
  getNewsBySlug(slug: string): Promise<FullNewsItem | undefined>;
  getEvents(): Promise<FullEventItem[]>;
  getCoreServices(): Promise<ServiceItem[]>;
  getRankings(): Promise<RankingEntry[]>;
  getHubPage(slug: string, locale: Locale): Promise<HubPageDef | undefined>;
  getCompliancePage(slug: string): Promise<CompliancePageDef | undefined>;
  getCampusBuildings(): Promise<CampusBuilding[]>;
  getAdmissionsFaq(): Promise<AdmissionsFaqItem[]>;
  getErasmusProjects(): Promise<ErasmusProject[]>;
  getSearchEntries(locale: Locale, groups: SearchGroupLabels): Promise<SearchEntry[]>;
}
