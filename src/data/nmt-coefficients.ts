export type FourthSubject = 'foreign' | 'physics' | 'chemistry' | 'biology' | 'geography' | 'ukrlit';

export interface FourthSubjectOption {
  id: FourthSubject;
  labelUk: string;
  labelEn: string;
}

export const FOURTH_SUBJECTS: FourthSubjectOption[] = [
  { id: 'foreign', labelUk: 'Іноземна мова', labelEn: 'Foreign Language' },
  { id: 'physics', labelUk: 'Фізика', labelEn: 'Physics' },
  { id: 'chemistry', labelUk: 'Хімія', labelEn: 'Chemistry' },
  { id: 'biology', labelUk: 'Біологія', labelEn: 'Biology' },
  { id: 'geography', labelUk: 'Географія', labelEn: 'Geography' },
  { id: 'ukrlit', labelUk: 'Українська література', labelEn: 'Ukrainian Literature' }
];

export interface NmtProgramRule {
  id: string;
  code: string;
  titleUk: string;
  titleEn: string;
  instituteSlug: string;
  k1: number;
  k2: number;
  k3: number;
  k4: Record<FourthSubject, number>;
  kt?: number;
  tkMin?: number;
  minScore?: number;
  subjectMins?: { p1?: number; p2?: number; p3?: number; foreign?: number };
  gkEligible: boolean;
}

const ENG_W = { foreign: 0.3, biology: 0.2, physics: 0.5, chemistry: 0.3, ukrlit: 0.2, geography: 0.2 };
const IT_W = { foreign: 0.3, biology: 0.2, physics: 0.4, chemistry: 0.3, ukrlit: 0.2, geography: 0.2 };
const ECON_W = { foreign: 0.25, biology: 0.2, physics: 0.3, chemistry: 0.3, ukrlit: 0.25, geography: 0.35 };
const ARCH_W = { foreign: 0.1, biology: 0.1, physics: 0.1, chemistry: 0.1, ukrlit: 0.1, geography: 0.1 };
const DESIGN_W = { foreign: 0.2, biology: 0.2, physics: 0.2, chemistry: 0.2, ukrlit: 0.2, geography: 0.2 };
const LAW_W = { foreign: 0.5, biology: 0.2, physics: 0.3, chemistry: 0.3, ukrlit: 0.4, geography: 0.3 };

