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
