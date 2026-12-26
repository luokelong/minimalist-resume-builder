import type {
  PaperSize,
  ResumeContact,
  ResumeContentFields,
  ResumeEducation,
  ResumeExperience,
  ResumeFormState,
  ResumeLanguage,
  ResumePresetId,
  ResumeSectionTitles,
  ResumeSkill,
  ThemeId,
  ThemeOption,
} from '../types/print';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Charcoal Classic',
    description: 'Ink-saving monochrome charcoal with crisp sans-serif',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#3F3F3F]', 'bg-[#9CA3AF]'],
  },
  {
    id: 'navy-serif',
    name: 'Navy Serif',
    description: 'Porcelain header tint, royal navy serif & warm gold rules',
    isPro: true,
    swatchClasses: ['bg-[#EEF3F9]', 'bg-[#1B3F7A]', 'bg-[#C59638]'],
  },
  {
    id: 'warm-editorial',
    name: 'Warm Editorial',
    description: 'Soft ivory paper with espresso serif & terracotta rules',
    isPro: true,
    swatchClasses: ['bg-[#FAF4EC]', 'bg-[#33241D]', 'bg-[#C45B3B]'],
  },
  {
    id: 'forest-accent',
    name: 'Forest Accent',
    description: 'Soft sage sidebar panel, pine green headings & crisp lines',
    isPro: true,
    swatchClasses: ['bg-[#EFF6F2]', 'bg-[#186344]', 'bg-[#6CA38B]'],
  },
];

export const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));

export const DEFAULT_SECTION_TITLES: ResumeSectionTitles = {
  contact: 'CONTACT',
  skills: 'SKILLS',
  education: 'EDUCATION',
  languages: 'LANGUAGES',
  profile: 'PROFILE',
  experience: 'WORK EXPERIENCE',
};

export interface ResumePresetMeta {
  id: ResumePresetId;
  label: string;
  shortLabel: string;
  roleTag: string;
  content: ResumeContentFields;
}

