import type {
  PaperConfig,
  ResumeFitStatus,
  ResumeFormState,
  ThemeId,
} from '../types/print';
import { DEFAULT_SECTION_TITLES } from '../data/resumePresets';

export type ContactIconType = 'phone' | 'email' | 'website' | 'location';

export interface WrappedContactItem {
  type: ContactIconType;
  y: number;
  iconCenterY: number;
  lines: string[];
  lineHeight: number;
}

export interface PositionedSkillItem {
  id: string;
  y: number;
  lines: string[];
  lineHeight: number;
}

export interface PositionedEducationItem {
  id: string;
  degreeLines: { text: string; y: number }[];
  institutionLines: { text: string; y: number }[];
  period?: { text: string; y: number };
  detailLines: { text: string; y: number }[];
}

export interface PositionedLanguageItem {
  id: string;
  name: string;
  level: number;
  y: number;
  diamondCenterY: number;
}

export interface PositionedExperienceBullet {
  dotY: number;
  lines: { text: string; y: number }[];
}

export interface PositionedExperienceItem {
  id: string;
  positionLines: { text: string; y: number }[];
  companyLines: { text: string; y: number }[];
  period?: { text: string; y: number };
  bullets: PositionedExperienceBullet[];
}

export interface ComputedResumeLayout {
  widthPt: number;
  heightPt: number;
  marginPt: number;
  innerX: number;
  innerY: number;
  innerW: number;
  innerH: number;
  centerX: number;
  nameText: string;
  nameFontSize: number;
  nameLetterSpacing: number;
  nameY: number;
  jobTitleText: string;
  jobTitleFontSize: number;
  jobTitleLetterSpacing: number;
  jobTitleY: number;
  topRuleY: number;
  bottomRuleY: number;
  footerY: number;
  spineX: number;
  spineDiamondYs: [number, number, number];
  spineDiamondHalfW: number;
  spineDiamondHalfH: number;
  leftX: number;
  leftW: number;
  leftDividerEndX: number;
  rightX: number;
  rightW: number;
  rightEndX: number;
  scale: number;
  sectionHeadingSize: number;
  sectionHeadingSpacing: number;
  bodyFontSize: number;
  smallFontSize: number;
  degreeFontSize: number;
  institutionFontSize: number;
  positionFontSize: number;
  companyFontSize: number;
  contactIconSize: number;
  contactTextOffset: number;
  languageDiamondStartX: number;
  languageDiamondStep: number;
  languageDiamondHalfW: number;
  languageDiamondHalfH: number;
  bulletDotX: number;
  bulletDotRadius: number;
  bulletTextX: number;
  leftDividersY: number[];
  rightDividersY: number[];
  contactHeading?: { text: string; y: number };
  contacts: WrappedContactItem[];
  skillsHeading?: { text: string; y: number };
  skills: PositionedSkillItem[];
  educationHeading?: { text: string; y: number };
  education: PositionedEducationItem[];
  languagesHeading?: { text: string; y: number };
  languages: PositionedLanguageItem[];
  profileHeading?: { text: string; y: number };
  profileLines: { text: string; y: number }[];
  experienceHeading?: { text: string; y: number };
  experiences: PositionedExperienceItem[];
  fitStatus: ResumeFitStatus;
}

const SCALE_STEPS = [1.0, 0.96, 0.92, 0.88, 0.84, 0.8, 0.76] as const;

