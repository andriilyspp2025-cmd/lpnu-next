export interface InstitutePhone {
  number: string;
  labelUk?: string;
  labelEn?: string;
}

export interface InstituteSocial {
  platform: 'facebook' | 'instagram' | 'youtube' | 'tiktok' | 'whatsapp' | 'website';
  url: string;
  label: string;
}

export interface InstituteDepartment {
  code: string;
  slug?: string;
  officialUrl: string;
  nameUk: string;
  nameEn: string;
}

export interface InstituteDocument {
  titleUk: string;
  titleEn: string;
  type: 'PDF' | 'LINK';
  metaUk: string;
  metaEn: string;
  url: string;
  downloadable?: boolean;
}

export interface InstitutePartner {
  titleUk: string;
  titleEn: string;
  textUk: string;
  textEn: string;
  logo?: string;
  logoAltUk?: string;
  logoAltEn?: string;
  url?: string;
  linkLabelUk?: string;
  linkLabelEn?: string;
}

export interface InstituteRecord {
  emblem?: string;
  directorRoleUk: string;
  directorRoleEn: string;
  directorTitleUk: string;
  directorTitleEn: string;
  directorNameUk: string;
  directorNameEn: string;
  buildingUk: string;
  buildingEn: string;
  emails: string[];
  phones: InstitutePhone[];
  socials: InstituteSocial[];
  overviewUk: string;
  overviewEn: string;
  departments: InstituteDepartment[];
  partner?: InstitutePartner;
  documents: InstituteDocument[];
}
