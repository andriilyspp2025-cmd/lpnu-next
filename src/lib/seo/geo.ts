import { getCms } from '@/lib/cms/adapter';
import { LAST_MODIFIED_ISO } from './schema';

export type RagChunkType =
  | 'institute'
  | 'department'
  | 'program'
  | 'nmt'
  | 'faq'
  | 'campus'
  | 'news'
  | 'event'
  | 'erasmus'
  | 'ranking'
  | 'compliance'
  | 'service';

export interface RagChunk {
  id: string;
  type: RagChunkType;
  locale: 'uk' | 'en' | 'bilingual';
  title: string;
  url: string;
  sourceUrl?: string;
  content: string;
  metadata: Record<string, string | number | boolean | string[]>;
}

export interface RagFeedResponse {
  schemaVersion: '1.0.0';
  generator: 'lpnu-next';
  provider: string;
  generatedAt: string;
  siteUrl: string;
  totalChunks: number;
  countsByType: Record<string, number>;
  chunks: RagChunk[];
}

const COMPLIANCE_SLUGS = ['accessibility', 'transparency', 'privacy'] as const;

function abs(origin: string, path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${origin}${path.startsWith('/') ? path : `/${path}`}`;
}

export async function buildLlmsTxt(origin: string): Promise<string> {
  const cms = getCms();
  const [institutes, programs, campus] = await Promise.all([
    cms.getInstitutes(),
    cms.getPrograms(),
    cms.getCampusBuildings()
  ]);

  const lines: string[] = [
    '# Національний університет «Львівська політехніка» (Lviv Polytechnic National University)',
    '',
    '> Official decoupled, accessible (WCAG 2.1 AA / EN 301 549), AI-ready web portal of Lviv Polytechnic National University — founded in 1816 in Lviv, Ukraine.',
    '',
    `Key facts: 17 academic & research institutes | ${programs.length} featured degree programs | ${campus.length} mapped campus buildings, libraries & dormitories | 32,651 students | #3 in Ukraine (THE WUR 2027) | ISO 9001:2015.`,
    `Updated: ${LAST_MODIFIED_ISO}`,
    '',
    '## Core Sections (UK / EN)',
    `- [Головна (UK)](${origin}/) | [Home (EN)](${origin}/en)`,
    `- [Про університет](${origin}/about) | [About](${origin}/en/about)`,
    `- [Інститути (17)](${origin}/institutes) | [Institutes](${origin}/en/institutes)`,
    `- [Каталог освітніх програм](${origin}/programs) | [Degree Programs](${origin}/en/programs)`,
    `- [Вступнику 2027 · Калькулятор НМТ](${origin}/admissions) | [Admissions 2027](${origin}/en/admissions)`,
    `- [Студенту](${origin}/students) | [Students](${origin}/en/students)`,
    `- [Працівнику](${origin}/staff) | [Staff](${origin}/en/staff)`,
    `- [Випускнику](${origin}/alumni) | [Alumni](${origin}/en/alumni)`,
    `- [Рейтинги](${origin}/rankings) | [Rankings](${origin}/en/rankings)`,
    `- [Наука і дослідження](${origin}/science) | [Research](${origin}/en/science)`,
    `- [Проєкти та Erasmus+](${origin}/projects) | [Projects](${origin}/en/projects)`,
    `- [Новини](${origin}/news) | [News](${origin}/en/news)`,
    `- [Календар подій](${origin}/events) | [Events](${origin}/en/events)`,
    `- [Пошук по порталу](${origin}/search) | [Search](${origin}/en/search)`,
    `- [Книга пам’яті](${origin}/memory) | [Memory Book](${origin}/en/memory)`,
    `- [Публічна інформація](${origin}/transparency) | [Transparency](${origin}/en/transparency)`,
    `- [Заява про доступність](${origin}/accessibility) | [Accessibility](${origin}/en/accessibility)`,
    `- [Політика конфіденційності](${origin}/privacy) | [Privacy](${origin}/en/privacy)`,
    '',
    '## 17 Academic & Research Institutes',
    ...institutes.map(
      (i) => `- [${i.acronymUk} / ${i.acronymEn} — ${i.nameUk}](${origin}/institutes${i.slug}): ${i.focusUk} (${i.nameEn})`
    ),
    '',
    '## Machine-Readable Endpoints (GEO / RAG / Search)',
    `- [Full LLM Knowledge Base (Markdown)](${origin}/llms-full.txt)`,
    `- [Structured RAG Feed (JSON)](${origin}/api/v1/rag-feed.json)`,
    `- [Portal Search API (JSON)](${origin}/api/search.json?q=software&locale=en)`,
    `- [XML Sitemap (UK + EN hreflang)](${origin}/sitemap.xml)`,
    `- [Security Policy (RFC 9116)](${origin}/.well-known/security.txt)`,
    '',
    '## Official University Ecosystem',
    '- Course Directory: https://directory.lpnu.ua',
    '- Admissions Portal: https://vstup.lpnu.ua',
    '- Student Cabinet: https://student.lpnu.ua',
    '- Scientific & Technical Library: https://library.lpnu.ua',
    '- Electronic Archive (ENA): https://ena.lpnu.ua',
    '- Contact: coffice@lpnu.ua | Admissions: entrance@lpnu.ua | Dispatcher: +38 032 258-20-09 | 12 Stepana Bandery St., Lviv, 79013, Ukraine'
  ];

  return lines.join('\n') + '\n';
}