export const NMT_PROGRAMS: NmtProgramRule[] = [
  { id: 'F2', code: 'F2 / 121', titleUk: 'Інженерія програмного забезпечення', titleEn: 'Software Engineering', instituteSlug: '/ikni', k1: 0.3, k2: 0.5, k3: 0.2, k4: IT_W, minScore: 150, subjectMins: { p2: 150, foreign: 140 }, gkEligible: false },
  { id: 'F3-AI', code: 'F3 / 122', titleUk: 'Комп’ютерні науки (Системи штучного інтелекту)', titleEn: 'Computer Science (AI Systems)', instituteSlug: '/ikni', k1: 0.3, k2: 0.5, k3: 0.2, k4: IT_W, minScore: 145, subjectMins: { p2: 150 }, gkEligible: false },
  { id: 'F3-VR', code: 'F3 / 122', titleUk: 'Комп’ютерні науки (VR / Смарт-системи)', titleEn: 'Computer Science (VR / Smart Systems)', instituteSlug: '/ikni', k1: 0.3, k2: 0.5, k3: 0.2, k4: IT_W, minScore: 140, subjectMins: { p2: 140 }, gkEligible: false },
  { id: 'F4', code: 'F4 / 124', titleUk: 'Системний аналіз та наука про дані', titleEn: 'Systems Analysis and Data Science', instituteSlug: '/ikni', k1: 0.3, k2: 0.5, k3: 0.2, k4: IT_W, minScore: 135, subjectMins: { p2: 140 }, gkEligible: false },
  { id: 'F6', code: 'F6 / 126', titleUk: 'Інформаційні системи і технології', titleEn: 'Information Systems and Technologies', instituteSlug: '/ikni', k1: 0.3, k2: 0.5, k3: 0.2, k4: IT_W, minScore: 130, subjectMins: { p2: 135 }, gkEligible: false },
  { id: 'B11.10', code: 'B11.10 / 035', titleUk: 'Філологія (Прикладна лінгвістика)', titleEn: 'Philology (Applied Linguistics)', instituteSlug: '/ikni', k1: 0.5, k2: 0.25, k3: 0.25, k4: { foreign: 0.5, biology: 0.2, physics: 0.3, chemistry: 0.3, ukrlit: 0.5, geography: 0.25 }, minScore: 140, subjectMins: { p1: 140, foreign: 140 }, gkEligible: false },
  { id: 'F5', code: 'F5 / 125', titleUk: 'Кібербезпека та захист інформації', titleEn: 'Cybersecurity & Info Protection', instituteSlug: '/ikta', k1: 0.3, k2: 0.5, k3: 0.2, k4: IT_W, subjectMins: { p2: 110 }, gkEligible: false },
  { id: 'F7', code: 'F7 / 123', titleUk: 'Комп’ютерна інженерія', titleEn: 'Computer Engineering', instituteSlug: '/ikta', k1: 0.3, k2: 0.5, k3: 0.2, k4: IT_W, subjectMins: { p2: 110 }, gkEligible: false },
  { id: 'G6', code: 'G6 / 175', titleUk: 'Інформаційно-вимірювальні технології', titleEn: 'Information-Measuring Technologies', instituteSlug: '/ikta', k1: 0.3, k2: 0.5, k3: 0.2, k4: ENG_W, gkEligible: true },
  { id: 'G5', code: 'G5 / 172', titleUk: 'Електроніка, електронні комунікації та радіотехніка', titleEn: 'Electronics & Telecommunications', instituteSlug: '/ikte', k1: 0.3, k2: 0.5, k3: 0.2, k4: ENG_W, gkEligible: true },
  { id: 'G17', code: 'G17 / 191', titleUk: 'Архітектура та містобудування (ТК)', titleEn: 'Architecture & Urban Planning (Creative Exam)', instituteSlug: '/iard', k1: 0.1, k2: 0.1, k3: 0.1, k4: ARCH_W, kt: 0.7, tkMin: 124, gkEligible: false },
  { id: 'B2.01', code: 'B2.01 / 022', titleUk: 'Дизайн (Графічний / Середовища, ТК)', titleEn: 'Design (Graphic / Spatial, Creative Exam)', instituteSlug: '/iard', k1: 0.25, k2: 0.2, k3: 0.2, k4: DESIGN_W, kt: 0.7, tkMin: 124, gkEligible: false },
  { id: 'G19', code: 'G19 / 192', titleUk: 'Будівництво та цивільна інженерія', titleEn: 'Civil & Structural Engineering', instituteSlug: '/ibib', k1: 0.3, k2: 0.5, k3: 0.2, k4: ENG_W, gkEligible: true },
  { id: 'G18', code: 'G18 / 193', titleUk: 'Геодезія та землеустрій', titleEn: 'Geodesy & Land Management', instituteSlug: '/igdg', k1: 0.3, k2: 0.5, k3: 0.2, k4: { foreign: 0.3, biology: 0.2, physics: 0.4, chemistry: 0.3, ukrlit: 0.2, geography: 0.3 }, gkEligible: false },
  { id: 'E4', code: 'E4 / 103', titleUk: 'Науки про Землю', titleEn: 'Earth Sciences', instituteSlug: '/igdg', k1: 0.3, k2: 0.5, k3: 0.2, k4: { foreign: 0.3, biology: 0.35, physics: 0.5, chemistry: 0.5, ukrlit: 0.2, geography: 0.5 }, gkEligible: true },
  { id: 'G3', code: 'G3 / 141', titleUk: 'Електрична інженерія', titleEn: 'Electrical Power Engineering', instituteSlug: '/iesk', k1: 0.3, k2: 0.5, k3: 0.2, k4: ENG_W, gkEligible: true },
  { id: 'G7', code: 'G7 / 174', titleUk: 'Автоматизація, КІТ та робототехніка', titleEn: 'Automation, CIT & Robotics', instituteSlug: '/iesk', k1: 0.3, k2: 0.5, k3: 0.2, k4: ENG_W, gkEligible: true },
  { id: 'G9', code: 'G9 / 131', titleUk: 'Прикладна механіка', titleEn: 'Applied Mechanics', instituteSlug: '/imit', k1: 0.3, k2: 0.5, k3: 0.2, k4: ENG_W, gkEligible: true },
  { id: 'G12', code: 'G12 / 134', titleUk: 'Авіаційна та ракетно-космічна техніка (БПЛА)', titleEn: 'Aviation & Unmanned Aerial Systems', instituteSlug: '/imit', k1: 0.3, k2: 0.5, k3: 0.2, k4: ENG_W, gkEligible: true },
  { id: 'J8', code: 'J8 / 274', titleUk: 'Автомобільний транспорт', titleEn: 'Automotive Transport', instituteSlug: '/imit', k1: 0.3, k2: 0.5, k3: 0.2, k4: { foreign: 0.5, biology: 0.2, physics: 0.4, chemistry: 0.3, ukrlit: 0.2, geography: 0.2 }, gkEligible: true },
  { id: 'G1', code: 'G1 / 161', titleUk: 'Хімічні технології та інженерія', titleEn: 'Chemical Technologies & Engineering', instituteSlug: '/ikhkht', k1: 0.3, k2: 0.5, k3: 0.2, k4: { foreign: 0.3, biology: 0.3, physics: 0.3, chemistry: 0.5, ukrlit: 0.2, geography: 0.2 }, gkEligible: true },
  { id: 'G21', code: 'G21 / 162', titleUk: 'Біотехнології та біоінженерія', titleEn: 'Biotechnology & Bioengineering', instituteSlug: '/ikhkht', k1: 0.35, k2: 0.35, k3: 0.3, k4: { foreign: 0.3, biology: 0.5, physics: 0.5, chemistry: 0.5, ukrlit: 0.25, geography: 0.3 }, gkEligible: false },
  { id: 'I8', code: 'I8 / 226', titleUk: 'Фармація, промислова фармація', titleEn: 'Pharmacy & Industrial Pharmacy', instituteSlug: '/ikhkht', k1: 0.35, k2: 0.4, k3: 0.25, k4: { foreign: 0.4, biology: 0.5, physics: 0.5, chemistry: 0.5, ukrlit: 0.25, geography: 0.25 }, minScore: 140, gkEligible: false },
  { id: 'G20', code: 'G20 / 186', titleUk: 'Видавництво та поліграфія', titleEn: 'Publishing and Printing Media Tech', instituteSlug: '/ipmt', k1: 0.3, k2: 0.5, k3: 0.2, k4: { foreign: 0.3, biology: 0.2, physics: 0.5, chemistry: 0.5, ukrlit: 0.2, geography: 0.2 }, minScore: 115, gkEligible: false },
  { id: 'C1.01', code: 'C1.01 / 051', titleUk: 'Економіка та цифрова економіка', titleEn: 'Economics & Digital Economy', instituteSlug: '/inem', k1: 0.35, k2: 0.4, k3: 0.25, k4: ECON_W, gkEligible: false },
  { id: 'D3', code: 'D3 / 073', titleUk: 'Менеджмент', titleEn: 'Management', instituteSlug: '/inem', k1: 0.35, k2: 0.4, k3: 0.25, k4: ECON_W, gkEligible: false },
  { id: 'D4', code: 'D4 / 281', titleUk: 'Публічне управління та адміністрування', titleEn: 'Public Management & Administration', instituteSlug: '/ivbi', k1: 0.35, k2: 0.4, k3: 0.25, k4: ECON_W, minScore: 150, gkEligible: false },
  { id: 'C3', code: 'C3 / 291', titleUk: 'Міжнародні відносини', titleEn: 'International Relations', instituteSlug: '/igsn', k1: 0.45, k2: 0.4, k3: 0.4, k4: { foreign: 0.5, biology: 0.2, physics: 0.3, chemistry: 0.3, ukrlit: 0.3, geography: 0.4 }, minScore: 150, gkEligible: false },
  { id: 'D8', code: 'D8 / 081', titleUk: 'Право', titleEn: 'Law', instituteSlug: '/ippo', k1: 0.45, k2: 0.4, k3: 0.4, k4: LAW_W, minScore: 150, gkEligible: false },
  { id: 'C4', code: 'C4 / 053', titleUk: 'Психологія', titleEn: 'Psychology', instituteSlug: '/ippo', k1: 0.35, k2: 0.4, k3: 0.25, k4: { foreign: 0.3, biology: 0.4, physics: 0.3, chemistry: 0.3, ukrlit: 0.25, geography: 0.25 }, gkEligible: false },
  { id: 'C7', code: 'C7 / 061', titleUk: 'Журналістика', titleEn: 'Journalism', instituteSlug: '/ippo', k1: 0.45, k2: 0.4, k3: 0.4, k4: LAW_W, gkEligible: false },
  { id: 'F1', code: 'F1 / 113', titleUk: 'Прикладна математика та інформатика', titleEn: 'Applied Mathematics & Informatics', instituteSlug: '/imfn', k1: 0.3, k2: 0.5, k3: 0.2, k4: IT_W, gkEligible: false },
  { id: 'E6', code: 'E6 / 105', titleUk: 'Прикладна фізика та наноматеріали', titleEn: 'Applied Physics & Nanomaterials', instituteSlug: '/imfn', k1: 0.3, k2: 0.5, k3: 0.2, k4: { foreign: 0.3, biology: 0.25, physics: 0.5, chemistry: 0.4, ukrlit: 0.2, geography: 0.2 }, gkEligible: true }
];

