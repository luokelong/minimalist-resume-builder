import React from 'react';
import type { HostTier, PaperConfig, ThemeId } from '../types/print';
import { THEME_OPTIONS } from '../data/resumePresets';
import type { ComputedResumeLayout, ContactIconType } from '../utils/resumeLayout';

interface ResumeThemePalette {
  pageFill: string;
  headerBandFill: string | null;
  leftColumnFill: string | null;
  topDoubleAccentStroke: string | null;
  nameFill: string;
  nameFontWeight: number;
  roleFill: string;
  headingFill: string;
  strongTextFill: string;
  bodyTextFill: string;
  mutedTextFill: string;
  solidRuleStroke: string;
  solidRuleWidth: number;
  spineStroke: string;
  dashedRuleStroke: string;
  spineDiamondFill: string;
  spineDiamondStroke: string | null;
  activeDiamondFill: string;
  inactiveDiamondFill: string;
  iconStroke: string;
  bulletFill: string;
  headingFont: string;
  bodyFont: string;
}

const RESUME_THEME_PALETTES: Record<ThemeId, ResumeThemePalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    headerBandFill: null,
    leftColumnFill: null,
    topDoubleAccentStroke: null,
    nameFill: '#3F3F3F',
    nameFontWeight: 400,
    roleFill: '#525252',
    headingFill: '#3F3F3F',
    strongTextFill: '#3A3A3A',
    bodyTextFill: '#525252',
    mutedTextFill: '#6B6B6B',
    solidRuleStroke: '#4D4D4D',
    solidRuleWidth: 0.85,
    spineStroke: '#4D4D4D',
    dashedRuleStroke: '#666666',
    spineDiamondFill: '#4A4A4A',
    spineDiamondStroke: null,
    activeDiamondFill: '#4A4A4A',
    inactiveDiamondFill: '#D4D4D4',
    iconStroke: '#525252',
    bulletFill: '#4A4A4A',
    headingFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
  },
  'navy-serif': {
    pageFill: '#FFFFFF',
    headerBandFill: '#EEF3F9',
    leftColumnFill: null,
    topDoubleAccentStroke: '#C59638',
    nameFill: '#1B3F7A',
    nameFontWeight: 700,
    roleFill: '#8F6A20',
    headingFill: '#1B3F7A',
    strongTextFill: '#183566',
    bodyTextFill: '#334155',
    mutedTextFill: '#5C6F8C',
    solidRuleStroke: '#1B3F7A',
    solidRuleWidth: 1.25,
    spineStroke: '#C59638',
    dashedRuleStroke: '#C59638',
    spineDiamondFill: '#C59638',
    spineDiamondStroke: '#1B3F7A',
    activeDiamondFill: '#1B3F7A',
    inactiveDiamondFill: '#D7E1F0',
    iconStroke: '#C59638',
    bulletFill: '#C59638',
    headingFont: '"Times", Georgia, serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
  },
  'warm-editorial': {
    pageFill: '#FAF4EC',
    headerBandFill: null,
    leftColumnFill: null,
    topDoubleAccentStroke: null,
    nameFill: '#33241D',
    nameFontWeight: 700,
    roleFill: '#B85637',
    headingFill: '#33241D',
    strongTextFill: '#33241D',
    bodyTextFill: '#4D3F37',
    mutedTextFill: '#7D685C',
    solidRuleStroke: '#C45B3B',
    solidRuleWidth: 1.15,
    spineStroke: '#C45B3B',
    dashedRuleStroke: '#C45B3B',
    spineDiamondFill: '#C45B3B',
    spineDiamondStroke: null,
    activeDiamondFill: '#C45B3B',
    inactiveDiamondFill: '#E5D5C3',
    iconStroke: '#C45B3B',
    bulletFill: '#C45B3B',
    headingFont: '"Times", Georgia, serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
  },
  'forest-accent': {
    pageFill: '#FFFFFF',
    headerBandFill: null,
    leftColumnFill: '#EFF6F2',
    topDoubleAccentStroke: null,
    nameFill: '#186344',
    nameFontWeight: 700,
    roleFill: '#457D65',
    headingFill: '#186344',
    strongTextFill: '#15543A',
    bodyTextFill: '#33413B',
    mutedTextFill: '#5C756A',
    solidRuleStroke: '#186344',
    solidRuleWidth: 1.25,
    spineStroke: '#186344',
    dashedRuleStroke: '#6CA38B',
    spineDiamondFill: '#186344',
    spineDiamondStroke: null,
    activeDiamondFill: '#186344',
    inactiveDiamondFill: '#CBE0D6',
    iconStroke: '#186344',
    bulletFill: '#24825B',
    headingFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
  },
};