export async function buildLlmsFullTxt(origin: string): Promise<string> {
  const cms = getCms();
  const [
    instituteDetails,
    programs,
    nmtRules,
    faqItems,
    campus,
    erasmus,
    rankings,
    news,
    events
  ] = await Promise.all([
    cms.getInstituteDetails(),
    cms.getPrograms(),
    cms.getNmtRules(),
    cms.getAdmissionsFaq(),
    cms.getCampusBuildings(),
    cms.getErasmusProjects(),
    cms.getRankings(),
    cms.getNews(),
    cms.getEvents()
  ]);

  const deptMetaMap = new Map<string, Awaited<ReturnType<typeof cms.getDepartmentMeta>>>();
  for (const inst of instituteDetails) {
    for (const d of inst.departments) {
      if (!d.slug) continue;
      deptMetaMap.set(`${inst.slug}/${d.slug}`, await cms.getDepartmentMeta(inst.slug, d.slug));
    }
  }

  const lines: string[] = [
    '# Lviv Polytechnic National University — Full Structured Context',
    `Source: ${origin} | Provider: ${cms.name} | Updated: ${LAST_MODIFIED_ISO}`,
    '',
    '## University Overview',
    '- Official Name (UK): Національний університет «Львівська політехніка»',
    '- Official Name (EN): Lviv Polytechnic National University',
    '- Founded: 1816 | Address: 79013, м. Львів, вул. Степана Бандери, 12 (12 Stepana Bandery St., Lviv, Ukraine)',
    '- Students: 32,651 | Institutes: 17 | Mapped Campus Facilities: ' + campus.length,
    '- Dispatcher: +38 032 258-20-09 | Chancellery: coffice@lpnu.ua | Admissions: entrance@lpnu.ua',
    '- Quality & Standards: ISO 9001:2015 | WCAG 2.1 AA / ДСТУ EN 301 549:2022',
    '',
    '## Academic Rankings',
    ...rankings.map((r) => `- ${r.systemEn} (${r.year}): ${r.rankEn}, ${r.scopeEn} — ${r.noteUk} / ${r.noteEn}`),
    '',
    `## Institutes & Departments (${instituteDetails.length} institutes)`
  ];

  for (const inst of instituteDetails) {
    lines.push(
      '',
      `### ${inst.acronymUk} / ${inst.acronymEn} — ${inst.nameUk} (${inst.nameEn})`,
      `- URL: ${origin}/institutes${inst.slug} (EN: ${origin}/en/institutes${inst.slug})`,
      `- Director: ${inst.directorTitleUk} ${inst.directorNameUk} (${inst.directorNameEn})`,
      `- Address: ${inst.buildingUk} / ${inst.buildingEn}`,
      `- Email: ${inst.email} | Phones: ${inst.phones.map((p) => p.number).join(', ')}`,
      `- Overview: ${inst.overviewUk}`,
      `- Departments (${inst.departments.length}):`
    );
    for (const d of inst.departments) {
      const meta = d.slug ? deptMetaMap.get(`${inst.slug}/${d.slug}`) : undefined;
      const head = meta?.headUk ? ` | Head: ${meta.headUk}` : '';
      const email = meta?.emails[0] ? ` | Email: ${meta.emails[0]}` : '';
      const url = d.slug ? `${origin}/institutes${inst.slug}/${d.slug}` : d.officialUrl;
      lines.push(`  - [${d.code}] ${d.nameUk} (${d.nameEn}) — ${url}${head}${email}`);
    }
  }

  lines.push('', `## Degree Programs (${programs.length})`);
  for (const p of programs) {
    lines.push(
      `- [${p.code} · ${p.degree}] ${p.titleUk} / ${p.titleEn} | Inst: ${p.instituteSlug} | Duration: ${p.durationUk} | Tuition: ${p.tuitionUahPerYear} UAH/yr | Quota: ${p.licensedQuota} — ${p.summaryUk}`
    );
  }

  lines.push('', `## NMT Weight Coefficients (${nmtRules.length} tracks)`);
  for (const n of nmtRules) {
    const k4Str = Object.entries(n.k4).map(([subj, w]) => `${subj}=${w}`).join(', ');
    lines.push(
      `- ${n.code} ${n.titleUk} (${n.titleEn}): k1=${n.k1}, k2=${n.k2}, k3=${n.k3}, k4={${k4Str}}, gkEligible=${n.gkEligible ? 'yes' : 'no'}, minScore=${n.minScore ?? 130}`
    );
  }

  lines.push('', `## Admissions FAQ (${faqItems.length})`);
  for (const f of faqItems) {
    lines.push(`- Q: ${f.questionUk} | A: ${f.answerUk}`);
  }

  lines.push('', `## Campus Facilities (${campus.length})`);
  for (const b of campus) {
    lines.push(
      `- [${b.type}] ${b.codeUk} — ${b.nameUk} (${b.addressUk}) | GPS: ${b.lat}, ${b.lng} | Shelter: ${b.hasShelter ? 'yes' : 'no'} (${b.shelterNoteUk}) | Step-free: ${b.accessibleEntrance ? 'yes' : 'no'}`
    );
  }

  lines.push('', `## Erasmus+ & International Projects (${erasmus.length})`);
  for (const pr of erasmus) {
    lines.push(`- ${pr.acronym} (${pr.program}): ${pr.titleUk} — ${pr.focusUk} | ${pr.url}`);
  }

  lines.push('', `## Recent News (${news.length})`);
  for (const n of news) {
    lines.push(`- [${n.dateEn}] ${n.titleUk} — ${n.summaryUk} | ${origin}/news/${n.slug}`);
  }

  lines.push('', `## Upcoming Events (${events.length})`);
  for (const ev of events) {
    lines.push(`- [${ev.day} ${ev.monthEn}, ${ev.time}] ${ev.titleUk} @ ${ev.locationUk} — ${ev.summaryUk}`);
  }

  return lines.join('\n') + '\n';
}

