import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  BookmarkCheck,
  Building2,
  Calculator,
  Check,
  Copy,
  Images,
  Layers,
  MapPin,
  RotateCcw,
  Trees,
  TrendingDown,
  Truck,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { TimberBuildProject } from '../data/timberGalleryProjects';
import { dbService } from '../services/db';

const PassiveEnvelopeDiagram = React.lazy(() =>
  import('../components/timber/PassiveEnvelopeDiagram').then((m) => ({
    default: m.PassiveEnvelopeDiagram,
  }))
);
const TimberProjectGallery = React.lazy(() =>
  import('../components/timber/TimberProjectGallery').then((m) => ({
    default: m.TimberProjectGallery,
  }))
);

type RegionId =
  | 'pacific-nw'
  | 'northeast-na'
  | 'central-europe'
  | 'uk-nordics'
  | 'india-south-asia'
  | 'global-avg';

type BuildingTypology = 'commercial' | 'residential' | 'civic';
type FramingSystem = 'full-timber' | 'hybrid';

interface RegionProfile {
  id: RegionId;
  label: string;
  haulageKm: number;
  baselineGridMultiplier: number;
  millNote: string;
}

const REGIONS: RegionProfile[] = [
  {
    id: 'pacific-nw',
    label: 'Pacific Northwest (US / Canada)',
    haulageKm: 180,
    baselineGridMultiplier: 1.0,
    millNote: 'Regional Douglas fir & spruce CLT mills within 180 km; hydro-dominant kiln grid.',
  },
  {
    id: 'northeast-na',
    label: 'Northeast & Midwest (US / Canada)',
    haulageKm: 720,
    baselineGridMultiplier: 1.03,
    millNote: 'Mixed rail-and-truck timber haulage (~720 km) from Quebec and Great Lakes suppliers.',
  },
  {
    id: 'central-europe',
    label: 'Central Europe (DACH)',
    haulageKm: 160,
    baselineGridMultiplier: 0.92,
    millNote: 'Dense Austrian, Swiss, and German PEFC spruce fabrication network (~160 km).',
  },
  {
    id: 'uk-nordics',
    label: 'UK & Nordics',
    haulageKm: 420,
    baselineGridMultiplier: 0.94,
    millNote: 'Short-sea and regional transport (~420 km) from Scandinavian & Baltic mills.',
  },
  {
    id: 'india-south-asia',
    label: 'India & South Asia',
    haulageKm: 1450,
    baselineGridMultiplier: 1.14,
    millNote: 'Port/rail engineered-timber logistics (~1,450 km) offset by high-carbon regional concrete.',
  },
  {
    id: 'global-avg',
    label: 'Other / Global Average',
    haulageKm: 650,
    baselineGridMultiplier: 1.02,
    millNote: 'Standardized international supply chain benchmark (~650 km average haulage).',
  },
];

const TYPOLOGIES: {
  id: BuildingTypology;
  label: string;
  baselineMaterial: string;
  baselineKgPerSqFt: number;
  timberVolumeFactor: number;
}[] = [
  {
    id: 'commercial',
    label: 'Commercial Mid-Rise',
    baselineMaterial: 'Structural Steel + Composite Concrete Deck',
    baselineKgPerSqFt: 38.5,
    timberVolumeFactor: 0.25,
  },
  {
    id: 'residential',
    label: 'Multi-Family / Residential',
    baselineMaterial: 'Cast-in-Place Reinforced Concrete',
    baselineKgPerSqFt: 41.2,
    timberVolumeFactor: 0.24,
  },
  {
    id: 'civic',
    label: 'Civic / Cultural Pavilion',
    baselineMaterial: 'Long-Span Steel Truss + Concrete Core',
    baselineKgPerSqFt: 44.0,
    timberVolumeFactor: 0.28,
  },
];

const AREA_PRESETS = [2500, 12000, 50000, 120000];

