import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Flame,
  Layers,
  ShieldCheck,
  Thermometer,
  Wind,
} from 'lucide-react';
import { DeveloperCredit } from '../common/DeveloperCredit';

type AssemblyPresetId = 'portland-wall' | 'zurich-wall' | 'passive-roof';

interface EnvelopeLayerSpec {
  id: string;
  order: number;
  name: string;
  material: string;
  category: 'Cladding' | 'Drainage' | 'Insulation' | 'Weather Barrier' | 'Structure' | 'Airtightness' | 'Interior';
  thicknessMm: number;
  lambdaWmK: number; // W/(m·K) — thermal conductivity (airspace uses effective lambda)
  sdMeters: string; // Vapor diffusion equivalent air thickness
  colorLight: string;
  colorDark: string;
  pattern: 'cladding' | 'air' | 'membrane' | 'insulation' | 'clt' | 'gypsum';
  engineeringRole: string;
  thermalNote: string;
}

interface AssemblyPreset {
  id: AssemblyPresetId;
  name: string;
  location: string;
  standard: string;
  airtightness: string;
  glazingUg: string;
  heatRecovery: string;
  description: string;
  layers: EnvelopeLayerSpec[]; // Ordered Exterior -> Interior
}

const ASSEMBLY_PRESETS: AssemblyPreset[] = [
  {
    id: 'portland-wall',
    name: 'Portland PHIUS+ Wall',
    location: 'Portland, OR',
    standard: 'PHIUS+ 2024',
    airtightness: '0.42 ACH50',
    glazingUg: '0.80 W/m²K (Triple Low-E)',
    heatRecovery: '86% Enthalpy ERV',
    description:
      '5-ply Douglas fir CLT core wrapped with continuous high-density mineral wool outside the vapor-open WRB to eliminate structural thermal bridging.',
    layers: [
      {
        id: 'rainscreen',
        order: 1,
        name: 'Charred Cedar Rainscreen',
        material: '19 mm Western Red Cedar Shou Sugi Ban',
        category: 'Cladding',
        thicknessMm: 19,
        lambdaWmK: 0.12,
        sdMeters: '0.5 m',
        colorLight: '#49423B',
        colorDark: '#3B352F',
        pattern: 'cladding',
        engineeringRole: 'Primary UV, wind-driven rain, and mechanical weather shield.',
        thermalNote: 'Ventilated behind cladding; excluded from steady-state R-value per EN ISO 6946.',
      },
      {
        id: 'cavity',
        order: 2,
        name: 'Ventilated Drainage Cavity',
        material: '25 mm thermally broken Z-furring channel',
        category: 'Drainage',
        thicknessMm: 25,
        lambdaWmK: 0.18,
        sdMeters: '0.01 m',
        colorLight: '#D8DDD4',
        colorDark: '#262C25',
        pattern: 'air',
        engineeringRole: 'Capillary break and convective drying plane for outward vapor drive.',
        thermalNote: 'Thermally broken fiberglass clips cut point-fastener thermal bridging by 78%.',
      },
      {
        id: 'ci',
        order: 3,
        name: 'Continuous Mineral Wool',
        material: '200 mm rigid hydrophobic rockwool board',
        category: 'Insulation',
        thicknessMm: 200,
        lambdaWmK: 0.034,
        sdMeters: '0.2 m',
        colorLight: '#C8D8A8',
        colorDark: '#3A4A28',
        pattern: 'insulation',
        engineeringRole: 'Primary uninterrupted thermal blanket keeping the timber core warm and dry.',
        thermalNote: 'Delivers ~79% of wall R-value while remaining non-combustible and vapor-open.',
      },
      {
        id: 'wrb',
        order: 4,
        name: 'Vapor-Open WRB Membrane',
        material: '1.5 mm monolithic breathable acrylic film',
        category: 'Weather Barrier',
        thicknessMm: 2,
        lambdaWmK: 0.22,
        sdMeters: '0.05 m',
        colorLight: '#5C7C62',
        colorDark: '#4B6B52',
        pattern: 'membrane',
        engineeringRole: 'Blocks bulk liquid water and windwashing while letting interior moisture diffuse out.',
        thermalNote: 'Prevents convective air looping inside exterior mineral wool batts.',
      },
      {
        id: 'clt',
        order: 5,
        name: '5-Ply Structural CLT Core',
        material: '175 mm FSC Douglas Fir cross-laminated timber',
        category: 'Structure',
        thicknessMm: 175,
        lambdaWmK: 0.12,
        sdMeters: '3.5 m',
        colorLight: '#D8B37C',
        colorDark: '#9A7746',
        pattern: 'clt',
        engineeringRole: 'Gravity and lateral shear structure with high interior thermal mass buffering.',
        thermalNote: 'Adds ~1.46 m²K/W conductive resistance plus 42 kg/m² biogenic carbon storage.',
      },
      {
        id: 'airtight',
        order: 6,
        name: 'Smart Vapor & Air Control',
        material: '1 mm humidity-variable taped polyamide membrane',
        category: 'Airtightness',
        thicknessMm: 1,
        lambdaWmK: 0.20,
        sdMeters: '0.25–15 m',
        colorLight: '#8ED134',
        colorDark: '#8ED134',
        pattern: 'membrane',
        engineeringRole: 'Continuous 0.42 ACH50 airtightness plane taped across every CLT floor-to-wall joint.',
        thermalNote: 'Eliminates infiltration heat loss and winter interstitial condensation risk.',
      },
      {
        id: 'service',
        order: 7,
        name: 'Insulated MEP Service Cavity',
        material: '45 mm timber batten + wool + 16 mm Type-X gypsum',
        category: 'Interior',
        thicknessMm: 61,
        lambdaWmK: 0.065,
        sdMeters: '0.3 m',
        colorLight: '#EFEFE9',
        colorDark: '#30342F',
        pattern: 'gypsum',
        engineeringRole: 'Protects the airtight membrane from electrical boxes and plumbing penetrations.',
        thermalNote: 'Keeps electrical outlets inside the heated envelope without piercing the air barrier.',
      },
    ],
  },
  {
    id: 'zurich-wall',
    name: 'Zurich Minergie-P Wall',
    location: 'Zurich, CH',
    standard: 'Minergie-P-Eco',
    airtightness: '0.35 ACH50',
    glazingUg: '0.60 W/m²K (Wood-Alu)',
    heatRecovery: '91% Counterflow HRV',
    description:
      'Swiss spruce 5-ply CLT cassette insulated with 300 mm rigid wood-fiber board for ultra-low Alpine heating demand (14.8 kWh/m²·yr).',
    layers: [
      {
        id: 'larch',
        order: 1,
        name: 'Pre-Weathered Larch Cladding',
        material: '24 mm vertical Siberian/Alpine larch',
        category: 'Cladding',
        thicknessMm: 24,
        lambdaWmK: 0.13,
        sdMeters: '0.6 m',
        colorLight: '#735C44',
        colorDark: '#5A4733',
        pattern: 'cladding',
        engineeringRole: 'Durable bio-based rainscreen paired with operable oak brise-soleil.',
        thermalNote: 'Shields exterior wood-fiber insulation from solar overheating and rain.',
      },
      {
        id: 'air-gap',
        order: 2,
        name: 'Counter-Battened Air Channel',
        material: '30 mm cross-ventilated rear drain cavity',
        category: 'Drainage',
        thicknessMm: 30,
        lambdaWmK: 0.18,
        sdMeters: '0.01 m',
        colorLight: '#D8DDD4',
        colorDark: '#262C25',
        pattern: 'air',
        engineeringRole: 'Equalizes wind pressure and removes solar heat buildup in summer.',
        thermalNote: 'Maintains exterior facade surface boundary stability.',
      },
      {
        id: 'woodfiber',
        order: 3,
        name: 'Rigid Wood-Fiber Insulation',
        material: '300 mm dual-density tongue-and-groove wood fiber',
        category: 'Insulation',
        thicknessMm: 300,
        lambdaWmK: 0.038,
        sdMeters: '0.9 m',
        colorLight: '#D5C392',
        colorDark: '#5C4F2D',
        pattern: 'insulation',
        engineeringRole: 'Ultra-thick continuous bio-insulation delivering high summer phase-shift delay (14 hrs).',
        thermalNote: 'High specific heat capacity (2,100 J/kg·K) dampens summer peak temperatures.',
      },
      {
        id: 'windtight',
        order: 4,
        name: 'Diffusion-Open Wind Foil',
        material: '1.5 mm reinforced wood-fiber-fleece wind barrier',
        category: 'Weather Barrier',
        thicknessMm: 2,
        lambdaWmK: 0.20,
        sdMeters: '0.03 m',
        colorLight: '#5C7C62',
        colorDark: '#4B6B52',
        pattern: 'membrane',
        engineeringRole: 'Locks still air inside the 300 mm wood-fiber layer under Alpine wind gusts.',
        thermalNote: 'Vapor-open (Sd 0.03 m) guarantees safe outward drying year-round.',
      },
      {
        id: 'spruce-clt',
        order: 5,
        name: 'PEFC Swiss Spruce CLT',
        material: '200 mm 5-ply factory-prefabricated CLT wall',
        category: 'Structure',
        thicknessMm: 200,
        lambdaWmK: 0.11,
        sdMeters: '4.0 m',
        colorLight: '#E3C38F',
        colorDark: '#A6834D',
        pattern: 'clt',
        engineeringRole: 'Load-bearing panelized timber wall with pre-milled window thermal breaks.',
        thermalNote: 'Structural mass contributes ~1.82 m²K/W while staying uniformly above 19°C.',
      },
      {
        id: 'foil',
        order: 6,
        name: 'Factory Airtightness Layer',
        material: '1 mm SIA 380/1 certified continuous vapor retarder',
        category: 'Airtightness',
        thicknessMm: 1,
        lambdaWmK: 0.20,
        sdMeters: '5.0 m',
        colorLight: '#8ED134',
        colorDark: '#8ED134',
        pattern: 'membrane',
        engineeringRole: 'Blower-door verified at 0.35 ACH50 before interior fit-out.',
        thermalNote: 'Pairs with 91% counterflow HRV to eliminate uncontrolled cold drafts.',
      },
      {
        id: 'chalk-plaster',
        order: 7,
        name: 'Gypsum Fiber & Service Zone',
        material: '40 mm mineral wool chase + 15 mm Fermacell board',
        category: 'Interior',
        thicknessMm: 55,
        lambdaWmK: 0.072,
        sdMeters: '0.25 m',
        colorLight: '#F3F2EC',
        colorDark: '#30342F',
        pattern: 'gypsum',
        engineeringRole: 'Zero-VOC humidity-buffering interior wall finish and conduit chase.',
        thermalNote: 'Keeps total wall U-value at 0.10–0.12 W/m²K (R-46+ passive benchmark).',
      },
    ],
  },
  {
    id: 'passive-roof',
    name: 'Minergie / PHIUS Roof',
    location: 'Roof Assembly (R-60)',
    standard: 'SIA 380 / PHIUS+',
    airtightness: '0.35 ACH50',
    glazingUg: 'Triple Clerestory 0.65 W/m²K',
    heatRecovery: '91% HRV Integration',
    description:
      '7-ply CLT structural roof deck topped with tapered high-R continuous insulation and ballast/sedum layer to block winter stack-effect heat loss.',
    layers: [
      {
        id: 'sedum',
        order: 1,
        name: 'Extensive Sedum & Ballast',
        material: '90 mm vegetative substrate + drainage mat',
        category: 'Cladding',
        thicknessMm: 90,
        lambdaWmK: 0.45,
        sdMeters: '0.5 m',
        colorLight: '#6F9355',
        colorDark: '#486636',
        pattern: 'cladding',
        engineeringRole: 'Stormwater retention, urban cooling, and UV protection for waterproofing.',
        thermalNote: 'Reduces peak summer roof membrane temperatures by up to 28°C.',
      },
      {
        id: 'epdm',
        order: 2,
        name: 'Root-Resistant Waterproofing',
        material: '4 mm welded FPO/EPDM single-ply membrane',
        category: 'Drainage',
        thicknessMm: 4,
        lambdaWmK: 0.23,
        sdMeters: '80 m',
        colorLight: '#3E423D',
        colorDark: '#232722',
        pattern: 'membrane',
        engineeringRole: '100% monolithic waterproof barrier above the exterior thermal envelope.',
        thermalNote: 'Warm-roof position prevents thermal shock and keeps the vapor barrier warm.',
      },
      {
        id: 'roof-insul',
        order: 3,
        name: 'Tapered High-R Insulation',
        material: '320 mm blown cellulose / dual polyiso over-deck',
        category: 'Insulation',
        thicknessMm: 320,
        lambdaWmK: 0.035,
        sdMeters: '1.2 m',
        colorLight: '#D8DEA9',
        colorDark: '#48522E',
        pattern: 'insulation',
        engineeringRole: 'Deepest insulation plane on the building, blocking upward winter stack heat loss.',
        thermalNote: 'Provides ~9.14 m²K/W (R-52 alone), anchoring total roof R-60 performance.',
      },
      {
        id: 'roof-vb',
        order: 4,
        name: 'Deck Vapor & Air Barrier',
        material: '2 mm self-adhered vapor control foil on CLT',
        category: 'Airtightness',
        thicknessMm: 2,
        lambdaWmK: 0.20,
        sdMeters: '100 m',
        colorLight: '#8ED134',
        colorDark: '#8ED134',
        pattern: 'membrane',
        engineeringRole: 'Acts as temporary weather-in membrane during construction and permanent air seal.',
        thermalNote: 'Maintained well above dew-point temperature beneath 320 mm exterior insulation.',
      },
      {
        id: 'roof-clt',
        order: 5,
        name: '7-Ply Structural CLT Deck',
        material: '245 mm cross-laminated timber roof diaphragm',
        category: 'Structure',
        thicknessMm: 245,
        lambdaWmK: 0.12,
        sdMeters: '5.0 m',
        colorLight: '#DDB782',
        colorDark: '#9A7746',
        pattern: 'clt',
        engineeringRole: 'Long-span acoustic and structural diaphragm exposed on the interior ceiling.',
        thermalNote: 'Acoustic perforations + wood soffit contribute 2.04 m²K/W thermal resistance.',
      },
    ],
  },
];