export async function buildRagFeed(
  origin: string,
  opts: { locale?: 'uk' | 'en' | 'all'; type?: string } = {}
): Promise<RagFeedResponse> {
  const cms = getCms();
  const localeFilter = opts.locale ?? 'all';
  const typeFilter = (opts.type ?? '').trim().toLowerCase();

  const [
    instituteDetails,
    programs,
    nmtRules,
    faqItems,
    campus,
    erasmus,
    rankings,
    news,
    events,
    services,
    compliancePages
  ] = await Promise.all([
    cms.getInstituteDetails(),
    cms.getPrograms(),
    cms.getNmtRules(),
    cms.getAdmissionsFaq(),
    cms.getCampusBuildings(),
    cms.getErasmusProjects(),
    cms.getRankings(),
    cms.getNews(),
    cms.getEvents(),
    cms.getCoreServices(),
    Promise.all(COMPLIANCE_SLUGS.map((slug) => cms.getCompliancePage(slug)))
  ]);

  const chunks: RagChunk[] = [];
  const push = (chunk: RagChunk) => {
    if (localeFilter !== 'all' && chunk.locale !== 'bilingual' && chunk.locale !== localeFilter) return;
    if (typeFilter && typeFilter !== 'all' && chunk.type !== typeFilter) return;
    chunks.push(chunk);
  };

  for (const inst of instituteDetails) {
    push({
      id: `inst:${inst.slug.slice(1)}`,
      type: 'institute',
      locale: 'bilingual',
      title: `${inst.acronymUk} / ${inst.acronymEn} — ${inst.nameUk}`,
      url: abs(origin, `/institutes${inst.slug}`),
      content: `${inst.nameUk} (${inst.nameEn}, ${inst.acronymUk}/${inst.acronymEn}). Director: ${inst.directorTitleUk} ${inst.directorNameUk}. Address: ${inst.buildingUk}. Email: ${inst.email}. Phones: ${inst.phones.map((p) => p.number).join(', ')}. ${inst.overviewUk} ${inst.overviewEn}`,
      metadata: {
        slug: inst.slug,
        acronymUk: inst.acronymUk,
        acronymEn: inst.acronymEn,
        email: inst.email,
        departmentCount: inst.departments.length
      }
    });

    for (const d of inst.departments) {
      if (!d.slug) continue;
      const meta = await cms.getDepartmentMeta(inst.slug, d.slug);
      push({
        id: `dept:${inst.slug.slice(1)}:${d.slug}`,
        type: 'department',
        locale: 'bilingual',
        title: `${d.code} — ${d.nameUk} (${inst.acronymUk})`,
        url: abs(origin, `/institutes${inst.slug}/${d.slug}`),
        sourceUrl: meta?.officialUrl || d.officialUrl,
        content: `${d.nameUk} (${d.nameEn}), code ${d.code}, institute ${inst.acronymUk}. Head: ${meta?.headUk || inst.directorNameUk}. Address: ${meta?.addressUk || inst.buildingUk}. Email: ${meta?.emails[0] || inst.email}. ${meta?.summaryUk || ''}`.trim(),
        metadata: {
          instituteSlug: inst.slug,
          code: d.code,
          deptSlug: d.slug,
          email: meta?.emails[0] || inst.email
        }
      });
    }
  }

  for (const p of programs) {
    push({
      id: `prog:${p.id}`,
      type: 'program',
      locale: 'bilingual',
      title: `${p.code} — ${p.titleUk} (${p.degree})`,
      url: abs(origin, `/programs?q=${encodeURIComponent(p.code)}`),
      content: `${p.titleUk} (${p.titleEn}), specialty ${p.code}, degree ${p.degree}, institute ${p.instituteSlug}, duration ${p.durationUk} (${p.durationEn}), forms: ${p.forms.join(', ')}, tuition: ${p.tuitionUahPerYear} UAH/year, licensed quota: ${p.licensedQuota}. ${p.summaryUk} ${p.summaryEn}`,
      metadata: {
        code: p.code,
        degree: p.degree,
        instituteSlug: p.instituteSlug,
        tuitionUahPerYear: p.tuitionUahPerYear,
        licensedQuota: p.licensedQuota,
        forms: p.forms
      }
    });
  }

  for (const n of nmtRules) {
    const k4Max = Math.max(...Object.values(n.k4));
    const k4Str = Object.entries(n.k4).map(([subj, w]) => `${subj}=${w}`).join(', ');
    push({
      id: `nmt:${n.id}`,
      type: 'nmt',
      locale: 'bilingual',
      title: `NMT ${n.code} — ${n.titleUk}`,
      url: abs(origin, '/admissions'),
      content: `NMT weights for ${n.code} ${n.titleUk} (${n.titleEn}): k1=${n.k1}, k2=${n.k2}, k3=${n.k3}, k4={${k4Str}}, k4max=${k4Max}, gkEligible=${n.gkEligible ? 'yes' : 'no'}, minimum score ${n.minScore ?? 130}.`,
      metadata: { code: n.code, k1: n.k1, k2: n.k2, k3: n.k3, k4max: k4Max, gkEligible: n.gkEligible, minScore: n.minScore ?? 130 }
    });
  }

  for (const f of faqItems) {
    push({
      id: `faq:${f.id}`,
      type: 'faq',
      locale: 'bilingual',
      title: f.questionUk,
      url: abs(origin, '/admissions#faq'),
      content: `UK: ${f.questionUk} — ${f.answerUk} EN: ${f.questionEn} — ${f.answerEn}`,
      metadata: { category: f.category }
    });
  }

  for (const b of campus) {
    push({
      id: `campus:${b.id}`,
      type: 'campus',
      locale: 'bilingual',
      title: `${b.codeUk} — ${b.nameUk}`,
      url: abs(origin, '/students#campus-map'),
      content: `${b.nameUk} (${b.nameEn}), ${b.addressUk} (${b.addressEn}). Coordinates: ${b.lat}, ${b.lng}. Shelter: ${b.hasShelter ? 'yes' : 'no'} — ${b.shelterNoteUk}. Step-free entrance: ${b.accessibleEntrance ? 'yes' : 'no'}. ${b.summaryUk}`,
      metadata: {
        buildingType: b.type,
        lat: b.lat,
        lng: b.lng,
        hasShelter: b.hasShelter,
        accessibleEntrance: b.accessibleEntrance
      }
    });
  }

  for (const n of news) {
    push({
      id: `news:${n.slug}`,
      type: 'news',
      locale: 'bilingual',
      title: n.titleUk,
      url: abs(origin, `/news/${n.slug}`),
      sourceUrl: n.sourceUrl,
      content: `${n.titleUk} (${n.titleEn}). Date: ${n.dateEn}. ${n.summaryUk} ${n.paragraphsUk.join(' ')}`,
      metadata: { category: n.category, dateEn: n.dateEn }
    });
  }

  for (const ev of events) {
    push({
      id: `event:${ev.id}`,
      type: 'event',
      locale: 'bilingual',
      title: ev.titleUk,
      url: abs(origin, ev.href.startsWith('/') ? ev.href : '/events'),
      sourceUrl: /^https?:\/\//i.test(ev.href) ? ev.href : undefined,
      content: `${ev.titleUk} (${ev.titleEn}). ${ev.day} ${ev.monthEn}, ${ev.time}. Location: ${ev.locationUk}. ${ev.summaryUk}`,
      metadata: { category: ev.categoryEn, day: ev.day, monthEn: ev.monthEn }
    });
  }

  for (const pr of erasmus) {
    push({
      id: `erasmus:${pr.id}`,
      type: 'erasmus',
      locale: 'bilingual',
      title: `${pr.acronym} — ${pr.titleUk}`,
      url: abs(origin, '/projects#erasmus'),
      sourceUrl: pr.url,
      content: `${pr.acronym} (${pr.program}): ${pr.titleUk} (${pr.titleEn}). ${pr.focusUk} ${pr.focusEn}`,
      metadata: { acronym: pr.acronym, program: pr.program }
    });
  }

  for (const r of rankings) {
    const idSlug = `${r.systemEn}-${r.year}`.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    push({
      id: `ranking:${idSlug}`,
      type: 'ranking',
      locale: 'bilingual',
      title: `${r.systemEn} (${r.year})`,
      url: abs(origin, '/rankings'),
      sourceUrl: r.sourceUrl,
      content: `${r.systemEn} (${r.year}): ${r.rankEn}, ${r.scopeEn}. ${r.noteUk} ${r.noteEn}`,
      metadata: { year: r.yearNum, uaRankNum: r.uaRankNum, globalRankNum: r.globalRankNum }
    });
  }

  for (const cp of compliancePages) {
    if (!cp) continue;
    push({
      id: `compliance:${cp.slug}`,
      type: 'compliance',
      locale: 'bilingual',
      title: cp.titleUk,
      url: abs(origin, cp.canonicalUk),
      content: `${cp.titleUk} (${cp.titleEn}). ${cp.leadUk} ${cp.sections.map((s) => `${s.titleUk}: ${s.bodyUk}`).join(' ')}`,
      metadata: { slug: cp.slug }
    });
  }

  for (const s of services) {
    push({
      id: `service:${s.href.replace(/[^a-z0-9]+/gi, '-')}`,
      type: 'service',
      locale: 'bilingual',
      title: `${s.titleUk} (${s.titleEn})`,
      url: abs(origin, s.href),
      content: `${s.titleUk} (${s.titleEn}): ${s.descUk} ${s.descEn}`,
      metadata: { external: Boolean(s.external) }
    });
  }

  const countsByType: Record<string, number> = {};
  for (const c of chunks) {
    countsByType[c.type] = (countsByType[c.type] ?? 0) + 1;
  }

  return {
    schemaVersion: '1.0.0',
    generator: 'lpnu-next',
    provider: cms.name,
    generatedAt: new Date().toISOString(),
    siteUrl: origin,
    totalChunks: chunks.length,
    countsByType,
    chunks
  };
}