const LOCATION_KEYWORDS: { region: RegionId; keywords: string[] }[] = [
  {
    region: 'pacific-nw',
    keywords: ['portland', 'seattle', 'oregon', 'washington', 'vancouver', 'bc', 'pacific'],
  },
  {
    region: 'northeast-na',
    keywords: ['new york', 'boston', 'chicago', 'toronto', 'montreal', 'nyc', 'midwest', 'texas', 'austin'],
  },
  {
    region: 'central-europe',
    keywords: ['zurich', 'zürich', 'munich', 'berlin', 'vienna', 'swiss', 'switzerland', 'germany', 'austria'],
  },
  {
    region: 'uk-nordics',
    keywords: ['london', 'uk', 'manchester', 'stockholm', 'oslo', 'helsinki', 'copenhagen', 'nordic'],
  },
  {
    region: 'india-south-asia',
    keywords: [
      'india',
      'bengaluru',
      'bangalore',
      'mumbai',
      'delhi',
      'hyderabad',
      'chennai',
      'pune',
      'kolkata',
      'ahmedabad',
      'kochi',
      'jaipur',
      'karnataka',
      'maharashtra',
    ],
  },
];

function inferRegionFromLocation(location: string): RegionId | null {
  const lower = location.trim().toLowerCase();
  if (!lower) return null;
  for (const entry of LOCATION_KEYWORDS) {
    if (entry.keywords.some((kw) => lower.includes(kw))) {
      return entry.region;
    }
  }
  return null;
}

export interface TimberCalculatorPageProps {
  initialView?: 'calculator' | 'gallery' | 'diagram';
}

