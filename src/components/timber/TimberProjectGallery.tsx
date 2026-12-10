import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Building2,
  Calculator,
  Expand,
  Layers,
  MapPin,
  X,
} from 'lucide-react';
import {
  TIMBER_GALLERY_PROJECTS,
  TimberBuildProject,
  TimberCityFilter,
  TimberRenderAsset,
} from '../../data/timberGalleryProjects';
import { DeveloperCredit } from '../common/DeveloperCredit';

interface TimberProjectGalleryProps {
  onLoadProjectIntoCalculator?: (project: TimberBuildProject) => void;
  onOpenEnvelopeDiagram?: () => void;
}

interface LightboxSelection {
  project: TimberBuildProject;
  renderIndex: number;
}

const CITY_FILTERS: { id: TimberCityFilter; label: string }[] = [
  { id: 'all', label: 'All Builds (2)' },
  { id: 'portland', label: 'Portland, OR' },
  { id: 'zurich', label: 'Zurich, CH' },
];

const COMPARISON_ROWS: {
  metric: string;
  portland: string;
  zurich: string;
}[] = [
  {
    metric: 'Certification Target',
    portland: 'PHIUS+ 2024',
    zurich: 'Minergie-P-Eco',
  },
  {
    metric: 'Opaque Wall U-Value',
    portland: '0.15 W/m²K (R-38)',
    zurich: '0.12 W/m²K (R-46)',
  },
  {
    metric: 'Roof Thermal Performance',
    portland: '0.11 W/m²K (R-52)',
    zurich: '0.10 W/m²K (R-60)',
  },
  {
    metric: 'Window Glazing Ug',
    portland: '0.80 W/m²K · SHGC 0.28',
    zurich: '0.60 W/m²K · g 0.50',
  },
  {
    metric: 'Blower-Door Airtightness',
    portland: '0.42 ACH50',
    zurich: '0.35 ACH50',
  },
  {
    metric: 'Heat Recovery Efficiency',
    portland: '86% Enthalpy ERV',
    zurich: '91% Counterflow HRV',
  },
  {
    metric: 'Regional Mill Haulage',
    portland: '180 km (Douglas Fir)',
    zurich: '160 km (PEFC Spruce)',
  },
];

