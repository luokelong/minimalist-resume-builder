export type PaperSize = 'letter' | 'a4';

export interface PaperConfig {
  id: PaperSize;
  shortLabel: string;
  label: string;
  widthPt: number;
  heightPt: number;
  marginPt: number;
}

export type ThemeId = 'ink-saver' | 'navy-serif' | 'warm-editorial' | 'forest-accent';

export interface ThemeOption {
  id: ThemeId;
  name: string;
  description: string;
  isPro: boolean;
  swatchClasses: [string, string, string];
}

export type HostTier = 'free' | 'pro';

export interface HostContext {
  tier: HostTier;
  remainingQuota: number;
}

export interface ExportMeta {
  pageSize: PaperSize;
  widthPt: number;
  heightPt: number;
  filename: string;
  isProTheme: boolean;
  requestId?: string;
}

export interface ExportPayload extends ExportMeta {
  requestId: string;
  svgs: string[];
}

export type ExportMode = 'ios' | 'android' | 'iframe' | 'standalone';

export interface ExportResult {
  mode: ExportMode;
  requestId: string;
  pageCount: number;
  totalBytes: number;
  payload: ExportPayload;
}

export type ExportCompleteStatus = 'success' | 'error' | 'cancelled';

export interface ExportCompleteEvent {
  requestId?: string;
  status: ExportCompleteStatus;
  message?: string;
}

export interface ToastNotice {
  id: number;
  title: string;
  detail: string;
  tone: 'success' | 'info' | 'error';
}

export type ResumePresetId = 'graphic-designer' | 'software-engineer' | 'product-manager';

export interface ResumeContact {
  phone: string;
  email: string;
  website: string;
  location: string;
}

export interface ResumeSkill {
  id: string;
  label: string;
}

export interface ResumeEducation {
  id: string;
  degree: string;
  institution: string;
  period: string;
  details: string;
}

export interface ResumeLanguage {
  id: string;
  name: string;
  level: number;
}

export interface ResumeExperience {
  id: string;
  position: string;
  company: string;
  period: string;
  bullets: string;
}

export interface ResumeSectionTitles {
  contact: string;
  skills: string;
  education: string;
  languages: string;
  profile: string;
  experience: string;
}

export interface ResumeContentFields {
  fullName: string;
  jobTitle: string;
  contact: ResumeContact;
  profile: string;
  skills: ResumeSkill[];
  education: ResumeEducation[];
  languages: ResumeLanguage[];
  experiences: ResumeExperience[];
  sectionTitles: ResumeSectionTitles;
}

export interface ResumeFormState extends ResumeContentFields, Record<string, unknown> {
  paperSize: PaperSize;
  themeId: ThemeId;
}

export interface ResumeFitStatus {
  scale: number;
  isCompact: boolean;
  isOverflowing: boolean;
  leftUtilization: number;
  rightUtilization: number;
}