export const TimberCalculatorPage: React.FC<TimberCalculatorPageProps> = ({
  initialView = 'calculator',
}) => {
  const [activeView, setActiveView] = useState<'calculator' | 'gallery' | 'diagram'>(initialView);
  const [sqFtInput, setSqFtInput] = useState('25000');
  const [locationInput, setLocationInput] = useState('Portland, Oregon');
  const [regionId, setRegionId] = useState<RegionId>('pacific-nw');
  const [typologyId, setTypologyId] = useState<BuildingTypology>('commercial');
  const [framingSystem, setFramingSystem] = useState<FramingSystem>('full-timber');
  const [savedNotice, setSavedNotice] = useState(false);
  const [copiedNotice, setCopiedNotice] = useState(false);

  useEffect(() => {
    setActiveView(initialView);
  }, [initialView]);

  const parsedSqFt = Number(sqFtInput.replace(/,/g, '').trim());
  const isAreaValid = Number.isFinite(parsedSqFt) && parsedSqFt > 0 && parsedSqFt <= 5000000;
  const isLocationValid = locationInput.trim().length >= 2;

  const selectedRegion = REGIONS.find((r) => r.id === regionId) ?? REGIONS[0];
  const selectedTypology = TYPOLOGIES.find((t) => t.id === typologyId) ?? TYPOLOGIES[0];

  const handleLocationChange = (value: string) => {
    setLocationInput(value);
    const inferred = inferRegionFromLocation(value);
    if (inferred) {
      setRegionId(inferred);
    }
  };

  const estimate = useMemo(() => {
    if (!isAreaValid) return null;

    const areaSqFt = parsedSqFt;
    const areaSqM = areaSqFt * 0.092903;

    // 1. Traditional Baseline (A1-A3 + A4)
    const baselinePerSqFt = selectedTypology.baselineKgPerSqFt * selectedRegion.baselineGridMultiplier;
    const baselineProductTonnes = (areaSqFt * baselinePerSqFt * 0.94) / 1000;
    const baselineTransportTonnes = (areaSqFt * baselinePerSqFt * 0.06) / 1000;
    const baselineTotalTonnes = baselineProductTonnes + baselineTransportTonnes;

    // 2. Mass-Timber Design Volumes & Embodied Carbon (A1-A3 + A4)
    const framingMultiplier = framingSystem === 'full-timber' ? 1.0 : 0.72;
    const totalTimberM3 = areaSqM * selectedTypology.timberVolumeFactor * framingMultiplier;
    const cltVolumeM3 = totalTimberM3 * 0.68;
    const glulamVolumeM3 = totalTimberM3 * 0.32;
    const timberMassTonnes = totalTimberM3 * 0.48; // ~480 kg/m3 oven-dry softwood average

    // Timber A1-A3 (~185 kgCO2e/m3 milled + kiln + adhesive) + connectors + foundation concrete share
    const timberMillingTonnes = (totalTimberM3 * 185) / 1000;
    const steelConnectorsTonnes = areaSqFt * (framingSystem === 'full-timber' ? 0.00042 : 0.00055);
    const connectorsCarbonTonnes = steelConnectorsTonnes * 1.45;
    const foundationAndCoreTonnes =
      (areaSqFt * (framingSystem === 'full-timber' ? 8.2 : 14.4) * selectedRegion.baselineGridMultiplier) /
      1000;

    const timberProductTonnes = timberMillingTonnes + connectorsCarbonTonnes + foundationAndCoreTonnes;

    // A4 Regional Freight: 0.062 kgCO2e per tonne-km for timber + baseline site concrete haulage
    const timberTransportTonnes =
      (timberMassTonnes * selectedRegion.haulageKm * 0.062) / 1000 + baselineTransportTonnes * 0.35;

    const timberTotalTonnes = timberProductTonnes + timberTransportTonnes;

    const carbonAvoidedTonnes = Math.max(0, baselineTotalTonnes - timberTotalTonnes);
    const reductionPct =
      baselineTotalTonnes > 0 ? (carbonAvoidedTonnes / baselineTotalTonnes) * 100 : 0;

    // Biogenic carbon stored in structural timber (~720 kgCO2e/m3) reported separately
    const biogenicStoredTonnes = (totalTimberM3 * 720) / 1000;

    // Contextual equivalence (~4.6 tCO2e per passenger car/yr)
    const equivalentCarsOffRoad = Math.round(carbonAvoidedTonnes / 4.6);

    // 50-Year Lifecycle Trajectory (Year 0 Upfront A1-A4 + Annual Envelope/Operational Delta)
    const annualBaselineOpsTonnes = (areaSqFt * 2.4 * selectedRegion.baselineGridMultiplier) / 1000;
    const annualTimberOpsTonnes =
      (areaSqFt * (framingSystem === 'full-timber' ? 1.55 : 1.75) * selectedRegion.baselineGridMultiplier) /
      1000;

    const timelineData = [0, 5, 10, 20, 30, 40, 50].map((year) => {
      const traditionalCumulative = Number(
        (baselineTotalTonnes + annualBaselineOpsTonnes * year).toFixed(1)
      );
      const massTimberCumulative = Number(
        (timberTotalTonnes + annualTimberOpsTonnes * year).toFixed(1)
      );
      const cumulativeSavings = Number(
        Math.max(0, traditionalCumulative - massTimberCumulative).toFixed(1)
      );
      return {
        yearLabel: `Yr ${year}`,
        year,
        traditionalCumulative,
        massTimberCumulative,
        cumulativeSavings,
      };
    });

    return {
      areaSqFt,
      areaSqM,
      baselineTotalTonnes,
      baselineProductTonnes,
      baselineTransportTonnes,
      baselinePerSqFt,
      timberTotalTonnes,
      timberProductTonnes,
      timberTransportTonnes,
      timberPerSqFt: (timberTotalTonnes * 1000) / areaSqFt,
      carbonAvoidedTonnes,
      reductionPct,
      biogenicStoredTonnes,
      totalTimberM3,
      cltVolumeM3,
      glulamVolumeM3,
      steelConnectorsTonnes,
      equivalentCarsOffRoad,
      timelineData,
    };
  }, [isAreaValid, parsedSqFt, selectedRegion, selectedTypology, framingSystem]);

  const handleSaveEstimate = async () => {
    if (!estimate || !isLocationValid) return;
    await dbService.logActivity({
      type: 'timber',
      title: `Timber estimate: ${estimate.areaSqFt.toLocaleString()} sq ft in ${locationInput.trim()}`,
      detail: `${estimate.carbonAvoidedTonnes.toFixed(1)} tCO2e avoided (-${estimate.reductionPct.toFixed(0)}%)`,
    });
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2600);
  };

  const handleCopySummary = async () => {
    if (!estimate) return;
    const summaryText = [
      `Mass-Timber Carbon Estimate — ${locationInput.trim() || selectedRegion.label}`,
      `Floor Area: ${estimate.areaSqFt.toLocaleString()} sq ft (${Math.round(estimate.areaSqM).toLocaleString()} m²)`,
      `Typology: ${selectedTypology.label} (${framingSystem === 'full-timber' ? 'Full Mass Timber' : 'Timber-Concrete Hybrid'})`,
      `Traditional Baseline (${selectedTypology.baselineMaterial}): ${estimate.baselineTotalTonnes.toFixed(1)} tCO2e`,
      `Mass-Timber Structure (A1–A4): ${estimate.timberTotalTonnes.toFixed(1)} tCO2e`,
      `Net Embodied Carbon Avoided: ${estimate.carbonAvoidedTonnes.toFixed(1)} tCO2e (-${estimate.reductionPct.toFixed(1)}%)`,
      `Biogenic Carbon Stored in Timber: ${estimate.biogenicStoredTonnes.toFixed(1)} tCO2e`,
      `Estimated Timber Volume: ${Math.round(estimate.totalTimberM3).toLocaleString()} m³ (${Math.round(estimate.cltVolumeM3)} m³ CLT, ${Math.round(estimate.glulamVolumeM3)} m³ Glulam)`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedNotice(true);
      window.setTimeout(() => setCopiedNotice(false), 2200);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  const handleReset = () => {
    setSqFtInput('25000');
    setLocationInput('Portland, Oregon');
    setRegionId('pacific-nw');
    setTypologyId('commercial');
    setFramingSystem('full-timber');
    setSavedNotice(false);
    setCopiedNotice(false);
  };

  const handleLoadProjectIntoCalculator = (project: TimberBuildProject) => {
    setSqFtInput(String(project.areaSqFt));
    setLocationInput(project.locationPreset);
    setRegionId(project.regionId);
    setTypologyId(project.typologyId);
    setFramingSystem(project.framingSystem);
    setSavedNotice(false);
    setCopiedNotice(false);
    setActiveView('calculator');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {/* Top View Switcher: Carbon Calculator | Project Gallery | Envelope Diagram */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Mass-Timber tool view"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] shadow-xs"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeView === 'calculator'}
            onClick={() => setActiveView('calculator')}
            className={`min-h-[40px] px-3.5 sm:px-4 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition cursor-pointer ${
              activeView === 'calculator'
                ? 'bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] shadow-xs'
                : 'text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-[#F4F6F3]'
            }`}
          >
            <Calculator className="h-4 w-4" />
            <span>Carbon Calculator</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeView === 'gallery'}
            onClick={() => setActiveView('gallery')}
            className={`min-h-[40px] px-3.5 sm:px-4 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition cursor-pointer ${
              activeView === 'gallery'
                ? 'bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] shadow-xs'
                : 'text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-[#F4F6F3]'
            }`}
          >
            <Images className="h-4 w-4" />
            <span>Project Gallery</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeView === 'diagram'}
            onClick={() => setActiveView('diagram')}
            className={`min-h-[40px] px-3.5 sm:px-4 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition cursor-pointer ${
              activeView === 'diagram'
                ? 'bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] shadow-xs'
                : 'text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-[#F4F6F3]'
            }`}
          >
            <Layers className="h-4 w-4" />
            <span>Envelope Diagram</span>
          </button>
        </div>

        {activeView === 'calculator' && (
          <button
            type="button"
            onClick={handleReset}
            className="min-h-[40px] px-3.5 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.06] dark:border-white/[0.08] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5 hover:border-accent-400 transition shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Inputs</span>
          </button>
        )}
      </div>

      {activeView === 'gallery' ? (
        <React.Suspense
          fallback={
            <div className="rounded-3xl bg-white dark:bg-[#151815] p-8 text-center text-sm font-semibold text-[#646A63] dark:text-[#9BA399]">
              Loading project gallery...
            </div>
          }
        >
          <TimberProjectGallery
            onLoadProjectIntoCalculator={handleLoadProjectIntoCalculator}
            onOpenEnvelopeDiagram={() => {
              setActiveView('diagram');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        </React.Suspense>
      ) : activeView === 'diagram' ? (
        <React.Suspense
          fallback={
            <div className="rounded-3xl bg-white dark:bg-[#151815] p-8 text-center text-sm font-semibold text-[#646A63] dark:text-[#9BA399]">
              Loading passive envelope diagram...
            </div>
          }
        >
          <PassiveEnvelopeDiagram />
        </React.Suspense>
      ) : (
        <>
          {/* Intro & Methodology Context */}
          <div>
            <p className="text-xs font-semibold text-accent-600 dark:text-accent-300">
              Upfront Embodied Carbon Estimator (Modules A1–A4)
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3]">
              Mass-Timber Carbon Calculator
            </h1>
            <p className="mt-1.5 text-sm text-[#646A63] dark:text-[#9BA399] max-w-2xl">
              Enter gross square footage and project location to compare preliminary mass-timber
              structural emissions against regional steel and concrete baselines.
            </p>
          </div>

      {/* Main Two-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Project Parameters Form */}
        <section
          aria-labelledby="calculator-inputs-heading"
          className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-5"
        >
          <h2
            id="calculator-inputs-heading"
            className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]"
          >
            Project Parameters
          </h2>

          {/* Square Footage */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="timber-sqft"
                className="text-xs font-bold text-[#111311] dark:text-[#F4F6F3]"
              >
                Gross Floor Area (sq ft)
              </label>
              {isAreaValid && (
                <span className="text-xs font-mono-tabular text-[#646A63] dark:text-[#9BA399]">
                  {Math.round(parsedSqFt * 0.092903).toLocaleString()} m²
                </span>
              )}
            </div>

            <input
              id="timber-sqft"
              type="number"
              min={100}
              max={5000000}
              step={100}
              value={sqFtInput}
              onChange={(e) => setSqFtInput(e.target.value)}
              placeholder="e.g. 25000"
              aria-invalid={!isAreaValid}
              className="w-full min-h-[46px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] border border-black/[0.06] dark:border-white/[0.08] text-sm font-bold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] focus:border-accent-400 focus:outline-none transition"
            />

            {!isAreaValid && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>Enter a square footage between 1 and 5,000,000 sq ft.</span>
              </p>
            )}

            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {AREA_PRESETS.map((preset) => {
                const isSelected = parsedSqFt === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setSqFtInput(String(preset))}
                    className={`min-h-[34px] px-3 rounded-xl text-xs font-bold font-mono-tabular transition cursor-pointer ${
                      isSelected
                        ? 'bg-accent-300 text-[#111311]'
                        : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-white'
                    }`}
                  >
                    {preset.toLocaleString()} sq ft
                  </button>
                );
              })}
            </div>
          </div>

          {/* Project Location */}
          <div>
            <label
              htmlFor="timber-location"
              className="block text-xs font-bold text-[#111311] dark:text-[#F4F6F3] mb-1.5"
            >
              Project Location (City, State, or Country)
            </label>
            <div className="relative">
              <MapPin className="h-4 w-4 text-[#8E948C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="timber-location"
                type="text"
                value={locationInput}
                onChange={(e) => handleLocationChange(e.target.value)}
                placeholder="e.g. Portland, OR or Bengaluru, India"
                aria-invalid={!isLocationValid}
                className="w-full min-h-[46px] pl-10 pr-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] border border-black/[0.06] dark:border-white/[0.08] text-sm font-medium text-[#111311] dark:text-[#F4F6F3] focus:border-accent-400 focus:outline-none transition"
              />
            </div>
            {!isLocationValid && (
              <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>Enter a city, state, or country for transport calibration.</span>
              </p>
            )}
          </div>

          {/* Regional Supply Zone */}
          <div>
            <label
              htmlFor="timber-region"
              className="block text-xs font-bold text-[#111311] dark:text-[#F4F6F3] mb-1.5"
            >
              Timber Supply &amp; Grid Region
            </label>
            <select
              id="timber-region"
              value={regionId}
              onChange={(e) => setRegionId(e.target.value as RegionId)}
              className="w-full min-h-[46px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] border border-black/[0.06] dark:border-white/[0.08] text-sm font-semibold text-[#111311] dark:text-[#F4F6F3] focus:border-accent-400 focus:outline-none transition"
            >
              {REGIONS.map((region) => (
                <option key={region.id} value={region.id}>
                  {region.label}
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-xs text-[#646A63] dark:text-[#9BA399] leading-relaxed">
              {selectedRegion.millNote}
            </p>
          </div>

          {/* Building Typology */}
          <div>
            <p className="text-xs font-bold text-[#111311] dark:text-[#F4F6F3] mb-2">
              Building Typology &amp; Traditional Baseline
            </p>
            <div className="space-y-2">
              {TYPOLOGIES.map((typ) => {
                const active = typ.id === typologyId;
                return (
                  <button
                    key={typ.id}
                    type="button"
                    onClick={() => setTypologyId(typ.id)}
                    aria-pressed={active}
                    className={`w-full rounded-2xl p-3.5 text-left border transition cursor-pointer ${
                      active
                        ? 'bg-accent-100 dark:bg-accent-900 border-accent-400 text-[#111311] dark:text-[#F4F6F3]'
                        : 'bg-[#F4F5F2] dark:bg-[#1E221D] border-transparent text-[#111311] dark:text-[#F4F6F3] hover:border-black/10 dark:hover:border-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold">{typ.label}</span>
                      <span className="text-xs font-mono-tabular text-accent-600 dark:text-accent-300 font-semibold">
                        {typ.baselineKgPerSqFt} kg/ft² base
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#646A63] dark:text-[#9BA399]">
                      vs. {typ.baselineMaterial}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Framing System Toggle */}
          <div>
            <p className="text-xs font-bold text-[#111311] dark:text-[#F4F6F3] mb-2">
              Mass-Timber Framing Assembly
            </p>
            <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D]">
              <button
                type="button"
                onClick={() => setFramingSystem('full-timber')}
                aria-pressed={framingSystem === 'full-timber'}
                className={`min-h-[40px] px-3 rounded-xl text-xs font-bold transition cursor-pointer ${
                  framingSystem === 'full-timber'
                    ? 'bg-white dark:bg-[#151815] text-[#111311] dark:text-[#F4F6F3] shadow-sm'
                    : 'text-[#646A63] dark:text-[#9BA399]'
                }`}
              >
                Full Mass Timber (95%)
              </button>
              <button
                type="button"
                onClick={() => setFramingSystem('hybrid')}
                aria-pressed={framingSystem === 'hybrid'}
                className={`min-h-[40px] px-3 rounded-xl text-xs font-bold transition cursor-pointer ${
                  framingSystem === 'hybrid'
                    ? 'bg-white dark:bg-[#151815] text-[#111311] dark:text-[#F4F6F3] shadow-sm'
                    : 'text-[#646A63] dark:text-[#9BA399]'
                }`}
              >
                Timber-Concrete Hybrid
              </button>
            </div>
          </div>
        </section>

        {/* Right: Preliminary Carbon Estimate Results */}
        <section
          aria-labelledby="calculator-results-heading"
          className="lg:col-span-7 space-y-5"
        >
          {!estimate ? (
            <div className="rounded-3xl bg-white dark:bg-[#151815] p-8 text-center shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]">
              <Trees className="h-9 w-9 mx-auto text-[#8E948C]" />
              <h2
                id="calculator-results-heading"
                className="mt-3 text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]"
              >
                Enter valid square footage to calculate
              </h2>
              <p className="mt-1 text-xs text-[#646A63] dark:text-[#9BA399]">
                Provide a positive building floor area to generate comparative carbon metrics.
              </p>
            </div>
          ) : (
            <>
              {/* Hero Summary Banner */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="rounded-3xl bg-gradient-to-br from-accent-200 via-accent-400 to-accent-600 p-5 sm:p-7 text-[#111311] shadow-[0_12px_32px_var(--aio-accent-shadow)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold text-[#111311]/75">
                    {locationInput.trim() || selectedRegion.label} ·{' '}
                    {estimate.areaSqFt.toLocaleString()} sq ft
                  </p>
                  <span className="text-xs font-mono-tabular font-bold text-[#111311]/85">
                    ~{selectedRegion.haulageKm.toLocaleString()} km mill haulage
                  </span>
                </div>

                <div className="mt-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-3">
                  <div>
                    <h2
                      id="calculator-results-heading"
                      className="text-xs font-bold text-[#111311]/80"
                    >
                      Net Embodied Carbon Avoided (A1–A4)
                    </h2>
                    <p className="mt-1 text-3xl sm:text-4xl font-extrabold font-mono-tabular tracking-tight">
                      -{estimate.carbonAvoidedTonnes.toFixed(1)} tCO₂e
                    </p>
                  </div>

                  <div className="rounded-2xl bg-[#111311] text-white px-4 py-2.5 shrink-0">
                    <p className="text-[11px] font-medium text-white/70">Reduction vs. Baseline</p>
                    <p className="text-xl font-extrabold font-mono-tabular text-accent-300">
                      -{estimate.reductionPct.toFixed(1)}%
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-xs font-semibold text-[#111311]/85">
                  Equivalent to removing ~{estimate.equivalentCarsOffRoad.toLocaleString()} passenger
                  vehicles from the road for one year · Plus{' '}
                  <span className="font-mono-tabular font-extrabold">
                    {estimate.biogenicStoredTonnes.toFixed(1)} tCO₂e
                  </span>{' '}
                  biogenic carbon stored in timber.
                </p>
              </motion.div>

              {/* Side-by-Side Comparison Bars */}
              <div className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                    Upfront Carbon Comparison
                  </h3>
                  <span className="text-xs font-mono-tabular text-[#646A63] dark:text-[#9BA399]">
                    Units: metric tons CO₂e
                  </span>
                </div>

                <div className="space-y-4">
                  {/* Traditional Baseline Bar */}
                  <div className="space-y-1.5">
                    <div className="flex items-baseline justify-between gap-2 text-sm">
                      <span className="font-bold text-[#111311] dark:text-[#F4F6F3]">
                        Traditional ({selectedTypology.baselineMaterial})
                      </span>
                      <span className="font-mono-tabular font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                        {estimate.baselineTotalTonnes.toFixed(1)} tCO₂e (
                        {estimate.baselinePerSqFt.toFixed(1)} kg/ft²)
                      </span>
                    </div>
                    <div className="h-3.5 w-full rounded-full bg-[#F4F5F2] dark:bg-[#1E221D] overflow-hidden flex">
                      <div
                        className="h-full bg-[#4B514A] dark:bg-[#9BA399]"
                        style={{
                          width: `${(estimate.baselineProductTonnes / estimate.baselineTotalTonnes) * 100}%`,
                        }}
                        title={`Product stage A1-A3: ${estimate.baselineProductTonnes.toFixed(1)} tCO2e`}
                      />
                      <div
                        className="h-full bg-[#9BA399] dark:bg-[#5E655D]"
                        style={{
                          width: `${(estimate.baselineTransportTonnes / estimate.baselineTotalTonnes) * 100}%`,
                        }}
                        title={`Transport stage A4: ${estimate.baselineTransportTonnes.toFixed(1)} tCO2e`}
                      />
                    </div>
                  </div>

                  {/* Mass Timber Bar */}
                  <div className="space-y-1.5">
                    <div className="flex items-baseline justify-between gap-2 text-sm">
                      <span className="font-bold text-accent-600 dark:text-accent-300">
                        Mass-Timber Design (
                        {framingSystem === 'full-timber' ? 'Full Timber' : 'Hybrid'})
                      </span>
                      <span className="font-mono-tabular font-extrabold text-accent-600 dark:text-accent-300">
                        {estimate.timberTotalTonnes.toFixed(1)} tCO₂e (
                        {estimate.timberPerSqFt.toFixed(1)} kg/ft²)
                      </span>
                    </div>
                    <div className="h-3.5 w-full rounded-full bg-[#F4F5F2] dark:bg-[#1E221D] overflow-hidden flex">
                      <div
                        className="h-full bg-accent-600 dark:bg-accent-300"
                        style={{
                          width: `${(estimate.timberProductTonnes / estimate.baselineTotalTonnes) * 100}%`,
                        }}
                        title={`Timber & core A1-A3: ${estimate.timberProductTonnes.toFixed(1)} tCO2e`}
                      />
                      <div
                        className="h-full bg-accent-200 dark:bg-accent-600"
                        style={{
                          width: `${(estimate.timberTransportTonnes / estimate.baselineTotalTonnes) * 100}%`,
                        }}
                        title={`Regional haulage A4: ${estimate.timberTransportTonnes.toFixed(1)} tCO2e`}
                      />
                    </div>
                  </div>
                </div>

                {/* Breakdown Legend */}
                <div className="pt-3 border-t border-black/[0.06] dark:border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#646A63] dark:text-[#9BA399]">
                  <div className="flex items-center justify-between">
                    <span>Timber &amp; Foundation A1–A3</span>
                    <span className="font-mono-tabular font-bold text-[#111311] dark:text-[#F4F6F3]">
                      {estimate.timberProductTonnes.toFixed(1)} tCO₂e
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Regional Mill Haulage A4</span>
                    <span className="font-mono-tabular font-bold text-[#111311] dark:text-[#F4F6F3]">
                      {estimate.timberTransportTonnes.toFixed(1)} tCO₂e
                    </span>
                  </div>
                </div>
              </div>

              {/* Material & Timber Volume Breakdown */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                <div className="rounded-3xl bg-white dark:bg-[#151815] p-4 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#646A63] dark:text-[#9BA399]">
                    <Layers className="h-3.5 w-3.5 text-accent-600 dark:text-accent-300" />
                    <span>CLT Slabs</span>
                  </div>
                  <p className="mt-1.5 text-xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                    {Math.round(estimate.cltVolumeM3).toLocaleString()} m³
                  </p>
                </div>

                <div className="rounded-3xl bg-white dark:bg-[#151815] p-4 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#646A63] dark:text-[#9BA399]">
                    <Building2 className="h-3.5 w-3.5 text-accent-600 dark:text-accent-300" />
                    <span>Glulam Beams</span>
                  </div>
                  <p className="mt-1.5 text-xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                    {Math.round(estimate.glulamVolumeM3).toLocaleString()} m³
                  </p>
                </div>

                <div className="col-span-2 sm:col-span-1 rounded-3xl bg-white dark:bg-[#151815] p-4 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#646A63] dark:text-[#9BA399]">
                    <Truck className="h-3.5 w-3.5 text-accent-600 dark:text-accent-300" />
                    <span>Steel Connectors</span>
                  </div>
                  <p className="mt-1.5 text-xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                    {estimate.steelConnectorsTonnes.toFixed(1)} t
                  </p>
                </div>
              </div>

              {/* 50-Year Carbon Savings Over Time Summary Chart (Recharts) */}
              <div className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <TrendingDown className="h-4 w-4 text-accent-600 dark:text-accent-300" />
                      <h3 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                        Cumulative Carbon Savings Over Time (50 Years)
                      </h3>
                    </div>
                    <p className="text-xs text-[#646A63] dark:text-[#9BA399] mt-0.5">
                      Upfront embodied carbon (Yr 0) plus projected building envelope operational
                      emissions
                    </p>
                  </div>
                  <div className="text-left sm:text-right shrink-0">
                    <p className="text-[11px] font-medium text-[#646A63] dark:text-[#9BA399]">
                      50-Yr Net Carbon Saved
                    </p>
                    <p className="text-sm font-extrabold font-mono-tabular text-accent-600 dark:text-accent-300">
                      {estimate.timelineData[estimate.timelineData.length - 1]?.cumulativeSavings.toLocaleString()}{' '}
                      tCO₂e
                    </p>
                  </div>
                </div>

                <div className="h-64 sm:h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={estimate.timelineData}
                      margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient id="traditionalGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#64748B" stopOpacity={0.28} />
                          <stop offset="95%" stopColor="#64748B" stopOpacity={0.02} />
                        </linearGradient>
                        <linearGradient id="timberGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="var(--aio-accent-400)" stopOpacity={0.42} />
                          <stop offset="95%" stopColor="var(--aio-accent-400)" stopOpacity={0.05} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#94A3B8" strokeOpacity={0.22} />
                      <XAxis
                        dataKey="yearLabel"
                        tick={{ fontSize: 11, fill: '#64748B' }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        tick={{ fontSize: 11, fill: '#64748B' }}
                        axisLine={false}
                        tickLine={false}
                        width={54}
                        tickFormatter={(val: number) => `${Math.round(val)}t`}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#151815',
                          borderColor: 'rgba(255,255,255,0.12)',
                          borderRadius: '14px',
                          color: '#F4F6F3',
                          fontSize: '12px',
                        }}
                        formatter={(value, name) => {
                          const numeric = typeof value === 'number' ? value : Number(value);
                          const formatted = Number.isFinite(numeric)
                            ? `${numeric.toLocaleString()} tCO₂e`
                            : String(value);
                          return [formatted, String(name)];
                        }}
                      />
                      <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
                      <Area
                        type="monotone"
                        dataKey="traditionalCumulative"
                        name="Traditional Materials"
                        stroke="#64748B"
                        strokeWidth={2}
                        fill="url(#traditionalGradient)"
                      />
                      <Area
                        type="monotone"
                        dataKey="massTimberCumulative"
                        name="Mass Timber"
                        stroke="var(--aio-accent-600)"
                        strokeWidth={2.5}
                        fill="url(#timberGradient)"
                      />
                      <Area
                        type="monotone"
                        dataKey="cumulativeSavings"
                        name="Net Carbon Saved"
                        stroke="#16A34A"
                        strokeWidth={2}
                        strokeDasharray="4 4"
                        fillOpacity={0}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Action Row: Save to Activity & Copy Summary */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleSaveEstimate}
                  disabled={!isLocationValid}
                  className="min-h-[44px] px-5 rounded-2xl bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] text-sm font-bold inline-flex items-center gap-2 hover:opacity-90 disabled:opacity-50 transition cursor-pointer"
                >
                  {savedNotice ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Saved to Dashboard Activity</span>
                    </>
                  ) : (
                    <>
                      <BookmarkCheck className="h-4 w-4" />
                      <span>Save Estimate</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="min-h-[44px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.06] dark:border-white/[0.08] text-sm font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-2 hover:border-accent-400 transition cursor-pointer"
                >
                  {copiedNotice ? (
                    <>
                      <Check className="h-4 w-4 text-accent-600 dark:text-accent-300" />
                      <span>Copied Summary</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Breakdown</span>
                    </>
                  )}
                </button>
              </div>
            </>
          )}
        </section>
      </div>
        </>
      )}
    </div>
  );
};