export interface NmtCalculationResult {
  score: number;
  k4Active: number;
  k4Max: number;
  denom: number;
  rk: number;
  gk: number;
  effectiveMin: number;
  bestSubjects: FourthSubject[];
  outOfRange: boolean;
  belowSubjectMin: boolean;
  belowTkMin: boolean;
  belowTotalMin: boolean;
}

export function calculateNmtScore(
  rule: NmtProgramRule,
  fourth: FourthSubject,
  scores: [number, number, number, number],
  tkScore: number,
  isPriority12: boolean
): NmtCalculationResult {
  const k4Active = rule.k4[fourth];
  const vals = Object.values(rule.k4);
  const k4Max = Math.max(...vals);
  const bestSubjects = (Object.entries(rule.k4) as [FourthSubject, number][])
    .filter(([, v]) => v === k4Max)
    .map(([k]) => k);

  const [s1, s2, s3, s4] = scores.map((v) => Number(v) || 0);
  const outOfRange =
    scores.some((v) => Number(v) < 100 || Number(v) > 200 || Number.isNaN(Number(v))) ||
    (rule.kt ? tkScore < 100 || tkScore > 200 || Number.isNaN(Number(tkScore)) : false);

  const clamp = (v: number) => Math.min(200, Math.max(100, Number(v) || 100));
  const p1 = clamp(s1), p2 = clamp(s2), p3 = clamp(s3), p4 = clamp(s4);
  const ptk = rule.kt ? clamp(tkScore) : 0;

  const denom = rule.k1 + rule.k2 + rule.k3 + (k4Max + k4Active) / 2 + (rule.kt ?? 0);
  const weighted =
    rule.k1 * p1 + rule.k2 * p2 + rule.k3 * p3 + k4Active * p4 + (rule.kt ? rule.kt * ptk : 0);

  const rk = 1.0;
  const gk = rule.gkEligible && isPriority12 ? 1.02 : 1.0;
  const rawScore = (weighted / denom) * rk * gk;
  const score = Math.min(200, rawScore);

  const mins = rule.subjectMins ?? {};
  const belowSubjectMin = Boolean(
    (mins.p1 && s1 < mins.p1) ||
    (mins.p2 && s2 < mins.p2) ||
    (mins.p3 && s3 < mins.p3) ||
    (mins.foreign && fourth === 'foreign' && s4 < mins.foreign)
  );
  const belowTkMin = Boolean(rule.kt && rule.tkMin && tkScore < rule.tkMin);
  const effectiveMin = rule.minScore ?? 130;
  const belowTotalMin = score < effectiveMin;

  return {
    score,
    k4Active,
    k4Max,
    denom,
    rk,
    gk,
    effectiveMin,
    bestSubjects,
    outOfRange,
    belowSubjectMin,
    belowTkMin,
    belowTotalMin
  };
}
