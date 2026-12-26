import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ChevronRight,
  Plus,
  Trash2,
} from 'lucide-react';
import type {
  ResumeContact,
  ResumeEducation,
  ResumeExperience,
  ResumeFitStatus,
  ResumeFormState,
  ResumeLanguage,
  ResumePresetId,
  ResumeSectionTitles,
  ResumeSkill,
  ThemeId,
} from '../types/print';
import {
  DEFAULT_SECTION_TITLES,
  RESUME_PRESETS,
  THEME_OPTIONS,
} from '../data/resumePresets';

interface ResumeControlsProps {
  formState: ResumeFormState;
  activePresetId: ResumePresetId | null;
  fitStatus: ResumeFitStatus;
  onUpdateField: <K extends keyof ResumeFormState>(
    field: K,
    value: ResumeFormState[K]
  ) => void;
  onApplyPreset: (presetId: ResumePresetId) => void;
  onReset: () => void;
}

const INPUT_CLASS =
  'w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors';

const TEXTAREA_CLASS =
  'w-full px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors leading-relaxed resize-y';

function createItemId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function moveItem<T>(list: T[], index: number, direction: -1 | 1): T[] {
  const nextIndex = index + direction;
  if (nextIndex < 0 || nextIndex >= list.length) {
    return list;
  }
  const copy = [...list];
  const [moved] = copy.splice(index, 1);
  copy.splice(nextIndex, 0, moved);
  return copy;
}