const BENCHMARKS = [
  { id: 'uninsulated', label: 'Uninsulated Masonry', uValue: 1.6 },
  { id: 'code', label: 'Code-Minimum Wall', uValue: 0.35 },
  { id: 'portland', label: 'Portland PHIUS+ 2024', uValue: 0.15 },
  { id: 'zurich', label: 'Zurich Minergie-P', uValue: 0.12 },
];

export const PassiveEnvelopeDiagram: React.FC = () => {
  const [presetId, setPresetId] = useState<AssemblyPresetId>('zurich-wall');
  const [selectedLayerId, setSelectedLayerId] = useState<string>('woodfiber');
  const [outdoorTempC, setOutdoorTempC] = useState<number>(-5);
  const [exploded, setExploded] = useState<boolean>(false);
  const [showThermalCurve, setShowThermalCurve] = useState<boolean>(true);

  const indoorTempC = 21;
  const preset = ASSEMBLY_PRESETS.find((p) => p.id === presetId) ?? ASSEMBLY_PRESETS[0];

  const handleSelectPreset = (nextId: AssemblyPresetId) => {
    setPresetId(nextId);
    const nextPreset = ASSEMBLY_PRESETS.find((p) => p.id === nextId) ?? ASSEMBLY_PRESETS[0];
    const primaryInsulation = nextPreset.layers.find((l) => l.category === 'Insulation');
    setSelectedLayerId(primaryInsulation?.id ?? nextPreset.layers[0].id);
  };

  // Steady-state thermal calculation per EN ISO 6946
  const physics = useMemo(() => {
    const rSe = 0.04; // External surface thermal resistance (m²K/W)
    const rSi = 0.13; // Internal surface thermal resistance (m²K/W)

    // Ventilated outer rainscreen cladding & cavity in wall assemblies sit outside the thermal boundary
    const hasVentilatedRainscreen = preset.layers[0]?.category === 'Cladding' && preset.layers[1]?.category === 'Drainage';

    const layerCalcs = preset.layers.map((layer, index) => {
      const excludedVentilated = hasVentilatedRainscreen && index <= 1;
      const rLayer = excludedVentilated
        ? 0.02 // minimal effective boundary contribution outside cavity
        : (layer.thicknessMm / 1000) / Math.max(0.01, layer.lambdaWmK);
      return {
        ...layer,
        excludedVentilated,
        rValueSI: rLayer,
        rValueImperial: rLayer * 5.678263,
      };
    });

    const sumLayersR = layerCalcs.reduce((sum, l) => sum + l.rValueSI, 0);
    const totalRSI = rSe + sumLayersR + rSi;
    const totalRImperial = totalRSI * 5.678263;
    const uValue = 1 / totalRSI;

    const deltaT = indoorTempC - outdoorTempC; // Positive in winter, negative in summer
    const heatFluxWm2 = uValue * deltaT; // W/m²
    const codeHeatFluxWm2 = 0.35 * deltaT;
    const heatLossReductionPct =
      Math.abs(codeHeatFluxWm2) > 0.01
        ? ((Math.abs(codeHeatFluxWm2) - Math.abs(heatFluxWm2)) / Math.abs(codeHeatFluxWm2)) * 100
        : 0;

    // Boundary temperatures from Exterior surface -> Interior surface
    let runningR = rSe;
    const boundaryTemps: number[] = [
      outdoorTempC + (deltaT * runningR) / totalRSI,
    ];

    const enrichedLayers = layerCalcs.map((l) => {
      const startTemp = outdoorTempC + (deltaT * runningR) / totalRSI;
      runningR += l.rValueSI;
      const endTemp = outdoorTempC + (deltaT * runningR) / totalRSI;
      boundaryTemps.push(endTemp);
      return {
        ...l,
        sharePct: (l.rValueSI / sumLayersR) * 100,
        startTempC: startTemp,
        endTempC: endTemp,
        deltaTC: endTemp - startTemp,
      };
    });

    const totalThicknessMm = preset.layers.reduce((sum, l) => sum + l.thicknessMm, 0);

    return {
      layers: enrichedLayers,
      boundaryTemps,
      totalRSI,
      totalRImperial,
      uValue,
      deltaT,
      heatFluxWm2,
      codeHeatFluxWm2,
      heatLossReductionPct,
      totalThicknessMm,
    };
  }, [preset, outdoorTempC]);

  const activeLayer =
    physics.layers.find((l) => l.id === selectedLayerId) ??
    physics.layers.find((l) => l.category === 'Insulation') ??
    physics.layers[0];

  // Build SVG geometry for the cross-section diagram
  const svgGeometry = useMemo(() => {
    const padLeft = 56;
    const padRight = 56;
    const width = 760;
    const drawWidth = width - padLeft - padRight;
    const gapPx = exploded ? 10 : 1.5;

    // Scale layer widths with comfortable minimum visual widths so thin vapor membranes are selectable
    const rawWidths = physics.layers.map((l) => {
      if (l.thicknessMm <= 4) return 14;
      if (l.thicknessMm <= 30) return 36;
      if (l.thicknessMm <= 95) return 58;
      return Math.max(85, Math.min(200, l.thicknessMm * 0.65));
    });

    const totalRaw = rawWidths.reduce((s, w) => s + w, 0) + gapPx * (rawWidths.length - 1);
    const scale = drawWidth / totalRaw;

    let cursorX = padLeft;
    const boxes = physics.layers.map((layer, idx) => {
      const w = rawWidths[idx] * scale;
      const x = cursorX;
      cursorX += w + gapPx * scale;
      return {
        layer,
        x,
        w,
        centerX: x + w / 2,
      };
    });

    // Temperature curve polyline points mapped onto SVG Y range [64 .. 236]
    const minPlotT = Math.min(outdoorTempC, indoorTempC) - 3;
    const maxPlotT = Math.max(outdoorTempC, indoorTempC) + 3;
    const mapTempToY = (t: number) => {
      const ratio = (t - minPlotT) / Math.max(1, maxPlotT - minPlotT);
      return 236 - ratio * 164; // higher temp near top (y=72), colder near bottom (y=236)
    };

    const tempPoints: { x: number; y: number; temp: number }[] = [
      {
        x: boxes[0].x,
        y: mapTempToY(physics.boundaryTemps[0]),
        temp: physics.boundaryTemps[0],
      },
      ...boxes.map((b, i) => ({
        x: b.x + b.w,
        y: mapTempToY(physics.boundaryTemps[i + 1]),
        temp: physics.boundaryTemps[i + 1],
      })),
    ];

    const polylineStr = tempPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

    return {
      width,
      height: 310,
      padLeft,
      padRight,
      boxes,
      tempPoints,
      polylineStr,
    };
  }, [physics, exploded, outdoorTempC]);

  return (
    <div className="space-y-6">
      {/* Header & Assembly Preset Selector */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-accent-600 dark:text-accent-300">
            Interactive Cross-Section &amp; Hygrothermal Physics
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3] text-balance">
            Passive Envelope Engineering Diagram
          </h2>
          <p className="mt-1.5 text-sm text-[#646A63] dark:text-[#9BA399] max-w-2xl">
            Tap any layer inside the wall or roof section to inspect its thermal resistance, vapor permeability, and real-time temperature profile across exterior-to-interior boundaries.
          </p>
        </div>

        {/* Preset Switcher */}
        <div
          role="tablist"
          aria-label="Choose passive envelope assembly preset"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] self-start lg:self-auto shrink-0"
        >
          {ASSEMBLY_PRESETS.map((item) => {
            const active = item.id === presetId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectPreset(item.id)}
                className={`min-h-[38px] px-3.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                  active
                    ? 'bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] shadow-xs'
                    : 'text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-[#F4F6F3]'
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Key Thermal Performance Strip (clean unboxed metrics separated by hairlines) */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-black/[0.06] dark:border-white/[0.08] pb-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#646A63] dark:text-[#9BA399]">
              <span className="font-bold text-accent-600 dark:text-accent-300">{preset.location}</span>
              <span aria-hidden="true">·</span>
              <span>{preset.standard}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">{preset.airtightness}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">{physics.totalThicknessMm} mm total depth</span>
            </div>
            <p className="text-xs sm:text-sm text-[#4B514A] dark:text-[#B8BFB6] max-w-3xl">
              {preset.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setExploded((v) => !v)}
              aria-pressed={exploded}
              className={`min-h-[38px] px-3.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                exploded
                  ? 'bg-accent-300 text-[#111311]'
                  : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3]'
              }`}
            >
              {exploded ? 'Exploded Layers' : 'Compact Section'}
            </button>
            <button
              type="button"
              onClick={() => setShowThermalCurve((v) => !v)}
              aria-pressed={showThermalCurve}
              className={`min-h-[38px] px-3.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                showThermalCurve
                  ? 'bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311]'
                  : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3]'
              }`}
            >
              {showThermalCurve ? 'Thermal Curve: On' : 'Thermal Curve: Off'}
            </button>
          </div>
        </div>

        {/* Interactive Cross-Section SVG Canvas */}
        <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#101310] border border-black/[0.05] dark:border-white/[0.06] p-3 sm:p-4 overflow-x-auto">
          <svg
            viewBox={`0 0 ${svgGeometry.width} ${svgGeometry.height}`}
            className="w-full min-w-[540px] h-auto select-none"
            role="img"
            aria-label={`Interactive cross-section diagram of ${preset.name}`}
          >
            <defs>
              {/* Wood fiber / Mineral wool hatch pattern */}
              <pattern id="insulHatch" width="12" height="12" patternUnits="userSpaceOnUse">
                <path
                  d="M0 6 Q3 2 6 6 T12 6"
                  fill="none"
                  stroke="rgba(17,19,17,0.22)"
                  strokeWidth="1.2"
                />
              </pattern>
              {/* Cross-Laminated Timber ply layers pattern */}
              <pattern id="cltPlies" width="24" height="24" patternUnits="userSpaceOnUse">
                <line x1="8" y1="0" x2="8" y2="24" stroke="rgba(17,19,17,0.16)" strokeWidth="1" />
                <line x1="16" y1="0" x2="16" y2="24" stroke="rgba(17,19,17,0.16)" strokeWidth="1" />
                <path d="M0 12 H24" stroke="rgba(17,19,17,0.10)" strokeWidth="1" strokeDasharray="3 3" />
              </pattern>
              {/* Air cavity dotted flow pattern */}
              <pattern id="airFlow" width="16" height="24" patternUnits="userSpaceOnUse">
                <path
                  d="M8 20 V6 M5 9 L8 5 L11 9"
                  fill="none"
                  stroke="rgba(100,106,99,0.45)"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </pattern>
            </defs>

            {/* Exterior & Interior Zone Headers */}
            <text
              x={svgGeometry.padLeft}
              y="26"
              className="fill-[#646A63] dark:fill-[#9BA399] text-[11px] font-bold"
            >
              Exterior ({outdoorTempC}°C)
            </text>
            <text
              x={svgGeometry.width - svgGeometry.padRight}
              y="26"
              textAnchor="end"
              className="fill-accent-600 dark:fill-accent-300 text-[11px] font-bold"
            >
              Interior ({indoorTempC}°C Comfort)
            </text>

            {/* Exterior arrow & Interior shield */}
            <line
              x1={svgGeometry.padLeft}
              y1="36"
              x2={svgGeometry.width - svgGeometry.padRight}
              y2="36"
              stroke="currentColor"
              className="text-black/10 dark:text-white/10"
              strokeWidth="1"
            />

            {/* Clickable Layer Rectangles */}
            {svgGeometry.boxes.map(({ layer, x, w, centerX }) => {
              const isSelected = layer.id === activeLayer.id;
              const topY = isSelected ? 48 : 54;
              const boxHeight = isSelected ? 212 : 200;

              return (
                <g
                  key={layer.id}
                  onClick={() => setSelectedLayerId(layer.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedLayerId(layer.id);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect layer ${layer.order}: ${layer.name}`}
                  className="cursor-pointer focus:outline-none"
                >
                  <rect
                    x={x}
                    y={topY}
                    width={w}
                    height={boxHeight}
                    rx={layer.thicknessMm <= 4 ? 2 : 6}
                    fill={layer.colorLight}
                    stroke={isSelected ? 'var(--aio-accent-400)' : 'rgba(17,19,17,0.18)'}
                    strokeWidth={isSelected ? 3 : 1}
                  />

                  {/* Material Texture Overlay */}
                  {layer.pattern === 'insulation' && (
                    <rect
                      x={x}
                      y={topY}
                      width={w}
                      height={boxHeight}
                      rx={6}
                      fill="url(#insulHatch)"
                    />
                  )}
                  {layer.pattern === 'clt' && (
                    <rect
                      x={x}
                      y={topY}
                      width={w}
                      height={boxHeight}
                      rx={6}
                      fill="url(#cltPlies)"
                    />
                  )}
                  {layer.pattern === 'air' && (
                    <rect
                      x={x}
                      y={topY}
                      width={w}
                      height={boxHeight}
                      rx={4}
                      fill="url(#airFlow)"
                    />
                  )}

                  {/* Layer Order Badge at Bottom */}
                  <circle
                    cx={centerX}
                    cy="284"
                    r="11"
                    fill={isSelected ? 'var(--aio-accent-300)' : '#111311'}
                  />
                  <text
                    x={centerX}
                    y="288"
                    textAnchor="middle"
                    fill={isSelected ? '#111311' : '#FFFFFF'}
                    fontSize="11"
                    fontWeight="800"
                    fontFamily="monospace"
                  >
                    {layer.order}
                  </text>
                </g>
              );
            })}

            {/* Real-Time Temperature Gradient Curve Overlay */}
            {showThermalCurve && (
              <g pointerEvents="none">
                <polyline
                  points={svgGeometry.polylineStr}
                  fill="none"
                  stroke="#111311"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.22"
                />
                <polyline
                  points={svgGeometry.polylineStr}
                  fill="none"
                  stroke="var(--aio-accent-400)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {svgGeometry.tempPoints.map((pt, idx) => {
                  const showDot =
                    idx === 0 ||
                    idx === svgGeometry.tempPoints.length - 1 ||
                    idx % 2 === 1;
                  if (!showDot) return null;
                  return (
                    <g key={idx}>
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="4.5"
                        fill="#FFFFFF"
                        stroke="var(--aio-accent-600)"
                        strokeWidth="2.2"
                      />
                      <rect
                        x={pt.x - 19}
                        y={pt.y - 23}
                        width="38"
                        height="16"
                        rx="4"
                        fill="#111311"
                        fillOpacity="0.86"
                      />
                      <text
                        x={pt.x}
                        y={pt.y - 11.5}
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="9.5"
                        fontWeight="700"
                        fontFamily="monospace"
                      >
                        {pt.temp.toFixed(1)}°
                      </text>
                    </g>
                  );
                })}
              </g>
            )}
          </svg>

          {/* Compact Legend Strip */}
          <div className="mt-2 pt-2.5 border-t border-black/[0.06] dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#646A63] dark:text-[#9BA399]">
            <span>
              Numbered markers (1–{physics.layers.length}) match the layer stack below · Tap any layer to inspect
            </span>
            <span className="font-mono-tabular">
              Outdoor {outdoorTempC}°C → Indoor {indoorTempC}°C (ΔT {Math.abs(physics.deltaT)} K)
            </span>
          </div>
        </div>

        {/* Outdoor Temperature Simulator Slider */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center pt-1">
          <div className="md:col-span-6 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="inline-flex items-center gap-1.5 text-[#111311] dark:text-[#F4F6F3]">
                <Thermometer className="h-4 w-4 text-accent-600 dark:text-accent-300" />
                <span>Simulate Outdoor Climate</span>
              </span>
              <span className="font-mono-tabular text-accent-600 dark:text-accent-300">
                {outdoorTempC > 0 ? `+${outdoorTempC}°C` : `${outdoorTempC}°C`}{' '}
                {outdoorTempC <= 0 ? 'Winter Freeze' : outdoorTempC >= 28 ? 'Summer Peak' : 'Mild'}
              </span>
            </div>
            <input
              type="range"
              min={-15}
              max={38}
              step={1}
              value={outdoorTempC}
              onChange={(e) => setOutdoorTempC(Number(e.target.value))}
              aria-label="Outdoor temperature in degrees Celsius"
              className="lime-range w-full h-1.5 rounded-full bg-[#E3E7DF] dark:bg-[#262C24]"
            />
            <div className="flex items-center justify-between text-[11px] font-mono-tabular text-[#646A63] dark:text-[#9BA399]">
              <span>-15°C Alpine</span>
              <span>0°C Frost</span>
              <span>+21°C Neutral</span>
              <span>+38°C Heatwave</span>
            </div>
          </div>

          {/* Live Calculated Thermal KPIs */}
          <div className="md:col-span-6 grid grid-cols-3 gap-3 border-t md:border-t-0 md:border-l border-black/[0.06] dark:border-white/[0.08] pt-3 md:pt-0 md:pl-5">
            <div>
              <p className="text-[11px] text-[#646A63] dark:text-[#9BA399]">Assembly U-Value</p>
              <p className="mt-0.5 text-base sm:text-lg font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                {physics.uValue.toFixed(2)} <span className="text-xs font-semibold">W/m²K</span>
              </p>
              <p className="text-[11px] font-mono-tabular text-accent-600 dark:text-accent-300">
                R-{Math.round(physics.totalRImperial)} total
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[#646A63] dark:text-[#9BA399]">Heat Flux</p>
              <p className="mt-0.5 text-base sm:text-lg font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                {Math.abs(physics.heatFluxWm2).toFixed(1)} <span className="text-xs font-semibold">W/m²</span>
              </p>
              <p className="text-[11px] font-mono-tabular text-[#646A63] dark:text-[#9BA399]">
                {physics.heatFluxWm2 >= 0 ? 'Outward loss' : 'Inward gain'}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[#646A63] dark:text-[#9BA399]">vs. Code Wall</p>
              <p className="mt-0.5 text-base sm:text-lg font-extrabold font-mono-tabular text-accent-600 dark:text-accent-300">
                -{physics.heatLossReductionPct.toFixed(0)}%
              </p>
              <p className="text-[11px] text-[#646A63] dark:text-[#9BA399]">
                thermal transfer
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Two-Column Breakdown: Layer Stack Selector + Selected Layer Engineering Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Layer Stack (Exterior -> Interior) */}
        <section className="lg:col-span-6 rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3] flex items-center gap-2">
              <Layers className="h-4 w-4 text-accent-600 dark:text-accent-300" />
              <span>Assembly Layers (Exterior → Interior)</span>
            </h3>
            <span className="text-xs font-mono-tabular text-[#646A63] dark:text-[#9BA399]">
              {physics.layers.length} layers
            </span>
          </div>

          <div className="divide-y divide-black/[0.05] dark:divide-white/[0.06]">
            {physics.layers.map((layer) => {
              const selected = layer.id === activeLayer.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setSelectedLayerId(layer.id)}
                  className={`w-full min-h-[54px] py-3 px-3 rounded-xl flex items-center justify-between gap-3 text-left transition cursor-pointer ${
                    selected
                      ? 'bg-accent-100/75 dark:bg-accent-900/60'
                      : 'hover:bg-black/[0.025] dark:hover:bg-white/[0.03]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`h-7 w-7 rounded-lg text-xs font-extrabold font-mono-tabular flex items-center justify-center shrink-0 ${
                        selected
                          ? 'bg-accent-300 text-[#111311]'
                          : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3]'
                      }`}
                    >
                      {layer.order}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#111311] dark:text-[#F4F6F3] truncate">
                        {layer.name}
                      </p>
                      <p className="text-xs text-[#646A63] dark:text-[#9BA399] truncate">
                        {layer.category} · {layer.thicknessMm} mm
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-xs font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                      {layer.excludedVentilated
                        ? 'Ventilated'
                        : `R-${layer.rValueImperial.toFixed(1)}`}
                    </p>
                    <p className="text-[11px] font-mono-tabular text-accent-600 dark:text-accent-300">
                      {layer.sharePct.toFixed(0)}% share
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Active Layer Engineering Inspector + Performance Comparison */}
        <div className="lg:col-span-6 space-y-6">
          <motion.section
            key={activeLayer.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16 }}
            className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-4"
          >
            <div className="flex items-start justify-between gap-3 border-b border-black/[0.06] dark:border-white/[0.08] pb-4">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-accent-600 dark:text-accent-300">
                  Layer {activeLayer.order} · {activeLayer.category}
                </p>
                <h3 className="mt-0.5 text-lg sm:text-xl font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                  {activeLayer.name}
                </h3>
                <p className="mt-0.5 text-xs sm:text-sm text-[#646A63] dark:text-[#9BA399]">
                  {activeLayer.material}
                </p>
              </div>
              <span
                className="h-9 w-9 rounded-xl border border-black/15 shrink-0"
                style={{ backgroundColor: activeLayer.colorLight }}
                aria-hidden="true"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <p className="text-[11px] text-[#646A63] dark:text-[#9BA399]">Thickness</p>
                <p className="mt-0.5 text-sm font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                  {activeLayer.thicknessMm} mm
                </p>
              </div>
              <div>
                <p className="text-[11px] text-[#646A63] dark:text-[#9BA399]">Conductivity (λ)</p>
                <p className="mt-0.5 text-sm font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                  {activeLayer.lambdaWmK.toFixed(3)} W/mK
                </p>
              </div>
              <div>
                <p className="text-[11px] text-[#646A63] dark:text-[#9BA399]">Thermal R-Value</p>
                <p className="mt-0.5 text-sm font-extrabold font-mono-tabular text-accent-600 dark:text-accent-300">
                  {activeLayer.excludedVentilated
                    ? 'Vented'
                    : `${activeLayer.rValueSI.toFixed(2)} (R-${activeLayer.rValueImperial.toFixed(1)})`}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-[#646A63] dark:text-[#9BA399]">Vapor Diff. (Sd)</p>
                <p className="mt-0.5 text-sm font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                  {activeLayer.sdMeters}
                </p>
              </div>
            </div>

            {/* Temperature Transition Across Selected Layer */}
            <div className="border-t border-black/[0.06] dark:border-white/[0.08] pt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[#646A63] dark:text-[#9BA399]">
                Boundary Temperature Shift
              </span>
              <span className="font-mono-tabular font-extrabold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5">
                <span>{activeLayer.startTempC.toFixed(1)}°C</span>
                <ArrowRight className="h-3.5 w-3.5 text-accent-600 dark:text-accent-300" />
                <span>{activeLayer.endTempC.toFixed(1)}°C</span>
                <span className="text-accent-600 dark:text-accent-300">
                  ({activeLayer.deltaTC >= 0 ? '+' : ''}
                  {activeLayer.deltaTC.toFixed(1)} K)
                </span>
              </span>
            </div>

            <div className="space-y-2 border-t border-black/[0.06] dark:border-white/[0.08] pt-3 text-xs sm:text-sm text-[#4B514A] dark:text-[#B8BFB6]">
              <p>
                <strong className="text-[#111311] dark:text-[#F4F6F3]">Engineering Role: </strong>
                {activeLayer.engineeringRole}
              </p>
              <p>
                <strong className="text-[#111311] dark:text-[#F4F6F3]">Thermal Performance: </strong>
                {activeLayer.thermalNote}
              </p>
            </div>
          </motion.section>

          {/* Thermal Transmittance (U-Value) Performance Benchmark */}
          <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                  Thermal Insulation Benchmark (Lower U = Better)
                </h3>
                <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
                  Heat loss transmittance (W/m²K) compared against passive assemblies
                </p>
              </div>
              <Flame className="h-4 w-4 text-accent-600 dark:text-accent-300 shrink-0" />
            </div>

            <div className="space-y-3">
              {[
                ...BENCHMARKS,
                {
                  id: 'active-preset',
                  label: `Active: ${preset.name}`,
                  uValue: Number(physics.uValue.toFixed(2)),
                },
              ].map((row) => {
                const isActive = row.id === 'active-preset';
                // Lower U-value means dramatically higher insulation bar fill
                const retentionScore = Math.max(8, Math.min(100, (1 - row.uValue / 1.7) * 100));
                return (
                  <div key={row.id} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span
                        className={
                          isActive
                            ? 'font-extrabold text-[#111311] dark:text-[#F4F6F3]'
                            : 'font-semibold text-[#646A63] dark:text-[#9BA399]'
                        }
                      >
                        {row.label}
                      </span>
                      <span className="font-mono-tabular font-bold text-[#111311] dark:text-[#F4F6F3]">
                        {row.uValue.toFixed(2)} W/m²K
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-[#F4F5F2] dark:bg-[#1E221D] overflow-hidden">
                      <div
                        style={{ width: `${retentionScore}%` }}
                        className={`h-full rounded-full transition-all duration-300 ${
                          isActive
                            ? 'bg-accent-400'
                            : row.uValue <= 0.16
                              ? 'bg-accent-300/75'
                              : 'bg-[#9BA399]/55'
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-black/[0.06] dark:border-white/[0.08] text-xs">
              <div className="flex items-center gap-2 text-[#646A63] dark:text-[#9BA399]">
                <Wind className="h-4 w-4 text-accent-600 dark:text-accent-300 shrink-0" />
                <span>{preset.heatRecovery}</span>
              </div>
              <div className="flex items-center gap-2 text-[#646A63] dark:text-[#9BA399]">
                <ShieldCheck className="h-4 w-4 text-accent-600 dark:text-accent-300 shrink-0" />
                <span>{preset.glazingUg}</span>
              </div>
            </div>
          </section>
        </div>
      </div>

      <DeveloperCredit />
    </div>
  );
};