export const RESUME_PRESETS: ResumePresetMeta[] = [
  {
    id: 'graphic-designer',
    label: 'Graphic Designer',
    shortLabel: 'Designer',
    roleTag: 'Brand & Print',
    content: {
      fullName: 'Daniel Gallego',
      jobTitle: 'Graphic Designer',
      contact: {
        phone: '(415) 555-0194',
        email: 'daniel.gallego@studio-mail.com',
        website: 'www.danielgallego.design',
        location: 'Portland, OR',
      },
      profile:
        'Multidisciplinary graphic designer with 6+ years of experience crafting visual identities, editorial layouts, and packaging systems for consumer and lifestyle brands. Combines strong typographic craft with print-production accuracy to deliver cohesive campaigns across digital and physical touchpoints.',
      skills: [
        { id: 'sk-1', label: 'Brand Identity Systems' },
        { id: 'sk-2', label: 'Editorial & Print Layout' },
        { id: 'sk-3', label: 'Typography & Grid Design' },
        { id: 'sk-4', label: 'Packaging & Prepress' },
        { id: 'sk-5', label: 'Adobe Creative Cloud' },
        { id: 'sk-6', label: 'Figma & Design Systems' },
      ],
      education: [
        {
          id: 'ed-1',
          degree: 'B.F.A. in Graphic Design',
          institution: 'Pacific Northwest College of Art',
          period: '2016 – 2019',
          details: 'Graduated with Honors; Senior Thesis in Swiss Editorial Typography.',
        },
        {
          id: 'ed-2',
          degree: 'Certificate in Brand Strategy',
          institution: 'California Institute of the Arts',
          period: '2015 – 2016',
          details: 'Focused on visual storytelling, color systems, and art direction.',
        },
      ],
      languages: [
        { id: 'lg-1', name: 'English', level: 5 },
        { id: 'lg-2', name: 'German', level: 3 },
        { id: 'lg-3', name: 'Spanish', level: 2 },
      ],
      experiences: [
        {
          id: 'ex-1',
          position: 'Senior Graphic Designer',
          company: 'Northlight Creative Studio',
          period: '2022 – Present',
          bullets: [
            'Led complete brand identity redesigns for 14 hospitality and consumer retail clients, increasing client retainer renewals by 32%.',
            'Designed quarterly print lookbooks, packaging dielines, and point-of-sale collateral with zero press-check revisions.',
            'Built a reusable studio typography and layout template library in InDesign and Figma, cutting turnaround times by 25%.',
            'Collaborated with copywriters, photographers, and external print vendors from concept sketches through final color proofs.',
            'Mentored two junior designers through weekly critique sessions and print-production quality reviews.',
          ].join('\n'),
        },
        {
          id: 'ex-2',
          position: 'Visual & Brand Designer',
          company: 'Alder & Oak Publishing',
          period: '2019 – 2022',
          bullets: [
            'Art-directed editorial spreads, book covers, and exhibition catalogs for an independent print catalog of 30+ titles annually.',
            'Developed cohesive launch toolkits spanning print posters, email newsletters, and social media graphics.',
            'Partnered with editorial leads to standardize grid templates and accessible typographic hierarchies across four magazine series.',
            'Coordinated paper stock selection, foil stamping specs, and Pantone ink matching with regional commercial printers.',
          ].join('\n'),
        },
      ],
      sectionTitles: { ...DEFAULT_SECTION_TITLES },
    },
  },
  {
    id: 'software-engineer',
    label: 'Software Engineer',
    shortLabel: 'Engineer',
    roleTag: 'Full-Stack',
    content: {
      fullName: 'Elena Vance',
      jobTitle: 'Senior Software Engineer',
      contact: {
        phone: '(206) 555-0148',
        email: 'elena.vance@devmail.io',
        website: 'github.com/elenavance',
        location: 'Seattle, WA',
      },
      profile:
        'Full-stack software engineer with 7 years of experience architecting high-reliability web platforms, TypeScript design systems, and low-latency APIs. Focused on clean system boundaries, measurable performance gains, and pragmatic developer tooling that accelerates shipping.',
      skills: [
        { id: 'sk-1', label: 'TypeScript & React' },
        { id: 'sk-2', label: 'Node.js & Go Services' },
        { id: 'sk-3', label: 'PostgreSQL & Redis' },
        { id: 'sk-4', label: 'Distributed Systems' },
        { id: 'sk-5', label: 'CI/CD & Observability' },
        { id: 'sk-6', label: 'Web Performance & A11y' },
      ],
      education: [
        {
          id: 'ed-1',
          degree: 'B.S. in Computer Science',
          institution: 'University of Washington',
          period: '2015 – 2019',
          details: 'Dean’s List; Coursework in Distributed Systems and Databases.',
        },
        {
          id: 'ed-2',
          degree: 'AWS Solutions Architect',
          institution: 'Amazon Web Services',
          period: '2021',
          details: 'Associate certification covering scalable cloud architecture.',
        },
      ],
      languages: [
        { id: 'lg-1', name: 'English', level: 5 },
        { id: 'lg-2', name: 'French', level: 4 },
        { id: 'lg-3', name: 'Japanese', level: 2 },
      ],
      experiences: [
        {
          id: 'ex-1',
          position: 'Senior Full-Stack Engineer',
          company: 'Cascade Cloud Systems',
          period: '2022 – Present',
          bullets: [
            'Architected a real-time analytics workspace serving 180K+ monthly active users, lowering p95 query latency from 620 ms to 140 ms.',
            'Led the migration of 12 legacy frontend modules to a typed React component architecture, reducing production UI defects by 44%.',
            'Designed idempotent webhook ingestion pipelines handling 4M daily events with automated retry and dead-letter recovery.',
            'Established RFC review templates and mentored four mid-level engineers across two product squads.',
          ].join('\n'),
        },
        {
          id: 'ex-2',
          position: 'Software Engineer',
          company: 'Harborline Financial Tech',
          period: '2019 – 2022',
          bullets: [
            'Built customer onboarding and automated document verification workflows that increased completion rates by 19%.',
            'Refactored core PostgreSQL reporting queries and added covering indexes, cutting nightly batch runtime by 60%.',
            'Implemented WCAG 2.1 AA keyboard and screen-reader compliance across core account dashboards.',
            'Maintained 92% automated integration test coverage and streamlined zero-downtime deployment rollouts.',
          ].join('\n'),
        },
      ],
      sectionTitles: { ...DEFAULT_SECTION_TITLES },
    },
  },
  {
    id: 'product-manager',
    label: 'Product Manager',
    shortLabel: 'Product',
    roleTag: 'B2B SaaS',
    content: {
      fullName: 'Marcus Chen',
      jobTitle: 'Senior Product Manager',
      contact: {
        phone: '(312) 555-0172',
        email: 'marcus.chen@pmworks.co',
        website: 'linkedin.com/in/marcuschen',
        location: 'Chicago, IL',
      },
      profile:
        'Results-driven product manager with 8 years of experience scaling B2B SaaS workflow platforms from early adoption to enterprise maturity. Skilled at translating qualitative customer research and funnel telemetry into clear roadmaps that lift retention and expansion revenue.',
      skills: [
        { id: 'sk-1', label: 'Product Strategy & Roadmaps' },
        { id: 'sk-2', label: 'Customer Discovery' },
        { id: 'sk-3', label: 'SQL & Funnel Analytics' },
        { id: 'sk-4', label: 'Enterprise Go-To-Market' },
        { id: 'sk-5', label: 'Pricing & Packaging' },
        { id: 'sk-6', label: 'Cross-Functional Leadership' },
      ],
      education: [
        {
          id: 'ed-1',
          degree: 'M.B.A. in Technology Management',
          institution: 'Northwestern University',
          period: '2018 – 2020',
          details: 'Focus on SaaS economics, pricing strategy, and organizational design.',
        },
        {
          id: 'ed-2',
          degree: 'B.A. in Economics',
          institution: 'University of Michigan',
          period: '2013 – 2017',
          details: 'Minor in Statistics; Senior Capstone in Behavioral Economics.',
        },
      ],
      languages: [
        { id: 'lg-1', name: 'English', level: 5 },
        { id: 'lg-2', name: 'Mandarin', level: 5 },
        { id: 'lg-3', name: 'Spanish', level: 2 },
      ],
      experiences: [
        {
          id: 'ex-1',
          position: 'Senior Product Manager',
          company: 'Veridian Workspace Inc.',
          period: '2021 – Present',
          bullets: [
            'Owned the self-serve activation and team permissions roadmap for a $28M ARR workflow platform across 4,500+ organizations.',
            'Launched role-based approval templates after 45 customer interviews, lifting 90-day team retention from 74% to 86%.',
            'Partnered with Sales and Finance to redesign enterprise add-on tiers, generating $3.4M in net-new expansion ARR in 12 months.',
            'Aligned two engineering squads and product design around outcome-based quarterly OKRs and weekly release reviews.',
          ].join('\n'),
        },
        {
          id: 'ex-2',
          position: 'Product Manager',
          company: 'MetricFlow Analytics',
          period: '2019 – 2021',
          bullets: [
            'Spearheaded scheduled executive PDF exports and custom alert digests, becoming the #2 most-used feature within 60 days.',
            'Reduced trial-to-paid onboarding friction through guided data connectors, improving conversion by 24%.',
            'Built shared cohort dashboards in SQL and Mixpanel to give leadership real-time visibility into feature adoption.',
          ].join('\n'),
        },
      ],
      sectionTitles: { ...DEFAULT_SECTION_TITLES },
    },
  },
];