function charWidthFactor(ch: string, isSerif: boolean): number {
  const serifAdj = isSerif ? 0.96 : 1.0;
  if (ch === ' ') return 0.28 * serifAdj;
  if ('ilI1|!.,:;\'"`'.includes(ch)) return 0.30 * serifAdj;
  if ('fjrt()-/\\[]'.includes(ch)) return 0.36 * serifAdj;
  if ('mwMW@%'.includes(ch)) return 0.86 * serifAdj;
  if ('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.includes(ch)) return 0.70 * serifAdj;
  if ('0123456789'.includes(ch)) return 0.56 * serifAdj;
  if ('–—'.includes(ch)) return 0.65 * serifAdj;
  return 0.54 * serifAdj;
}

export function estimateTextWidth(
  text: string,
  fontSize: number,
  options?: { letterSpacing?: number; isBold?: boolean; isSerif?: boolean }
): number {
  if (!text) return 0;
  const letterSpacing = options?.letterSpacing ?? 0;
  const boldFactor = options?.isBold ? 1.055 : 1.0;
  const isSerif = options?.isSerif ?? false;

  let units = 0;
  for (let i = 0; i < text.length; i += 1) {
    units += charWidthFactor(text[i], isSerif);
  }
  const safety = 1.04;
  return units * fontSize * boldFactor * safety + Math.max(0, text.length - 1) * letterSpacing;
}

function breakLongToken(
  token: string,
  maxWidth: number,
  fontSize: number,
  options?: { isBold?: boolean; isSerif?: boolean }
): string[] {
  if (estimateTextWidth(token, fontSize, options) <= maxWidth) {
    return [token];
  }
  const chunks: string[] = [];
  let current = '';
  for (let i = 0; i < token.length; i += 1) {
    const ch = token[i];
    const next = current + ch;
    if (current.length > 0 && estimateTextWidth(next, fontSize, options) > maxWidth) {
      chunks.push(current);
      current = ch;
    } else {
      current = next;
    }
  }
  if (current.length > 0) {
    chunks.push(current);
  }
  return chunks;
}

export function wrapTextLines(
  rawText: string,
  maxWidth: number,
  fontSize: number,
  options?: { isBold?: boolean; isSerif?: boolean }
): string[] {
  const cleaned = rawText.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  const safeMaxWidth = Math.max(24, maxWidth);
  const words = cleaned.split(' ');
  const lines: string[] = [];
  let currentLine = '';

  for (const word of words) {
    const pieces = breakLongToken(word, safeMaxWidth, fontSize, options);
    for (const piece of pieces) {
      if (!currentLine) {
        currentLine = piece;
      } else {
        const candidate = `${currentLine} ${piece}`;
        if (estimateTextWidth(candidate, fontSize, options) <= safeMaxWidth) {
          currentLine = candidate;
        } else {
          lines.push(currentLine);
          currentLine = piece;
        }
      }
    }
  }

  if (currentLine) {
    lines.push(currentLine);
  }
  return lines;
}

function clampSingleLine(
  text: string,
  maxWidth: number,
  fontSize: number,
  options?: { isBold?: boolean; isSerif?: boolean; letterSpacing?: number }
): string {
  const cleaned = text.trim();
  if (!cleaned) return '';
  if (estimateTextWidth(cleaned, fontSize, options) <= maxWidth) {
    return cleaned;
  }
  let end = cleaned.length;
  while (end > 1 && estimateTextWidth(`${cleaned.slice(0, end).trimEnd()}…`, fontSize, options) > maxWidth) {
    end -= 1;
  }
  return `${cleaned.slice(0, end).trimEnd()}…`;
}

function parseBulletLines(rawBullets: string): string[] {
  return rawBullets
    .split(/\r?\n/)
    .map((line) => line.replace(/^\s*[-•*▪◦]+\s*/, '').trim())
    .filter((line) => line.length > 0);
}

interface ColumnBuildResult {
  endY: number;
  overflowed: boolean;
}

function buildLayoutAtScale(
  form: ResumeFormState,
  paper: PaperConfig,
  themeId: ThemeId,
  scale: number,
  clipToBounds: boolean
): { layout: ComputedResumeLayout; leftResult: ColumnBuildResult; rightResult: ColumnBuildResult } {
  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const centerX = widthPt / 2;

  const isHeadingSerif = themeId === 'navy-serif' || themeId === 'warm-editorial';
  const isBodySerif = false;

  // Header typography (fits width cleanly even for long names)
  const rawName = (form.fullName.trim() || 'YOUR NAME').toUpperCase();
  const rawRole = (form.jobTitle.trim() || 'PROFESSIONAL TITLE').toUpperCase();
  let nameFontSize = 24;
  let nameLetterSpacing = 4.2;
  const maxHeaderW = innerW - 12;
  while (
    nameFontSize > 15 &&
    estimateTextWidth(rawName, nameFontSize, {
      letterSpacing: nameLetterSpacing,
      isSerif: isHeadingSerif,
    }) > maxHeaderW
  ) {
    nameFontSize -= 1;
    nameLetterSpacing = Math.max(1.8, nameLetterSpacing - 0.35);
  }
  const nameText = clampSingleLine(rawName, maxHeaderW, nameFontSize, {
    letterSpacing: nameLetterSpacing,
    isSerif: isHeadingSerif,
  });

  let jobTitleFontSize = 10.2;
  let jobTitleLetterSpacing = 2.6;
  while (
    jobTitleFontSize > 8 &&
    estimateTextWidth(rawRole, jobTitleFontSize, {
      letterSpacing: jobTitleLetterSpacing,
      isSerif: false,
    }) > maxHeaderW
  ) {
    jobTitleFontSize -= 0.5;
    jobTitleLetterSpacing = Math.max(1.2, jobTitleLetterSpacing - 0.25);
  }
  const jobTitleText = clampSingleLine(rawRole, maxHeaderW, jobTitleFontSize, {
    letterSpacing: jobTitleLetterSpacing,
    isSerif: false,
  });

  const nameY = innerY + 30;
  const jobTitleY = nameY + 21;
  const topRuleY = jobTitleY + 22;
  const bottomRuleY = heightPt - marginPt - 14;
  const footerY = heightPt - marginPt - 2;

  // Two-column split geometry matching reference proportions (~35% / ~65%)
  const spineX = Math.round(innerX + innerW * 0.352);
  const leftX = innerX + 9;
  const leftDividerEndX = spineX - 18;
  const leftW = leftDividerEndX - leftX;

  const rightX = spineX + 24;
  const rightEndX = innerX + innerW - 4;
  const rightW = rightEndX - rightX;

  const bodyStartY = topRuleY + 20 * scale;
  const bodyMaxY = bottomRuleY - 12 * scale;
  const bodySpan = bottomRuleY - topRuleY;

  const spineDiamondYs: [number, number, number] = [
    Math.round(topRuleY + bodySpan * 0.19),
    Math.round(topRuleY + bodySpan * 0.54),
    Math.round(topRuleY + bodySpan * 0.86),
  ];

  // Scaled typographic metrics
  const sectionHeadingSize = Number((10.5 * Math.max(0.84, scale)).toFixed(2));
  const sectionHeadingSpacing = Number((2.2 * Math.max(0.84, scale)).toFixed(2));
  const bodyFontSize = Number((8.5 * scale).toFixed(2));
  const smallFontSize = Number((8.1 * scale).toFixed(2));
  const degreeFontSize = Number((8.1 * scale).toFixed(2));
  const institutionFontSize = Number((9.3 * scale).toFixed(2));
  const positionFontSize = Number((10.1 * scale).toFixed(2));
  const companyFontSize = Number((8.5 * scale).toFixed(2));

  const bodyLineH = 12.6 * scale;
  const smallLineH = 11.6 * scale;
  const headingToContentGap = 15 * scale;
  const sectionDividerTopGap = 13 * scale;
  const sectionDividerBottomGap = 19 * scale;

  const contactIconSize = 10 * Math.max(0.86, scale);
  const contactTextOffset = 19 * Math.max(0.88, scale);

  const languageDiamondHalfW = 4.0 * Math.max(0.85, scale);
  const languageDiamondHalfH = 5.8 * Math.max(0.85, scale);
  const languageDiamondStep = 12.2 * Math.max(0.85, scale);
  const languageDiamondsTotalW = languageDiamondStep * 4 + languageDiamondHalfW * 2;
  const languageDiamondStartX =
    leftDividerEndX - languageDiamondsTotalW + languageDiamondHalfW;

  const bulletDotX = rightX + 4 * scale;
  const bulletDotRadius = 1.45 * Math.max(0.85, scale);
  const bulletTextX = rightX + 12.5 * scale;
  const bulletMaxW = rightEndX - bulletTextX;

  const titles = {
    contact: (form.sectionTitles.contact.trim() || DEFAULT_SECTION_TITLES.contact).toUpperCase(),
    skills: (form.sectionTitles.skills.trim() || DEFAULT_SECTION_TITLES.skills).toUpperCase(),
    education: (
      form.sectionTitles.education.trim() || DEFAULT_SECTION_TITLES.education
    ).toUpperCase(),
    languages: (
      form.sectionTitles.languages.trim() || DEFAULT_SECTION_TITLES.languages
    ).toUpperCase(),
    profile: (form.sectionTitles.profile.trim() || DEFAULT_SECTION_TITLES.profile).toUpperCase(),
    experience: (
      form.sectionTitles.experience.trim() || DEFAULT_SECTION_TITLES.experience
    ).toUpperCase(),
  };

  // ---------------- LEFT COLUMN ----------------
  let leftY = bodyStartY;
  let leftOverflowed = false;
  const leftDividersY: number[] = [];

  const rawContacts: { type: ContactIconType; value: string }[] = [
    { type: 'phone', value: form.contact.phone.trim() },
    { type: 'email', value: form.contact.email.trim() },
    { type: 'website', value: form.contact.website.trim() },
    { type: 'location', value: form.contact.location.trim() },
  ];
  const activeContacts = rawContacts.filter((item) => item.value.length > 0);

  const activeSkills = form.skills.filter((s) => s.label.trim().length > 0);
  const activeEducation = form.education.filter(
    (e) =>
      e.degree.trim().length > 0 ||
      e.institution.trim().length > 0 ||
      e.period.trim().length > 0 ||
      e.details.trim().length > 0
  );
  const activeLanguages = form.languages.filter((l) => l.name.trim().length > 0);

  let contactHeading: { text: string; y: number } | undefined;
  const contacts: WrappedContactItem[] = [];

  if (activeContacts.length > 0) {
    contactHeading = { text: titles.contact, y: leftY };
    leftY += headingToContentGap + 3 * scale;
    const contactTextW = leftW - contactTextOffset;
    const contactLineH = 11.2 * scale;

    for (const item of activeContacts) {
      const lines = wrapTextLines(item.value, contactTextW, smallFontSize, {
        isSerif: isBodySerif,
      });
      const blockBottom = leftY + (lines.length - 1) * contactLineH;
      if (blockBottom > bodyMaxY) {
        leftOverflowed = true;
        if (clipToBounds) break;
      }
      contacts.push({
        type: item.type,
        y: leftY,
        iconCenterY: leftY - smallFontSize * 0.32,
        lines,
        lineHeight: contactLineH,
      });
      leftY += lines.length * contactLineH + 8.5 * scale;
    }
    leftY -= 8.5 * scale;
  }

  let skillsHeading: { text: string; y: number } | undefined;
  const skills: PositionedSkillItem[] = [];

  if (activeSkills.length > 0) {
    if (contacts.length > 0) {
      leftY += sectionDividerTopGap;
      if (leftY <= bodyMaxY || !clipToBounds) {
        leftDividersY.push(leftY);
      }
      leftY += sectionDividerBottomGap;
    }
    if (leftY <= bodyMaxY || !clipToBounds) {
      skillsHeading = { text: titles.skills, y: leftY };
      leftY += headingToContentGap + 1 * scale;
      const skillLineH = 11.2 * scale;
      for (const skill of activeSkills) {
        const lines = wrapTextLines(skill.label, leftW, smallFontSize, {
          isSerif: isBodySerif,
        });
        const blockBottom = leftY + (lines.length - 1) * skillLineH;
        if (blockBottom > bodyMaxY) {
          leftOverflowed = true;
          if (clipToBounds) break;
        }
        skills.push({
          id: skill.id,
          y: leftY,
          lines,
          lineHeight: skillLineH,
        });
        leftY += lines.length * skillLineH + 6.5 * scale;
      }
      if (skills.length > 0) {
        leftY -= 6.5 * scale;
      }
    } else {
      leftOverflowed = true;
    }
  }

  let educationHeading: { text: string; y: number } | undefined;
  const education: PositionedEducationItem[] = [];

  if (activeEducation.length > 0) {
    if (contacts.length > 0 || skills.length > 0) {
      leftY += sectionDividerTopGap;
      if (leftY <= bodyMaxY || !clipToBounds) {
        leftDividersY.push(leftY);
      }
      leftY += sectionDividerBottomGap;
    }
    if (leftY <= bodyMaxY || !clipToBounds) {
      educationHeading = { text: titles.education, y: leftY };
      leftY += headingToContentGap + 1 * scale;

      for (let i = 0; i < activeEducation.length; i += 1) {
        const edu = activeEducation[i];
        const entry: PositionedEducationItem = {
          id: edu.id,
          degreeLines: [],
          institutionLines: [],
          detailLines: [],
        };

        const degreeWrapped = edu.degree.trim()
          ? wrapTextLines(edu.degree, leftW, degreeFontSize, { isBold: true, isSerif: isBodySerif })
          : [];
        const instWrapped = edu.institution.trim()
          ? wrapTextLines(edu.institution, leftW, institutionFontSize, {
              isBold: true,
              isSerif: isHeadingSerif,
            })
          : [];
        const detailWrapped = edu.details.trim()
          ? wrapTextLines(edu.details, leftW, smallFontSize, { isSerif: isBodySerif })
          : [];

        const degreeLH = 10.6 * scale;
        const instLH = 12.2 * scale;
        const detailLH = 11.2 * scale;

        for (const line of degreeWrapped) {
          if (leftY > bodyMaxY) {
            leftOverflowed = true;
            if (clipToBounds) break;
          }
          entry.degreeLines.push({ text: line, y: leftY });
          leftY += degreeLH;
        }
        if (degreeWrapped.length > 0 && instWrapped.length > 0) {
          leftY += 2.5 * scale;
        }

        for (const line of instWrapped) {
          if (leftY > bodyMaxY) {
            leftOverflowed = true;
            if (clipToBounds) break;
          }
          entry.institutionLines.push({ text: line, y: leftY });
          leftY += instLH;
        }

        if (edu.period.trim()) {
          leftY += 3 * scale;
          if (leftY > bodyMaxY) {
            leftOverflowed = true;
            if (!clipToBounds) {
              entry.period = { text: edu.period.trim(), y: leftY };
            }
          } else {
            entry.period = { text: edu.period.trim(), y: leftY };
          }
          leftY += 11.5 * scale;
        }

        if (detailWrapped.length > 0) {
          leftY += 2.5 * scale;
          for (const line of detailWrapped) {
            if (leftY > bodyMaxY) {
              leftOverflowed = true;
              if (clipToBounds) break;
            }
            entry.detailLines.push({ text: line, y: leftY });
            leftY += detailLH;
          }
        }

        if (
          entry.degreeLines.length > 0 ||
          entry.institutionLines.length > 0 ||
          entry.period ||
          entry.detailLines.length > 0
        ) {
          education.push(entry);
        }

        if (i < activeEducation.length - 1) {
          leftY += 11 * scale;
        }
      }
    } else {
      leftOverflowed = true;
    }
  }

  let languagesHeading: { text: string; y: number } | undefined;
  const languages: PositionedLanguageItem[] = [];

  if (activeLanguages.length > 0) {
    if (contacts.length > 0 || skills.length > 0 || education.length > 0) {
      leftY += sectionDividerTopGap;
      if (leftY <= bodyMaxY || !clipToBounds) {
        leftDividersY.push(leftY);
      }
      leftY += sectionDividerBottomGap;
    }
    if (leftY <= bodyMaxY || !clipToBounds) {
      languagesHeading = { text: titles.languages, y: leftY };
      leftY += headingToContentGap + 2 * scale;
      const langNameMaxW = Math.max(40, languageDiamondStartX - languageDiamondHalfW - leftX - 8);

      for (const lang of activeLanguages) {
        if (leftY + languageDiamondHalfH > bodyMaxY) {
          leftOverflowed = true;
          if (clipToBounds) break;
        }
        languages.push({
          id: lang.id,
          name: clampSingleLine(lang.name, langNameMaxW, smallFontSize, { isSerif: isBodySerif }),
          level: Math.max(1, Math.min(5, Math.round(lang.level))),
          y: leftY,
          diamondCenterY: leftY - smallFontSize * 0.34,
        });
        leftY += 18.5 * scale;
      }
      if (languages.length > 0) {
        leftY -= 18.5 * scale;
      }
    } else {
      leftOverflowed = true;
    }
  }

  // ---------------- RIGHT COLUMN ----------------
  let rightY = bodyStartY;
  let rightOverflowed = false;
  const rightDividersY: number[] = [];

  let profileHeading: { text: string; y: number } | undefined;
  const profileLines: { text: string; y: number }[] = [];

  const profileTrimmed = form.profile.trim();
  if (profileTrimmed.length > 0) {
    profileHeading = { text: titles.profile, y: rightY };
    rightY += headingToContentGap + 2 * scale;
    const wrappedProfile = wrapTextLines(profileTrimmed, rightW, bodyFontSize, {
      isSerif: isBodySerif,
    });
    for (const line of wrappedProfile) {
      if (rightY > bodyMaxY) {
        rightOverflowed = true;
        if (clipToBounds) break;
      }
      profileLines.push({ text: line, y: rightY });
      rightY += bodyLineH;
    }
    if (profileLines.length > 0) {
      rightY -= bodyLineH;
    }
  }

  const activeExperiences = form.experiences.filter(
    (exp) =>
      exp.position.trim().length > 0 ||
      exp.company.trim().length > 0 ||
      parseBulletLines(exp.bullets).length > 0
  );

  let experienceHeading: { text: string; y: number } | undefined;
  const experiences: PositionedExperienceItem[] = [];

  if (activeExperiences.length > 0) {
    if (profileLines.length > 0) {
      rightY += sectionDividerTopGap + 2 * scale;
      if (rightY <= bodyMaxY || !clipToBounds) {
        rightDividersY.push(rightY);
      }
      rightY += sectionDividerBottomGap;
    }

    if (rightY <= bodyMaxY || !clipToBounds) {
      experienceHeading = { text: titles.experience, y: rightY };
      rightY += headingToContentGap + 2 * scale;

      for (let i = 0; i < activeExperiences.length; i += 1) {
        const exp = activeExperiences[i];
        const entry: PositionedExperienceItem = {
          id: exp.id,
          positionLines: [],
          companyLines: [],
          bullets: [],
        };

        const posWrapped = exp.position.trim()
          ? wrapTextLines(exp.position, rightW, positionFontSize, {
              isBold: true,
              isSerif: isHeadingSerif,
            })
          : [];
        const posLH = 13.2 * scale;

        for (const line of posWrapped) {
          if (rightY > bodyMaxY) {
            rightOverflowed = true;
            if (clipToBounds) break;
          }
          entry.positionLines.push({ text: line, y: rightY });
          rightY += posLH;
        }

        const companyTrimmed = exp.company.trim();
        const periodTrimmed = exp.period.trim();
        if (companyTrimmed || periodTrimmed) {
          rightY += 2.5 * scale;
          const periodW = periodTrimmed
            ? estimateTextWidth(periodTrimmed, companyFontSize, { isSerif: isBodySerif }) + 12
            : 0;
          const companyMaxW = Math.max(90, rightW - periodW);
          const companyWrapped = companyTrimmed
            ? wrapTextLines(companyTrimmed, companyMaxW, companyFontSize, {
                isSerif: isBodySerif,
              })
            : [];

          if (periodTrimmed && (rightY <= bodyMaxY || !clipToBounds)) {
            entry.period = { text: periodTrimmed, y: rightY };
          }
          if (companyWrapped.length > 0) {
            for (const line of companyWrapped) {
              if (rightY > bodyMaxY) {
                rightOverflowed = true;
                if (clipToBounds) break;
              }
              entry.companyLines.push({ text: line, y: rightY });
              rightY += smallLineH;
            }
          } else if (periodTrimmed) {
            rightY += smallLineH;
          }
        }

        const parsedBullets = parseBulletLines(exp.bullets);
        if (parsedBullets.length > 0) {
          rightY += 6 * scale;
          for (const bulletText of parsedBullets) {
            const wrapped = wrapTextLines(bulletText, bulletMaxW, bodyFontSize, {
              isSerif: isBodySerif,
            });
            const positionedLines: { text: string; y: number }[] = [];
            const firstLineY = rightY;

            for (const line of wrapped) {
              if (rightY > bodyMaxY) {
                rightOverflowed = true;
                if (clipToBounds) break;
              }
              positionedLines.push({ text: line, y: rightY });
              rightY += bodyLineH;
            }

            if (positionedLines.length > 0) {
              entry.bullets.push({
                dotY: firstLineY - bodyFontSize * 0.34,
                lines: positionedLines,
              });
              rightY += 2.4 * scale;
            } else if (clipToBounds) {
              break;
            }
          }
        }

        if (
          entry.positionLines.length > 0 ||
          entry.companyLines.length > 0 ||
          entry.period ||
          entry.bullets.length > 0
        ) {
          experiences.push(entry);
        }

        if (i < activeExperiences.length - 1) {
          rightY += 13 * scale;
        }
      }
    } else {
      rightOverflowed = true;
    }
  }

  const availableH = Math.max(1, bodyMaxY - bodyStartY);
  const leftUtilization = Math.min(1.5, Math.max(0, (leftY - bodyStartY) / availableH));
  const rightUtilization = Math.min(1.5, Math.max(0, (rightY - bodyStartY) / availableH));

  const layout: ComputedResumeLayout = {
    widthPt,
    heightPt,
    marginPt,
    innerX,
    innerY,
    innerW,
    innerH,
    centerX,
    nameText,
    nameFontSize,
    nameLetterSpacing,
    nameY,
    jobTitleText,
    jobTitleFontSize,
    jobTitleLetterSpacing,
    jobTitleY,
    topRuleY,
    bottomRuleY,
    footerY,
    spineX,
    spineDiamondYs,
    spineDiamondHalfW: 7.5,
    spineDiamondHalfH: 11.5,
    leftX,
    leftW,
    leftDividerEndX,
    rightX,
    rightW,
    rightEndX,
    scale,
    sectionHeadingSize,
    sectionHeadingSpacing,
    bodyFontSize,
    smallFontSize,
    degreeFontSize,
    institutionFontSize,
    positionFontSize,
    companyFontSize,
    contactIconSize,
    contactTextOffset,
    languageDiamondStartX,
    languageDiamondStep,
    languageDiamondHalfW,
    languageDiamondHalfH,
    bulletDotX,
    bulletDotRadius,
    bulletTextX,
    leftDividersY,
    rightDividersY,
    contactHeading,
    contacts,
    skillsHeading,
    skills,
    educationHeading,
    education,
    languagesHeading,
    languages,
    profileHeading,
    profileLines,
    experienceHeading,
    experiences,
    fitStatus: {
      scale,
      isCompact: scale < 0.99,
      isOverflowing: leftOverflowed || rightOverflowed,
      leftUtilization,
      rightUtilization,
    },
  };

  return {
    layout,
    leftResult: { endY: leftY, overflowed: leftOverflowed },
    rightResult: { endY: rightY, overflowed: rightOverflowed },
  };
}

export function computeResumeLayout(
  form: ResumeFormState,
  paper: PaperConfig,
  themeId: ThemeId
): ComputedResumeLayout {
  for (const scale of SCALE_STEPS) {
    const attempt = buildLayoutAtScale(form, paper, themeId, scale, false);
    if (!attempt.leftResult.overflowed && !attempt.rightResult.overflowed) {
      return attempt.layout;
    }
  }

  // Fallback to most compact scale with strict clipping inside safe margins
  const lowestScale = SCALE_STEPS[SCALE_STEPS.length - 1];
  return buildLayoutAtScale(form, paper, themeId, lowestScale, true).layout;
}
