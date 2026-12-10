import portlandAtriumImg from '../assets/images/portland_timber_atrium_1796800663118.jpg';
import portlandExteriorImg from '../assets/images/portland_timber_exterior_1796800663020.jpg';
import zurichEnvelopeImg from '../assets/images/zurich_timber_envelope_1796800663375.jpg';
import zurichExteriorImg from '../assets/images/zurich_timber_exterior_1796800663345.jpg';

export type TimberCityFilter = 'all' | 'portland' | 'zurich';

export interface TimberRenderAsset {
  id: string;
  label: string;
  caption: string;
  src: string;
  aspectRatio: '16:9' | '4:3';
  alt: string;
}

export interface EnvelopeSpecItem {
  parameter: string;
  value: string;
  detail: string;
}

export interface TimberBuildProject {
  id: 'portland' | 'zurich';
  city: string;
  country: string;
  title: string;
  typologyLabel: string;
  certification: string;
  year: string;
  areaSqFt: number;
  areaSqM: number;
  locationPreset: string;
  regionId: 'pacific-nw' | 'central-europe';
  typologyId: 'commercial' | 'residential';
  framingSystem: 'full-timber' | 'hybrid';
  structuralSummary: string;
  carbonSummary: string;
  renders: TimberRenderAsset[];
  envelopeSpecs: EnvelopeSpecItem[];
}

export const TIMBER_GALLERY_PROJECTS: TimberBuildProject[] = [
  {
    id: 'portland',
    city: 'Portland',
    country: 'Oregon, USA',
    title: 'Willamette Timber Commons',
    typologyLabel: 'Commercial Mid-Rise · 6 Stories',
    certification: 'PHIUS+ 2024 Target',
    year: '2025',
    areaSqFt: 48500,
    areaSqM: 4506,
    locationPreset: 'Portland, Oregon',
    regionId: 'pacific-nw',
    typologyId: 'commercial',
    framingSystem: 'full-timber',
    structuralSummary:
      'Regional Douglas fir glulam post-and-beam frame with 5-ply CLT floor diaphragms, charred western red cedar rainscreen, and daylight-calibrated atrium.',
    carbonSummary: '-1,180 tCO₂e upfront reduction vs. regional steel frame',
    renders: [
      {
        id: 'portland-exterior',
        label: 'Exterior Elevation',
        caption:
          'Golden-hour street facade with exposed Douglas fir glulam perimeter columns and charred cedar rainscreen.',
        src: portlandExteriorImg,
        aspectRatio: '16:9',
        alt: 'Six-story mass-timber commercial building in Portland Oregon with exposed Douglas fir glulam columns and triple-glazed facade',
      },
      {
        id: 'portland-atrium',
        label: 'Daylight Atrium',
        caption:
          'Double-height clerestory atrium showcasing long-span glulam girders and acoustic 5-ply CLT soffits.',
        src: portlandAtriumImg,
        aspectRatio: '4:3',
        alt: 'Sunlit mass-timber atrium interior in Portland with Douglas fir beams and clerestory daylighting',
      },
    ],
    envelopeSpecs: [
      {
        parameter: 'Wall Assembly',
        value: 'R-38 (U = 0.15 W/m²K)',
        detail: '5-ply CLT + vapor-open membrane + 200 mm mineral wool continuous insulation',
      },
      {
        parameter: 'Roof Assembly',
        value: 'R-52 (U = 0.11 W/m²K)',
        detail: '7-ply CLT structural deck + tapered polyiso over acoustic mat',
      },
      {
        parameter: 'Glazing & Framing',
        value: 'U-0.14 (0.80 W/m²K) · SHGC 0.28',
        detail: 'Triple-pane low-E thermally broken curtain wall with exterior cedar fins',
      },
      {
        parameter: 'Airtightness',
        value: '0.42 ACH50',
        detail: 'Continuous smart vapor retarder taped at all slab-to-wall CLT junctions',
      },
      {
        parameter: 'Ventilation & EUI',
        value: '86% ERV · 21 kBtu/ft²·yr',
        detail: 'Dedicated outdoor air system with enthalpy wheel and night-flush louvers',
      },
      {
        parameter: 'Timber Supply',
        value: '180 km regional haulage',
        detail: 'FSC-certified Oregon & Washington Douglas fir mills (1,128 m³ structural wood)',
      },
    ],
  },
  {
    id: 'zurich',
    city: 'Zurich',
    country: 'Switzerland',
    title: 'Dolderstrasse Passive Timber',
    typologyLabel: 'Multi-Family Residential · 5 Stories',
    certification: 'Minergie-P-Eco',
    year: '2026',
    areaSqFt: 34200,
    areaSqM: 3177,
    locationPreset: 'Zurich, Switzerland',
    regionId: 'central-europe',
    typologyId: 'residential',
    framingSystem: 'full-timber',
    structuralSummary:
      'Prefabricated PEFC Swiss spruce CLT wall and floor cassettes with wood-fiber continuous insulation, thermally decoupled balconies, and operable oak brise-soleil.',
    carbonSummary: '-940 tCO₂e upfront reduction vs. cast-in-place concrete',
    renders: [
      {
        id: 'zurich-exterior',
        label: 'Facade & Loggias',
        caption:
          'Prefabricated Swiss spruce CLT grid with recessed timber loggias and adjustable oak solar shading louvers.',
        src: zurichExteriorImg,
        aspectRatio: '16:9',
        alt: 'Five-story Swiss Minergie-P mass-timber residential building in Zurich with prefabricated spruce CLT facade and timber balconies',
      },
      {
        id: 'zurich-envelope',
        label: 'Passive Wall Section',
        caption:
          'Isometric slab-to-wall thermal bridge detail: 200 mm spruce CLT, 300 mm wood-fiber insulation, and triple glazing.',
        src: zurichEnvelopeImg,
        aspectRatio: '4:3',
        alt: 'Architectural cross-section render of Zurich passive-house mass-timber wall and floor assembly with wood-fiber insulation',
      },
    ],
    envelopeSpecs: [
      {
        parameter: 'Wall Assembly',
        value: 'R-46 (U = 0.12 W/m²K)',
        detail: '200 mm 5-ply spruce CLT + 300 mm rigid wood-fiber insulation + charred larch cladding',
      },
      {
        parameter: 'Roof Assembly',
        value: 'R-60 (U = 0.10 W/m²K)',
        detail: 'Prefabricated timber box-beam roof with blown cellulose and extensive sedum mat',
      },
      {
        parameter: 'Glazing & Framing',
        value: 'Ug = 0.60 W/m²K · g = 0.50',
        detail: 'Passive-certified wood-aluminum triple glazing with exterior oak shading louvers',
      },
      {
        parameter: 'Airtightness',
        value: '0.35 ACH50',
        detail: 'Factory-applied airtightness foil tested pre-handover per SIA 380/1',
      },
      {
        parameter: 'Ventilation & Demand',
        value: '91% HRV · 14.8 kWh/m²·yr',
        detail: 'Balanced heat-recovery ventilation paired with ground-source heat pump',
      },
      {
        parameter: 'Timber Supply',
        value: '160 km DACH haulage',
        detail: 'PEFC Swiss & Austrian spruce-fir fabrication (762 m³ prefabricated elements)',
      },
    ],
  },
];