export function getPresetContent(presetId: ResumePresetId): ResumeContentFields {
  const found = RESUME_PRESETS.find((preset) => preset.id === presetId) ?? RESUME_PRESETS[0];
  return {
    fullName: found.content.fullName,
    jobTitle: found.content.jobTitle,
    contact: { ...found.content.contact },
    profile: found.content.profile,
    skills: found.content.skills.map((item) => ({ ...item })),
    education: found.content.education.map((item) => ({ ...item })),
    languages: found.content.languages.map((item) => ({ ...item })),
    experiences: found.content.experiences.map((item) => ({ ...item })),
    sectionTitles: { ...found.content.sectionTitles },
  };
}

export const DEFAULT_FORM_STATE: ResumeFormState = {
  paperSize: 'letter',
  themeId: 'ink-saver',
  ...getPresetContent('graphic-designer'),
};

function sanitizeString(value: unknown, fallback: string, maxLen: number): string {
  return typeof value === 'string' ? value.slice(0, maxLen) : fallback;
}

function sanitizeContact(raw: unknown, fallback: ResumeContact): ResumeContact {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ...fallback };
  }
  const obj = raw as Record<string, unknown>;
  return {
    phone: sanitizeString(obj.phone, fallback.phone, 40),
    email: sanitizeString(obj.email, fallback.email, 70),
    website: sanitizeString(obj.website, fallback.website, 70),
    location: sanitizeString(obj.location, fallback.location, 70),
  };
}

function sanitizeSectionTitles(
  raw: unknown,
  fallback: ResumeSectionTitles
): ResumeSectionTitles {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ...fallback };
  }
  const obj = raw as Record<string, unknown>;
  return {
    contact: sanitizeString(obj.contact, fallback.contact, 28),
    skills: sanitizeString(obj.skills, fallback.skills, 28),
    education: sanitizeString(obj.education, fallback.education, 28),
    languages: sanitizeString(obj.languages, fallback.languages, 28),
    profile: sanitizeString(obj.profile, fallback.profile, 28),
    experience: sanitizeString(obj.experience, fallback.experience, 32),
  };
}