export function ResumeControls({
  formState,
  activePresetId,
  fitStatus,
  onUpdateField,
  onApplyPreset,
  onReset,
}: ResumeControlsProps) {
  const [openSections, setOpenSections] = useState({
    experience: true,
    sidebarContent: false,
    headings: false,
  });

  const toggleSection = (key: keyof typeof openSections) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const updateContact = <K extends keyof ResumeContact>(
    field: K,
    value: ResumeContact[K]
  ) => {
    onUpdateField('contact', { ...formState.contact, [field]: value });
  };

  const updateSectionTitle = <K extends keyof ResumeSectionTitles>(
    field: K,
    value: ResumeSectionTitles[K]
  ) => {
    onUpdateField('sectionTitles', { ...formState.sectionTitles, [field]: value });
  };

  const resetSectionTitles = () => {
    onUpdateField('sectionTitles', { ...DEFAULT_SECTION_TITLES });
  };

  // Work Experience handlers
  const updateExperience = (
    id: string,
    patch: Partial<Omit<ResumeExperience, 'id'>>
  ) => {
    onUpdateField(
      'experiences',
      formState.experiences.map((exp) =>
        exp.id === id ? { ...exp, ...patch } : exp
      )
    );
  };

  const addExperience = () => {
    if (formState.experiences.length >= 6) return;
    onUpdateField('experiences', [
      ...formState.experiences,
      {
        id: createItemId('ex'),
        position: 'New Role Title',
        company: 'Company Name',
        period: '2023 – Present',
        bullets: 'Describe a measurable outcome or key responsibility here.',
      },
    ]);
  };

  const removeExperience = (id: string) => {
    onUpdateField(
      'experiences',
      formState.experiences.filter((exp) => exp.id !== id)
    );
  };

  // Skill handlers
  const updateSkill = (id: string, label: string) => {
    onUpdateField(
      'skills',
      formState.skills.map((skill) =>
        skill.id === id ? { ...skill, label } : skill
      )
    );
  };

  const addSkill = () => {
    if (formState.skills.length >= 14) return;
    onUpdateField('skills', [
      ...formState.skills,
      { id: createItemId('sk'), label: '' },
    ]);
  };

  const removeSkill = (id: string) => {
    onUpdateField(
      'skills',
      formState.skills.filter((skill) => skill.id !== id)
    );
  };

  // Education handlers
  const updateEducation = (
    id: string,
    patch: Partial<Omit<ResumeEducation, 'id'>>
  ) => {
    onUpdateField(
      'education',
      formState.education.map((edu) =>
        edu.id === id ? { ...edu, ...patch } : edu
      )
    );
  };

  const addEducation = () => {
    if (formState.education.length >= 5) return;
    onUpdateField('education', [
      ...formState.education,
      {
        id: createItemId('ed'),
        degree: 'Degree or Certification',
        institution: 'University or School',
        period: '2018 – 2022',
        details: '',
      },
    ]);
  };

  const removeEducation = (id: string) => {
    onUpdateField(
      'education',
      formState.education.filter((edu) => edu.id !== id)
    );
  };

  // Language handlers
  const updateLanguage = (
    id: string,
    patch: Partial<Omit<ResumeLanguage, 'id'>>
  ) => {
    onUpdateField(
      'languages',
      formState.languages.map((lang) =>
        lang.id === id ? { ...lang, ...patch } : lang
      )
    );
  };

  const addLanguage = () => {
    if (formState.languages.length >= 8) return;
    onUpdateField('languages', [
      ...formState.languages,
      { id: createItemId('lg'), name: 'French', level: 3 },
    ]);
  };

  const removeLanguage = (id: string) => {
    onUpdateField(
      'languages',
      formState.languages.filter((lang) => lang.id !== id)
    );
  };

  const hasCustomHeadings = (
    Object.keys(DEFAULT_SECTION_TITLES) as (keyof ResumeSectionTitles)[]
  ).some(
    (key) =>
      formState.sectionTitles[key].trim().toUpperCase() !==
      DEFAULT_SECTION_TITLES[key]
  );

  return (
    <>
      {/* Single-Page Auto-Fit Feedback (only shown when compacting or overflowing) */}
      {fitStatus.isOverflowing ? (
        <div
          role="status"
          className="rounded-xl border border-amber-200 bg-amber-50/90 px-3 py-2.5 text-xs text-amber-950 flex items-start gap-2"
        >
          <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-snug">
            <span className="font-semibold">Single-page limit reached.</span> Trim a few bullet
            lines or details so all text displays cleanly inside the 36 pt print margin.
          </p>
        </div>
      ) : fitStatus.isCompact ? (
        <div
          role="status"
          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600 font-tabular flex items-center justify-between gap-2"
        >
          <span>Auto-fit active to keep 1 clean page</span>
          <span className="font-mono text-[11px] font-medium text-slate-900">
            {Math.round(fitStatus.scale * 100)}% scale
          </span>
        </div>
      ) : null}

      {/* 1. Header & Contact */}
      <section aria-labelledby="section-header" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-header" className="text-xs font-semibold text-slate-900">
            1. Header &amp; Contact
          </h2>
          <button
            type="button"
            onClick={onReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        {/* Role Sample Presets */}
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">
            Role Sample Presets
          </span>
          <div
            role="group"
            aria-label="Role sample presets"
            className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200/80"
          >
            {RESUME_PRESETS.map((preset) => {
              const isSelected = activePresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  title={`Load ${preset.label} sample`}
                  aria-pressed={isSelected}
                  onClick={() => onApplyPreset(preset.id)}
                  className={`min-h-[34px] px-2 py-1.5 rounded-lg text-xs font-medium leading-tight transition-colors whitespace-nowrap truncate cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {preset.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="resume-full-name" className="text-xs font-medium text-slate-700">
              Full Name
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {formState.fullName.length}/54
            </span>
          </div>
          <input
            id="resume-full-name"
            type="text"
            value={formState.fullName}
            maxLength={54}
            onChange={(e) => onUpdateField('fullName', e.target.value)}
            placeholder="Daniel Gallego"
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="resume-job-title" className="text-xs font-medium text-slate-700">
              Professional Title
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {formState.jobTitle.length}/64
            </span>
          </div>
          <input
            id="resume-job-title"
            type="text"
            value={formState.jobTitle}
            maxLength={64}
            onChange={(e) => onUpdateField('jobTitle', e.target.value)}
            placeholder="Graphic Designer"
            className={INPUT_CLASS}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="space-y-1">
            <label htmlFor="contact-phone" className="text-xs font-medium text-slate-700 block">
              Phone
            </label>
            <input
              id="contact-phone"
              type="text"
              value={formState.contact.phone}
              maxLength={40}
              onChange={(e) => updateContact('phone', e.target.value)}
              placeholder="(415) 555-0194"
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="contact-location" className="text-xs font-medium text-slate-700 block">
              Location
            </label>
            <input
              id="contact-location"
              type="text"
              value={formState.contact.location}
              maxLength={70}
              onChange={(e) => updateContact('location', e.target.value)}
              placeholder="Portland, OR"
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1 sm:col-span-2">
            <label htmlFor="contact-email" className="text-xs font-medium text-slate-700 block">
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              value={formState.contact.email}
              maxLength={70}
              onChange={(e) => updateContact('email', e.target.value)}
              placeholder="daniel.gallego@studio-mail.com"
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1 sm:col-span-2">
            <label htmlFor="contact-website" className="text-xs font-medium text-slate-700 block">
              Website or Portfolio
            </label>
            <input
              id="contact-website"
              type="text"
              value={formState.contact.website}
              maxLength={70}
              onChange={(e) => updateContact('website', e.target.value)}
              placeholder="www.danielgallego.design"
              className={INPUT_CLASS}
            />
          </div>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Profile & Work Experience */}
      <section aria-labelledby="section-experience" className="space-y-3.5">
        <button
          type="button"
          onClick={() => toggleSection('experience')}
          aria-expanded={openSections.experience}
          className="w-full flex items-center justify-between gap-2 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded py-0.5"
        >
          <span id="section-experience" className="text-xs font-semibold text-slate-900">
            2. Profile &amp; Work Experience
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-500 font-tabular shrink-0">
            <span>{formState.experiences.length} roles</span>
            {openSections.experience ? (
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            )}
          </span>
        </button>

        {openSections.experience ? (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="resume-profile" className="text-xs font-medium text-slate-700">
                  Profile Summary
                </label>
                <span className="text-[11px] text-slate-400 font-mono font-tabular">
                  {formState.profile.length}/700
                </span>
              </div>
              <textarea
                id="resume-profile"
                rows={4}
                value={formState.profile}
                maxLength={700}
                onChange={(e) => onUpdateField('profile', e.target.value)}
                placeholder="Write a concise 2–4 sentence professional summary..."
                className={TEXTAREA_CLASS}
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-700">
                  Work Experience
                </span>
                <button
                  type="button"
                  onClick={addExperience}
                  disabled={formState.experiences.length >= 6}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-800 hover:border-slate-900 hover:bg-slate-50 disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add Role</span>
                </button>
              </div>

              {formState.experiences.length === 0 ? (
                <p className="text-xs text-slate-500 py-2">
                  No work experience entries yet. Click &ldquo;Add Role&rdquo; to include your
                  history.
                </p>
              ) : (
                <div className="space-y-3">
                  {formState.experiences.map((exp, index) => (
                    <div
                      key={exp.id}
                      className="rounded-xl border border-slate-200 bg-slate-50/40 p-3 space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-slate-600 font-tabular">
                          Role {index + 1}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateField(
                                'experiences',
                                moveItem(formState.experiences, index, -1)
                              )
                            }
                            disabled={index === 0}
                            aria-label={`Move role ${index + 1} up`}
                            className="p-1 rounded text-slate-400 hover:text-slate-900 hover:bg-slate-200/70 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
                          >
                            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdateField(
                                'experiences',
                                moveItem(formState.experiences, index, 1)
                              )
                            }
                            disabled={index === formState.experiences.length - 1}
                            aria-label={`Move role ${index + 1} down`}
                            className="p-1 rounded text-slate-400 hover:text-slate-900 hover:bg-slate-200/70 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
                          >
                            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeExperience(exp.id)}
                            aria-label={`Remove role ${index + 1}`}
                            className="p-1 rounded text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      <input
                        type="text"
                        aria-label={`Role ${index + 1} job title`}
                        value={exp.position}
                        maxLength={72}
                        onChange={(e) =>
                          updateExperience(exp.id, { position: e.target.value })
                        }
                        placeholder="Job Position"
                        className={INPUT_CLASS}
                      />

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <input
                          type="text"
                          aria-label={`Role ${index + 1} company`}
                          value={exp.company}
                          maxLength={72}
                          onChange={(e) =>
                            updateExperience(exp.id, { company: e.target.value })
                          }
                          placeholder="Company Name"
                          className={INPUT_CLASS}
                        />
                        <input
                          type="text"
                          aria-label={`Role ${index + 1} date range`}
                          value={exp.period}
                          maxLength={32}
                          onChange={(e) =>
                            updateExperience(exp.id, { period: e.target.value })
                          }
                          placeholder="2020 – 2024"
                          className={INPUT_CLASS}
                        />
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <label
                            htmlFor={`exp-bullets-${exp.id}`}
                            className="text-[11px] font-medium text-slate-600"
                          >
                            Highlights (one bullet per line)
                          </label>
                          <span className="text-[11px] text-slate-400 font-mono font-tabular">
                            {exp.bullets.length}/1400
                          </span>
                        </div>
                        <textarea
                          id={`exp-bullets-${exp.id}`}
                          rows={4}
                          value={exp.bullets}
                          maxLength={1400}
                          onChange={(e) =>
                            updateExperience(exp.id, { bullets: e.target.value })
                          }
                          placeholder="Enter each achievement on a new line..."
                          className={TEXTAREA_CLASS}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : null}
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Skills, Education & Languages */}
      <section aria-labelledby="section-sidebar-content" className="space-y-3.5">
        <button
          type="button"
          onClick={() => toggleSection('sidebarContent')}
          aria-expanded={openSections.sidebarContent}
          className="w-full flex items-center justify-between gap-2 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded py-0.5"
        >
          <span id="section-sidebar-content" className="text-xs font-semibold text-slate-900">
            3. Skills, Education &amp; Languages
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-500 font-tabular shrink-0">
            <span>
              {formState.skills.length} · {formState.education.length} · {formState.languages.length}
            </span>
            {openSections.sidebarContent ? (
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            )}
          </span>
        </button>

        {openSections.sidebarContent ? (
          <div className="space-y-5">
            {/* Skills */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-700">
                  Skills ({formState.skills.length}/14)
                </span>
                <button
                  type="button"
                  onClick={addSkill}
                  disabled={formState.skills.length >= 14}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-800 hover:border-slate-900 hover:bg-slate-50 disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add Skill</span>
                </button>
              </div>

              <div className="space-y-1.5">
                {formState.skills.map((skill: ResumeSkill, index: number) => (
                  <div key={skill.id} className="flex items-center gap-1.5">
                    <input
                      type="text"
                      aria-label={`Skill ${index + 1}`}
                      value={skill.label}
                      maxLength={48}
                      onChange={(e) => updateSkill(skill.id, e.target.value)}
                      placeholder="Skill name"
                      className={INPUT_CLASS}
                    />
                    <button
                      type="button"
                      onClick={() => removeSkill(skill.id)}
                      aria-label={`Remove skill ${index + 1}`}
                      className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-100" />

            {/* Education */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-700">
                  Education ({formState.education.length}/5)
                </span>
                <button
                  type="button"
                  onClick={addEducation}
                  disabled={formState.education.length >= 5}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-800 hover:border-slate-900 hover:bg-slate-50 disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add Degree</span>
                </button>
              </div>

              <div className="space-y-2.5">
                {formState.education.map((edu, index) => (
                  <div
                    key={edu.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/40 p-3 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-slate-600 font-tabular">
                        Education {index + 1}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateField(
                              'education',
                              moveItem(formState.education, index, -1)
                            )
                          }
                          disabled={index === 0}
                          aria-label={`Move education ${index + 1} up`}
                          className="p-1 rounded text-slate-400 hover:text-slate-900 hover:bg-slate-200/70 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
                        >
                          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateField(
                              'education',
                              moveItem(formState.education, index, 1)
                            )
                          }
                          disabled={index === formState.education.length - 1}
                          aria-label={`Move education ${index + 1} down`}
                          className="p-1 rounded text-slate-400 hover:text-slate-900 hover:bg-slate-200/70 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
                        >
                          <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeEducation(edu.id)}
                          aria-label={`Remove education ${index + 1}`}
                          className="p-1 rounded text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <input
                      type="text"
                      aria-label={`Education ${index + 1} degree`}
                      value={edu.degree}
                      maxLength={64}
                      onChange={(e) =>
                        updateEducation(edu.id, { degree: e.target.value })
                      }
                      placeholder="Degree Name"
                      className={INPUT_CLASS}
                    />
                    <input
                      type="text"
                      aria-label={`Education ${index + 1} institution`}
                      value={edu.institution}
                      maxLength={72}
                      onChange={(e) =>
                        updateEducation(edu.id, { institution: e.target.value })
                      }
                      placeholder="Institution Name"
                      className={INPUT_CLASS}
                    />
                    <input
                      type="text"
                      aria-label={`Education ${index + 1} years`}
                      value={edu.period}
                      maxLength={32}
                      onChange={(e) =>
                        updateEducation(edu.id, { period: e.target.value })
                      }
                      placeholder="2016 – 2019"
                      className={INPUT_CLASS}
                    />
                    <textarea
                      rows={2}
                      aria-label={`Education ${index + 1} notes`}
                      value={edu.details}
                      maxLength={160}
                      onChange={(e) =>
                        updateEducation(edu.id, { details: e.target.value })
                      }
                      placeholder="Honors, thesis, or relevant focus (optional)"
                      className={TEXTAREA_CLASS}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-100" />

            {/* Languages with interactive 5-diamond level picker */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-700">
                  Languages ({formState.languages.length}/8)
                </span>
                <button
                  type="button"
                  onClick={addLanguage}
                  disabled={formState.languages.length >= 8}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-800 hover:border-slate-900 hover:bg-slate-50 disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add Language</span>
                </button>
              </div>

              <div className="space-y-2">
                {formState.languages.map((lang, index) => (
                  <div
                    key={lang.id}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/40 p-2"
                  >
                    <input
                      type="text"
                      aria-label={`Language ${index + 1} name`}
                      value={lang.name}
                      maxLength={28}
                      onChange={(e) =>
                        updateLanguage(lang.id, { name: e.target.value })
                      }
                      placeholder="Language"
                      className="min-w-0 flex-1 min-h-[36px] px-2.5 py-1.5 text-base lg:text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
                    />

                    <div
                      role="group"
                      aria-label={`${lang.name || 'Language'} proficiency level`}
                      className="inline-flex items-center gap-1 shrink-0"
                    >
                      {[1, 2, 3, 4, 5].map((level) => {
                        const active = level <= lang.level;
                        return (
                          <button
                            key={level}
                            type="button"
                            onClick={() => updateLanguage(lang.id, { level })}
                            aria-label={`Set proficiency to ${level} of 5`}
                            aria-pressed={lang.level === level}
                            className="p-1 rounded hover:bg-slate-200/70 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
                          >
                            <span
                              aria-hidden="true"
                              className={`block w-2.5 h-3.5 transition-colors ${
                                active ? 'bg-slate-900' : 'bg-slate-300'
                              }`}
                              style={{
                                clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
                              }}
                            />
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={() => removeLanguage(lang.id)}
                      aria-label={`Remove language ${index + 1}`}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </section>

      <div className="border-t border-slate-100" />

      {/* 4. Section Headings */}
      <section aria-labelledby="section-headings" className="space-y-3">
        <button
          type="button"
          onClick={() => toggleSection('headings')}
          aria-expanded={openSections.headings}
          className="w-full flex items-center justify-between gap-2 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded py-0.5"
        >
          <span id="section-headings" className="text-xs font-semibold text-slate-900">
            4. Section Headings
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-500 shrink-0">
            <span>{hasCustomHeadings ? 'Customized' : 'Default'}</span>
            {openSections.headings ? (
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            )}
          </span>
        </button>

        {openSections.headings ? (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2.5">
              {(
                [
                  ['contact', 'Contact Heading'],
                  ['profile', 'Profile Heading'],
                  ['skills', 'Skills Heading'],
                  ['experience', 'Experience Heading'],
                  ['education', 'Education Heading'],
                  ['languages', 'Languages Heading'],
                ] as const
              ).map(([key, label]) => (
                <div key={key} className="space-y-1">
                  <label
                    htmlFor={`heading-${key}`}
                    className="text-[11px] font-medium text-slate-600 block"
                  >
                    {label}
                  </label>
                  <input
                    id={`heading-${key}`}
                    type="text"
                    value={formState.sectionTitles[key]}
                    maxLength={key === 'experience' ? 32 : 28}
                    onChange={(e) => updateSectionTitle(key, e.target.value)}
                    placeholder={DEFAULT_SECTION_TITLES[key]}
                    className={INPUT_CLASS}
                  />
                </div>
              ))}
            </div>

            {hasCustomHeadings ? (
              <button
                type="button"
                onClick={resetSectionTitles}
                className="text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
              >
                Restore default headings
              </button>
            ) : null}
          </div>
        ) : null}
      </section>

      <div className="border-t border-slate-100" />

      {/* 5. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            5. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = formState.themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onUpdateField('themeId', option.id as ThemeId)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {/* Left Swatch Preview Tile */}
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );
}