function diamondPoints(cx: number, cy: number, halfW: number, halfH: number): string {
  const x1 = cx.toFixed(2);
  const y1 = (cy - halfH).toFixed(2);
  const x2 = (cx + halfW).toFixed(2);
  const y2 = cy.toFixed(2);
  const x3 = cx.toFixed(2);
  const y3 = (cy + halfH).toFixed(2);
  const x4 = (cx - halfW).toFixed(2);
  const y4 = cy.toFixed(2);
  return `${x1},${y1} ${x2},${y2} ${x3},${y3} ${x4},${y4}`;
}

function renderContactIcon(
  type: ContactIconType,
  x: number,
  cy: number,
  size: number,
  strokeColor: string
) {
  const top = cy - size / 2;
  const cx = x + size / 2;

  if (type === 'phone') {
    const w = size * 0.62;
    const h = size;
    const px = cx - w / 2;
    return (
      <g>
        <rect
          x={px}
          y={top}
          width={w}
          height={h}
          rx={1.1}
          fill="none"
          stroke={strokeColor}
          strokeWidth={0.75}
        />
        <line
          x1={px + w * 0.3}
          y1={top + 1.6}
          x2={px + w * 0.7}
          y2={top + 1.6}
          stroke={strokeColor}
          strokeWidth={0.6}
        />
        <circle cx={cx} cy={top + h - 1.7} r={0.55} fill={strokeColor} />
      </g>
    );
  }

  if (type === 'email') {
    const w = size;
    const h = size * 0.72;
    const py = cy - h / 2;
    return (
      <g>
        <rect
          x={x}
          y={py}
          width={w}
          height={h}
          rx={0.6}
          fill="none"
          stroke={strokeColor}
          strokeWidth={0.75}
        />
        <polyline
          points={`${x + 0.4},${py + 0.5} ${cx},${py + h * 0.56} ${x + w - 0.4},${py + 0.5}`}
          fill="none"
          stroke={strokeColor}
          strokeWidth={0.7}
          strokeLinejoin="round"
        />
      </g>
    );
  }

  if (type === 'website') {
    const r = size * 0.48;
    return (
      <g>
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={strokeColor}
          strokeWidth={0.75}
        />
        <ellipse
          cx={cx}
          cy={cy}
          rx={r * 0.48}
          ry={r}
          fill="none"
          stroke={strokeColor}
          strokeWidth={0.65}
        />
        <line
          x1={cx - r}
          y1={cy}
          x2={cx + r}
          y2={cy}
          stroke={strokeColor}
          strokeWidth={0.65}
        />
        <line
          x1={cx - r * 0.85}
          y1={cy - r * 0.48}
          x2={cx + r * 0.85}
          y2={cy - r * 0.48}
          stroke={strokeColor}
          strokeWidth={0.55}
        />
        <line
          x1={cx - r * 0.85}
          y1={cy + r * 0.48}
          x2={cx + r * 0.85}
          y2={cy + r * 0.48}
          stroke={strokeColor}
          strokeWidth={0.55}
        />
      </g>
    );
  }

  // Location map pin
  const r = size * 0.36;
  const pinTopY = cy - size * 0.14;
  const bottomTipY = cy + size * 0.5;
  return (
    <g>
      <path
        d={`M ${cx} ${bottomTipY} C ${cx - r * 1.15} ${pinTopY + r * 0.9} ${cx - r} ${pinTopY - r * 0.1} ${cx - r} ${pinTopY} A ${r} ${r} 0 1 1 ${cx + r} ${pinTopY} C ${cx + r} ${pinTopY - r * 0.1} ${cx + r * 1.15} ${pinTopY + r * 0.9} ${cx} ${bottomTipY} Z`}
        fill="none"
        stroke={strokeColor}
        strokeWidth={0.75}
        strokeLinejoin="round"
      />
      <circle
        cx={cx}
        cy={pinTopY}
        r={r * 0.38}
        fill="none"
        stroke={strokeColor}
        strokeWidth={0.65}
      />
    </g>
  );
}