function sanitizeSkills(raw: unknown, fallback: ResumeSkill[]): ResumeSkill[] {
  if (!Array.isArray(raw)) {
    return fallback.map((item) => ({ ...item }));
  }
  const items: ResumeSkill[] = [];
  for (let i = 0; i < Math.min(raw.length, 14); i += 1) {
    const entry = raw[i];
    if (entry && typeof entry === 'object' && !Array.isArray(entry)) {
      const obj = entry as Record<string, unknown>;
      items.push({
        id:
          typeof obj.id === 'string' && obj.id.trim().length > 0
            ? obj.id.slice(0, 32)
            : `sk-${i + 1}`,
        label: sanitizeString(obj.label, '', 48),
      });
    }
  }
  return items;
}

function sanitizeEducation(raw: unknown, fallback: ResumeEducation[]): ResumeEducation[] {
  if (!Array.isArray(raw)) {
    return fallback.map((item) => ({ ...item }));
  }
  const items: ResumeEducation[] = [];
  for (let i = 0; i < Math.min(raw.length, 5); i += 1) {
    const entry = raw[i];
    if (entry && typeof entry === 'object' && !Array.isArray(entry)) {
      const obj = entry as Record<string, unknown>;
      items.push({
        id:
          typeof obj.id === 'string' && obj.id.trim().length > 0
            ? obj.id.slice(0, 32)
            : `ed-${i + 1}`,
        degree: sanitizeString(obj.degree, '', 64),
        institution: sanitizeString(obj.institution, '', 72),
        period: sanitizeString(obj.period, '', 32),
        details: sanitizeString(obj.details, '', 160),
      });
    }
  }
  return items;
}

function sanitizeLanguages(raw: unknown, fallback: ResumeLanguage[]): ResumeLanguage[] {
  if (!Array.isArray(raw)) {
    return fallback.map((item) => ({ ...item }));
  }
  const items: ResumeLanguage[] = [];
  for (let i = 0; i < Math.min(raw.length, 8); i += 1) {
    const entry = raw[i];
    if (entry && typeof entry === 'object' && !Array.isArray(entry)) {
      const obj = entry as Record<string, unknown>;
      const rawLevel = typeof obj.level === 'number' && Number.isFinite(obj.level) ? Math.round(obj.level) : 3;
      const level = Math.max(1, Math.min(5, rawLevel));
      items.push({
        id:
          typeof obj.id === 'string' && obj.id.trim().length > 0
            ? obj.id.slice(0, 32)
            : `lg-${i + 1}`,
        name: sanitizeString(obj.name, '', 28),
        level,
      });
    }
  }
  return items;
}

function sanitizeExperiences(
  raw: unknown,
  fallback: ResumeExperience[]
): ResumeExperience[] {
  if (!Array.isArray(raw)) {
    return fallback.map((item) => ({ ...item }));
  }
  const items: ResumeExperience[] = [];
  for (let i = 0; i < Math.min(raw.length, 6); i += 1) {
    const entry = raw[i];
    if (entry && typeof entry === 'object' && !Array.isArray(entry)) {
      const obj = entry as Record<string, unknown>;
      items.push({
        id:
          typeof obj.id === 'string' && obj.id.trim().length > 0
            ? obj.id.slice(0, 32)
            : `ex-${i + 1}`,
        position: sanitizeString(obj.position, '', 72),
        company: sanitizeString(obj.company, '', 72),
        period: sanitizeString(obj.period, '', 32),
        bullets: sanitizeString(obj.bullets, '', 1400),
      });
    }
  }
  return items;
}

export function sanitizeResumeFormState(
  raw: Record<string, unknown>,
  defaults: ResumeFormState
): ResumeFormState {
  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;
  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    paperSize,
    themeId,
    fullName: sanitizeString(raw.fullName, defaults.fullName, 54),
    jobTitle: sanitizeString(raw.jobTitle, defaults.jobTitle, 64),
    contact: sanitizeContact(raw.contact, defaults.contact),
    profile: sanitizeString(raw.profile, defaults.profile, 700),
    skills: sanitizeSkills(raw.skills, defaults.skills),
    education: sanitizeEducation(raw.education, defaults.education),
    languages: sanitizeLanguages(raw.languages, defaults.languages),
    experiences: sanitizeExperiences(raw.experiences, defaults.experiences),
    sectionTitles: sanitizeSectionTitles(raw.sectionTitles, defaults.sectionTitles),
  };
}