const RenderImageFrame: React.FC<{
  render: TimberRenderAsset;
  onOpenLightbox: () => void;
  className?: string;
}> = ({ render, onOpenLightbox, className = '' }) => {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={onOpenLightbox}
      className={`group relative w-full overflow-hidden rounded-2xl bg-[#EAECE6] dark:bg-[#1E221D] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-400 cursor-pointer ${className}`}
      aria-label={`Inspect ${render.label} full screen`}
    >
      {failed ? (
        <div className="flex h-full min-h-[220px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#EAECE6] to-[#D8DDD2] dark:from-[#1E221D] dark:to-[#131712] p-6 text-center">
          <Building2 className="h-8 w-8 text-accent-600 dark:text-accent-300" />
          <p className="mt-2 text-sm font-bold text-[#111311] dark:text-[#F4F6F3]">
            {render.label}
          </p>
          <p className="mt-1 max-w-xs text-xs text-[#646A63] dark:text-[#9BA399]">
            {render.caption}
          </p>
        </div>
      ) : (
        <img
          src={render.src}
          alt={render.alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      )}

      {/* Subtle bottom scrim for clean label legibility */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-3.5 sm:p-4">
        <div className="flex items-end justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs font-bold text-white">{render.label}</p>
            <p className="mt-0.5 text-[11px] text-white/80 line-clamp-1">
              {render.caption}
            </p>
          </div>
          <span className="h-8 w-8 shrink-0 rounded-full bg-white/15 backdrop-blur-sm text-white flex items-center justify-center">
            <Expand className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </button>
  );
};

export const TimberProjectGallery: React.FC<TimberProjectGalleryProps> = ({
  onLoadProjectIntoCalculator,
  onOpenEnvelopeDiagram,
}) => {
  const [cityFilter, setCityFilter] = useState<TimberCityFilter>('all');
  const [lightbox, setLightbox] = useState<LightboxSelection | null>(null);

  const visibleProjects =
    cityFilter === 'all'
      ? TIMBER_GALLERY_PROJECTS
      : TIMBER_GALLERY_PROJECTS.filter((p) => p.id === cityFilter);

  useEffect(() => {
    if (!lightbox) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightbox(null);
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        setLightbox((prev) => {
          if (!prev) return null;
          const total = prev.project.renders.length;
          const nextIdx =
            e.key === 'ArrowRight'
              ? (prev.renderIndex + 1) % total
              : (prev.renderIndex - 1 + total) % total;
          return { ...prev, renderIndex: nextIdx };
        });
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightbox]);

  return (
    <div className="space-y-6">
      {/* Section Header + City Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-accent-600 dark:text-accent-300">
            Architectural Renders &amp; Passive Envelope Benchmark
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3] text-balance">
            Mass-Timber Project Gallery
          </h2>
          <p className="mt-1.5 text-sm text-[#646A63] dark:text-[#9BA399] max-w-2xl">
            Compare high-performance timber builds in Portland and Zurich across structural
            assemblies, glazing, airtightness, and verified carbon savings.
          </p>
        </div>

        {/* Segmented City Filter */}
        <div
          role="tablist"
          aria-label="Filter mass-timber projects by city"
          className="inline-flex items-center gap-1 p-1 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] self-start sm:self-auto shrink-0"
        >
          {CITY_FILTERS.map((item) => {
            const active = cityFilter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCityFilter(item.id)}
                className={`min-h-[38px] px-3.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ${
                  active
                    ? 'bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] shadow-xs'
                    : 'text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-[#F4F6F3]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Project Spreads */}
      <div className="space-y-6">
        {visibleProjects.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, delay: idx * 0.05 }}
            className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-6"
          >
            {/* Unboxed Metadata Header (Zero-Pill Discipline) */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-black/[0.06] dark:border-white/[0.08] pb-5">
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#646A63] dark:text-[#9BA399]">
                  <span className="inline-flex items-center gap-1 font-bold text-accent-600 dark:text-accent-300">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>
                      {project.city}, {project.country}
                    </span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{project.typologyLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.certification}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular">{project.year}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3]">
                  {project.title}
                </h3>

                <p className="text-sm text-[#646A63] dark:text-[#9BA399] max-w-3xl leading-relaxed">
                  {project.structuralSummary}
                </p>
              </div>

              {onLoadProjectIntoCalculator && (
                <button
                  type="button"
                  onClick={() => onLoadProjectIntoCalculator(project)}
                  className="min-h-[44px] px-4 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 shadow-xs transition active:scale-[0.98] cursor-pointer"
                >
                  <Calculator className="h-4 w-4" />
                  <span>Load Specs into Calculator</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Asymmetric Media Grid: 16:9 Primary Render + 4:3 Detail Render */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
              <div className="lg:col-span-7">
                <RenderImageFrame
                  render={project.renders[0]}
                  onOpenLightbox={() => setLightbox({ project, renderIndex: 0 })}
                  className="aspect-video lg:h-full"
                />
              </div>
              <div className="lg:col-span-5">
                <RenderImageFrame
                  render={project.renders[1]}
                  onOpenLightbox={() => setLightbox({ project, renderIndex: 1 })}
                  className="aspect-[4/3] lg:h-full"
                />
              </div>
            </div>

            {/* Key Quantitative Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-black/[0.06] dark:border-white/[0.08] py-4">
              <div>
                <p className="text-xs text-[#646A63] dark:text-[#9BA399]">Gross Area</p>
                <p className="mt-0.5 text-base font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                  {project.areaSqFt.toLocaleString()} sq ft
                </p>
                <p className="text-[11px] font-mono-tabular text-[#646A63] dark:text-[#9BA399]">
                  {project.areaSqM.toLocaleString()} m²
                </p>
              </div>
              <div>
                <p className="text-xs text-[#646A63] dark:text-[#9BA399]">Wall Thermal</p>
                <p className="mt-0.5 text-base font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                  {project.envelopeSpecs[0]?.value}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#646A63] dark:text-[#9BA399]">Airtightness</p>
                <p className="mt-0.5 text-base font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                  {project.envelopeSpecs[3]?.value}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#646A63] dark:text-[#9BA399]">Embodied Carbon</p>
                <p className="mt-0.5 text-sm sm:text-base font-extrabold font-mono-tabular text-accent-600 dark:text-accent-300">
                  {project.id === 'portland' ? '-1,180 tCO₂e' : '-940 tCO₂e'}
                </p>
                <p className="text-[11px] text-[#646A63] dark:text-[#9BA399]">vs. regional baseline</p>
              </div>
            </div>

            {/* Passive Envelope Specification Grid (hairline dividers, no nested boxed cards) */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-accent-600 dark:text-accent-300" />
                <h4 className="text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                  Passive Envelope Specifications
                </h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                {project.envelopeSpecs.map((spec) => (
                  <div
                    key={spec.parameter}
                    className="border-t border-black/[0.06] dark:border-white/[0.08] pt-3"
                  >
                    <p className="text-xs font-semibold text-[#646A63] dark:text-[#9BA399]">
                      {spec.parameter}
                    </p>
                    <p className="mt-0.5 text-sm font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                      {spec.value}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#646A63] dark:text-[#9BA399]">
                      {spec.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Side-by-Side Passive Envelope Comparison Matrix */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]">
              Portland vs. Zurich Passive Envelope Matrix
            </h3>
            <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
              Direct assembly comparison across North American PHIUS+ and Swiss Minergie-P builds
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono-tabular text-[#646A63] dark:text-[#9BA399]">
              EN ISO 6946 / SIA 380
            </span>
            {onOpenEnvelopeDiagram && (
              <button
                type="button"
                onClick={onOpenEnvelopeDiagram}
                className="min-h-[38px] px-3.5 rounded-xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs font-extrabold inline-flex items-center gap-1.5 transition active:scale-[0.98] cursor-pointer"
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Interactive Layer Diagram</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[540px] text-left border-collapse">
            <thead>
              <tr className="border-b border-black/[0.08] dark:border-white/[0.1] text-xs font-bold text-[#646A63] dark:text-[#9BA399]">
                <th className="py-2.5 pr-4">Envelope Parameter</th>
                <th className="py-2.5 px-4 text-[#111311] dark:text-[#F4F6F3]">
                  Portland, OR
                </th>
                <th className="py-2.5 pl-4 text-[#111311] dark:text-[#F4F6F3]">
                  Zurich, CH
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.05] dark:divide-white/[0.06] text-xs sm:text-sm">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.metric}>
                  <td className="py-3 pr-4 font-semibold text-[#646A63] dark:text-[#9BA399]">
                    {row.metric}
                  </td>
                  <td className="py-3 px-4 font-mono-tabular font-bold text-[#111311] dark:text-[#F4F6F3]">
                    {row.portland}
                  </td>
                  <td className="py-3 pl-4 font-mono-tabular font-bold text-accent-600 dark:text-accent-300">
                    {row.zurich}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <DeveloperCredit />

      {/* Fullscreen Architectural Render Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightbox.project.title} architectural render viewer`}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-black/90 backdrop-blur-md p-4 sm:p-6"
        >
          {/* Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <p className="text-xs font-semibold text-accent-300">
                {lightbox.project.city}, {lightbox.project.country} ·{' '}
                {lightbox.project.renders[lightbox.renderIndex]?.label}
              </p>
              <h3 className="text-base sm:text-lg font-extrabold text-white truncate">
                {lightbox.project.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close render preview"
              className="h-10 w-10 shrink-0 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Primary Image */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto my-4 flex max-h-[72vh] w-full max-w-5xl flex-1 items-center justify-center overflow-hidden rounded-2xl"
          >
            <img
              src={lightbox.project.renders[lightbox.renderIndex]?.src}
              alt={lightbox.project.renders[lightbox.renderIndex]?.alt}
              referrerPolicy="no-referrer"
              className="max-h-[72vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
            />
          </div>

          {/* Caption & Render Switcher */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mx-auto flex w-full max-w-5xl flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <p className="text-xs sm:text-sm text-white/80">
              {lightbox.project.renders[lightbox.renderIndex]?.caption}
            </p>

            <div className="flex items-center gap-2 shrink-0">
              {lightbox.project.renders.map((r, rIdx) => {
                const active = rIdx === lightbox.renderIndex;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setLightbox({ ...lightbox, renderIndex: rIdx })}
                    className={`min-h-[38px] px-3.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                      active
                        ? 'bg-accent-300 text-[#111311]'
                        : 'bg-white/15 text-white hover:bg-white/25'
                    }`}
                  >
                    {r.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