export interface ResumeCanvasProps {
  layout: ComputedResumeLayout;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function ResumeCanvas({
  layout,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: ResumeCanvasProps) {
  const palette = RESUME_THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt } = paper;
  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  return (
    <div
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={widthPt}
        height={heightPt}
        viewBox={`0 0 ${widthPt} ${heightPt}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={`${layout.nameText} — Minimalist Professional Resume`}
      >
        {/* Full-bleed flat paper surface */}
        <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

        {/* Optional Pro Theme Tonal Header Wash (Navy Serif) */}
        {palette.headerBandFill ? (
          <rect
            x={layout.innerX}
            y={layout.innerY}
            width={layout.innerW}
            height={layout.topRuleY - layout.innerY}
            fill={palette.headerBandFill}
          />
        ) : null}

        {/* Optional Pro Theme Tonal Left Column Surface (Forest Accent) */}
        {palette.leftColumnFill ? (
          <rect
            x={layout.innerX}
            y={layout.topRuleY}
            width={layout.spineX - layout.innerX}
            height={layout.bottomRuleY - layout.topRuleY}
            fill={palette.leftColumnFill}
          />
        ) : null}

        {/* Centered Editorial Header */}
        <text
          x={layout.centerX}
          y={layout.nameY}
          fill={palette.nameFill}
          fontFamily={palette.headingFont}
          fontSize={layout.nameFontSize}
          fontWeight={palette.nameFontWeight}
          letterSpacing={layout.nameLetterSpacing}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {layout.nameText}
        </text>

        <text
          x={layout.centerX}
          y={layout.jobTitleY}
          fill={palette.roleFill}
          fontFamily={palette.bodyFont}
          fontSize={layout.jobTitleFontSize}
          fontWeight={400}
          letterSpacing={layout.jobTitleLetterSpacing}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {layout.jobTitleText}
        </text>

        {/* Top & Bottom Structural Horizontal Rules */}
        <line
          x1={layout.innerX}
          y1={layout.topRuleY}
          x2={layout.innerX + layout.innerW}
          y2={layout.topRuleY}
          stroke={palette.solidRuleStroke}
          strokeWidth={palette.solidRuleWidth}
        />

        {palette.topDoubleAccentStroke ? (
          <line
            x1={layout.innerX}
            y1={layout.topRuleY + 2.6}
            x2={layout.innerX + layout.innerW}
            y2={layout.topRuleY + 2.6}
            stroke={palette.topDoubleAccentStroke}
            strokeWidth={0.75}
          />
        ) : null}

        <line
          x1={layout.innerX}
          y1={layout.bottomRuleY}
          x2={layout.innerX + layout.innerW}
          y2={layout.bottomRuleY}
          stroke={palette.solidRuleStroke}
          strokeWidth={palette.solidRuleWidth}
        />

        {palette.topDoubleAccentStroke ? (
          <line
            x1={layout.innerX}
            y1={layout.bottomRuleY - 2.6}
            x2={layout.innerX + layout.innerW}
            y2={layout.bottomRuleY - 2.6}
            stroke={palette.topDoubleAccentStroke}
            strokeWidth={0.75}
          />
        ) : null}

        {/* Center Vertical Spine & Signature Three Diamonds */}
        <line
          x1={layout.spineX}
          y1={layout.topRuleY}
          x2={layout.spineX}
          y2={layout.bottomRuleY}
          stroke={palette.spineStroke}
          strokeWidth={palette.solidRuleWidth}
        />

        {layout.spineDiamondYs.map((dy, index) => (
          <polygon
            key={`spine-diamond-${index}`}
            points={diamondPoints(
              layout.spineX,
              dy,
              layout.spineDiamondHalfW,
              layout.spineDiamondHalfH
            )}
            fill={palette.spineDiamondFill}
            stroke={palette.spineDiamondStroke ?? 'none'}
            strokeWidth={palette.spineDiamondStroke ? 0.9 : 0}
          />
        ))}

        {/* Left Column Dashed Section Dividers */}
        {layout.leftDividersY.map((y, index) => (
          <line
            key={`left-div-${index}`}
            x1={layout.leftX}
            y1={y}
            x2={layout.leftDividerEndX}
            y2={y}
            stroke={palette.dashedRuleStroke}
            strokeWidth={0.85}
            strokeDasharray="2.4 1.9"
          />
        ))}

        {/* Right Column Dashed Section Dividers */}
        {layout.rightDividersY.map((y, index) => (
          <line
            key={`right-div-${index}`}
            x1={layout.rightX}
            y1={y}
            x2={layout.rightEndX}
            y2={y}
            stroke={palette.dashedRuleStroke}
            strokeWidth={0.85}
            strokeDasharray="2.4 1.9"
          />
        ))}

        {/* LEFT COLUMN: CONTACT */}
        {layout.contactHeading ? (
          <g>
            <text
              x={layout.leftX}
              y={layout.contactHeading.y}
              fill={palette.headingFill}
              fontFamily={palette.headingFont}
              fontSize={layout.sectionHeadingSize}
              fontWeight={600}
              letterSpacing={layout.sectionHeadingSpacing}
              dominantBaseline="alphabetic"
            >
              {layout.contactHeading.text}
            </text>

            {layout.contacts.map((item) => (
              <g key={item.type}>
                {renderContactIcon(
                  item.type,
                  layout.leftX + 1,
                  item.iconCenterY,
                  layout.contactIconSize,
                  palette.iconStroke
                )}
                {item.lines.map((line, lineIdx) => (
                  <text
                    key={`${item.type}-l-${lineIdx}`}
                    x={layout.leftX + layout.contactTextOffset}
                    y={item.y + lineIdx * item.lineHeight}
                    fill={palette.bodyTextFill}
                    fontFamily={palette.bodyFont}
                    fontSize={layout.smallFontSize}
                    fontWeight={400}
                    dominantBaseline="alphabetic"
                  >
                    {line}
                  </text>
                ))}
              </g>
            ))}
          </g>
        ) : null}

        {/* LEFT COLUMN: SKILLS */}
        {layout.skillsHeading ? (
          <g>
            <text
              x={layout.leftX}
              y={layout.skillsHeading.y}
              fill={palette.headingFill}
              fontFamily={palette.headingFont}
              fontSize={layout.sectionHeadingSize}
              fontWeight={600}
              letterSpacing={layout.sectionHeadingSpacing}
              dominantBaseline="alphabetic"
            >
              {layout.skillsHeading.text}
            </text>

            {layout.skills.map((skill) => (
              <g key={skill.id}>
                {skill.lines.map((line, lineIdx) => (
                  <text
                    key={`${skill.id}-l-${lineIdx}`}
                    x={layout.leftX}
                    y={skill.y + lineIdx * skill.lineHeight}
                    fill={palette.bodyTextFill}
                    fontFamily={palette.bodyFont}
                    fontSize={layout.smallFontSize}
                    fontWeight={400}
                    dominantBaseline="alphabetic"
                  >
                    {line}
                  </text>
                ))}
              </g>
            ))}
          </g>
        ) : null}

        {/* LEFT COLUMN: EDUCATION */}
        {layout.educationHeading ? (
          <g>
            <text
              x={layout.leftX}
              y={layout.educationHeading.y}
              fill={palette.headingFill}
              fontFamily={palette.headingFont}
              fontSize={layout.sectionHeadingSize}
              fontWeight={600}
              letterSpacing={layout.sectionHeadingSpacing}
              dominantBaseline="alphabetic"
            >
              {layout.educationHeading.text}
            </text>

            {layout.education.map((edu) => (
              <g key={edu.id}>
                {edu.degreeLines.map((line, idx) => (
                  <text
                    key={`${edu.id}-deg-${idx}`}
                    x={layout.leftX}
                    y={line.y}
                    fill={palette.strongTextFill}
                    fontFamily={palette.bodyFont}
                    fontSize={layout.degreeFontSize}
                    fontWeight={700}
                    dominantBaseline="alphabetic"
                  >
                    {line.text}
                  </text>
                ))}
                {edu.institutionLines.map((line, idx) => (
                  <text
                    key={`${edu.id}-inst-${idx}`}
                    x={layout.leftX}
                    y={line.y}
                    fill={palette.strongTextFill}
                    fontFamily={palette.headingFont}
                    fontSize={layout.institutionFontSize}
                    fontWeight={700}
                    dominantBaseline="alphabetic"
                  >
                    {line.text}
                  </text>
                ))}
                {edu.period ? (
                  <text
                    x={layout.leftX}
                    y={edu.period.y}
                    fill={palette.mutedTextFill}
                    fontFamily={palette.bodyFont}
                    fontSize={layout.smallFontSize}
                    fontWeight={400}
                    dominantBaseline="alphabetic"
                  >
                    {edu.period.text}
                  </text>
                ) : null}
                {edu.detailLines.map((line, idx) => (
                  <text
                    key={`${edu.id}-det-${idx}`}
                    x={layout.leftX}
                    y={line.y}
                    fill={palette.bodyTextFill}
                    fontFamily={palette.bodyFont}
                    fontSize={layout.smallFontSize}
                    fontWeight={400}
                    dominantBaseline="alphabetic"
                  >
                    {line.text}
                  </text>
                ))}
              </g>
            ))}
          </g>
        ) : null}

        {/* LEFT COLUMN: LANGUAGES (5-Diamond Proficiency Meters) */}
        {layout.languagesHeading ? (
          <g>
            <text
              x={layout.leftX}
              y={layout.languagesHeading.y}
              fill={palette.headingFill}
              fontFamily={palette.headingFont}
              fontSize={layout.sectionHeadingSize}
              fontWeight={600}
              letterSpacing={layout.sectionHeadingSpacing}
              dominantBaseline="alphabetic"
            >
              {layout.languagesHeading.text}
            </text>

            {layout.languages.map((lang) => (
              <g key={lang.id}>
                <text
                  x={layout.leftX}
                  y={lang.y}
                  fill={palette.bodyTextFill}
                  fontFamily={palette.bodyFont}
                  fontSize={layout.smallFontSize}
                  fontWeight={400}
                  dominantBaseline="alphabetic"
                >
                  {lang.name}
                </text>
                {[1, 2, 3, 4, 5].map((slot) => {
                  const cx =
                    layout.languageDiamondStartX +
                    (slot - 1) * layout.languageDiamondStep;
                  const isFilled = slot <= lang.level;
                  return (
                    <polygon
                      key={`${lang.id}-d-${slot}`}
                      points={diamondPoints(
                        cx,
                        lang.diamondCenterY,
                        layout.languageDiamondHalfW,
                        layout.languageDiamondHalfH
                      )}
                      fill={
                        isFilled
                          ? palette.activeDiamondFill
                          : palette.inactiveDiamondFill
                      }
                    />
                  );
                })}
              </g>
            ))}
          </g>
        ) : null}

        {/* RIGHT COLUMN: PROFILE */}
        {layout.profileHeading ? (
          <g>
            <text
              x={layout.rightX}
              y={layout.profileHeading.y}
              fill={palette.headingFill}
              fontFamily={palette.headingFont}
              fontSize={layout.sectionHeadingSize}
              fontWeight={600}
              letterSpacing={layout.sectionHeadingSpacing}
              dominantBaseline="alphabetic"
            >
              {layout.profileHeading.text}
            </text>

            {layout.profileLines.map((line, idx) => (
              <text
                key={`profile-l-${idx}`}
                x={layout.rightX}
                y={line.y}
                fill={palette.bodyTextFill}
                fontFamily={palette.bodyFont}
                fontSize={layout.bodyFontSize}
                fontWeight={400}
                dominantBaseline="alphabetic"
              >
                {line.text}
              </text>
            ))}
          </g>
        ) : null}

        {/* RIGHT COLUMN: WORK EXPERIENCE */}
        {layout.experienceHeading ? (
          <g>
            <text
              x={layout.rightX}
              y={layout.experienceHeading.y}
              fill={palette.headingFill}
              fontFamily={palette.headingFont}
              fontSize={layout.sectionHeadingSize}
              fontWeight={600}
              letterSpacing={layout.sectionHeadingSpacing}
              dominantBaseline="alphabetic"
            >
              {layout.experienceHeading.text}
            </text>

            {layout.experiences.map((exp) => (
              <g key={exp.id}>
                {exp.positionLines.map((line, idx) => (
                  <text
                    key={`${exp.id}-pos-${idx}`}
                    x={layout.rightX}
                    y={line.y}
                    fill={palette.strongTextFill}
                    fontFamily={palette.headingFont}
                    fontSize={layout.positionFontSize}
                    fontWeight={700}
                    dominantBaseline="alphabetic"
                  >
                    {line.text}
                  </text>
                ))}

                {exp.companyLines.map((line, idx) => (
                  <text
                    key={`${exp.id}-comp-${idx}`}
                    x={layout.rightX}
                    y={line.y}
                    fill={palette.mutedTextFill}
                    fontFamily={palette.bodyFont}
                    fontSize={layout.companyFontSize}
                    fontWeight={400}
                    dominantBaseline="alphabetic"
                  >
                    {line.text}
                  </text>
                ))}

                {exp.period ? (
                  <text
                    x={layout.rightEndX}
                    y={exp.period.y}
                    fill={palette.mutedTextFill}
                    fontFamily={palette.bodyFont}
                    fontSize={layout.companyFontSize}
                    fontWeight={400}
                    textAnchor="end"
                    dominantBaseline="alphabetic"
                  >
                    {exp.period.text}
                  </text>
                ) : null}

                {exp.bullets.map((bullet, bIdx) => (
                  <g key={`${exp.id}-b-${bIdx}`}>
                    <circle
                      cx={layout.bulletDotX}
                      cy={bullet.dotY}
                      r={layout.bulletDotRadius}
                      fill={palette.bulletFill}
                    />
                    {bullet.lines.map((line, lIdx) => (
                      <text
                        key={`${exp.id}-b-${bIdx}-l-${lIdx}`}
                        x={layout.bulletTextX}
                        y={line.y}
                        fill={palette.bodyTextFill}
                        fontFamily={palette.bodyFont}
                        fontSize={layout.bodyFontSize}
                        fontWeight={400}
                        dominantBaseline="alphabetic"
                      >
                        {line.text}
                      </text>
                    ))}
                  </g>
                ))}
              </g>
            ))}
          </g>
        ) : null}

        {/* Conditional Free-Tier Centered Footer Watermark (Never rendered on Pro themes or Pro tier) */}
        {showFreeWatermark ? (
          <text
            x={layout.centerX}
            y={layout.footerY}
            fill="#9A9A9A"
            fontFamily={palette.bodyFont}
            fontSize={7.5}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}
      </svg>
    </div>
  );
}
