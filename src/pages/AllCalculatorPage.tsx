import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowLeftRight,
  BadgePercent,
  Calculator,
  CalendarDays,
  Check,
  Coins,
  Copy,
  Delete,
  HeartPulse,
  History,
  Landmark,
  Percent,
  ReceiptText,
  Ruler,
  Tag,
  Trash2,
} from 'lucide-react';
import { CurrencyConverterTool } from '../components/calculator/CurrencyConverterTool';
import { useRegisterBackHandler } from '../contexts/BackNavigationContext';
import { AngleUnit, evaluateMathExpression } from '../utils/mathEval';

type CalcToolId =
  | 'hub'
  | 'scientific'
  | 'bmi'
  | 'emi'
  | 'gst'
  | 'discount'
  | 'percentage'
  | 'units'
  | 'currency'
  | 'age';

interface CalcCardMeta {
  id: Exclude<CalcToolId, 'hub'>;
  name: string;
  subtitle: string;
  Icon: React.ComponentType<{ className?: string }>;
  iconClass: string;
}

const CALCULATOR_CARDS: CalcCardMeta[] = [
  {
    id: 'scientific',
    name: 'Standard & Scientific',
    subtitle: 'Arithmetic, trig, roots & history',
    Icon: Calculator,
    iconClass: 'bg-accent-100 text-accent-700 dark:bg-accent-900 dark:text-accent-300',
  },
  {
    id: 'bmi',
    name: 'BMI & Health',
    subtitle: 'Body mass index & healthy weight',
    Icon: HeartPulse,
    iconClass: 'bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300',
  },
  {
    id: 'emi',
    name: 'EMI & Loan',
    subtitle: 'Monthly EMI, interest & schedule',
    Icon: Landmark,
    iconClass: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300',
  },
  {
    id: 'gst',
    name: 'GST / Tax',
    subtitle: 'Add or remove GST with CGST/SGST',
    Icon: ReceiptText,
    iconClass: 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300',
  },
  {
    id: 'discount',
    name: 'Discount & Price',
    subtitle: 'Sale price, tax & total savings',
    Icon: Tag,
    iconClass: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300',
  },
  {
    id: 'percentage',
    name: 'Percentage',
    subtitle: 'Share, ratio & percent change',
    Icon: BadgePercent,
    iconClass: 'bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300',
  },
  {
    id: 'units',
    name: 'Unit Converter',
    subtitle: 'Length, weight, temp, area & data',
    Icon: Ruler,
    iconClass: 'bg-violet-50 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300',
  },
  {
    id: 'currency',
    name: 'Currency Converter',
    subtitle: 'Offline major currency rates',
    Icon: Coins,
    iconClass: 'bg-yellow-50 text-yellow-700 dark:bg-yellow-950/50 dark:text-yellow-300',
  },
  {
    id: 'age',
    name: 'Age & Date Diff',
    subtitle: 'Exact age, days & birthday timer',
    Icon: CalendarDays,
    iconClass: 'bg-teal-50 text-teal-700 dark:bg-teal-950/50 dark:text-teal-300',
  },
];

// ---- UNIT CONVERTER DATA ----
type UnitCategory = 'length' | 'weight' | 'temperature' | 'area' | 'speed' | 'data';

interface UnitOption {
  id: string;
  label: string;
  symbol: string;
  toBase: (v: number) => number;
  fromBase: (v: number) => number;
}

interface UnitCategoryConfig {
  label: string;
  defaultFrom: string;
  defaultTo: string;
  presets: number[];
  units: UnitOption[];
}

const UNIT_CATALOG: Record<UnitCategory, UnitCategoryConfig> = {
  length: {
    label: 'Length',
    defaultFrom: 'm',
    defaultTo: 'ft',
    presets: [1, 10, 100, 1000],
    units: [
      { id: 'nm', label: 'Nanometers (nm)', symbol: 'nm', toBase: (v) => v * 1e-9, fromBase: (v) => v / 1e-9 },
      { id: 'um', label: 'Micrometers (µm)', symbol: 'µm', toBase: (v) => v * 1e-6, fromBase: (v) => v / 1e-6 },
      { id: 'mm', label: 'Millimeters (mm)', symbol: 'mm', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
      { id: 'cm', label: 'Centimeters (cm)', symbol: 'cm', toBase: (v) => v / 100, fromBase: (v) => v * 100 },
      { id: 'm', label: 'Meters (m)', symbol: 'm', toBase: (v) => v, fromBase: (v) => v },
      { id: 'km', label: 'Kilometers (km)', symbol: 'km', toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
      { id: 'in', label: 'Inches (in)', symbol: 'in', toBase: (v) => v * 0.0254, fromBase: (v) => v / 0.0254 },
      { id: 'ft', label: 'Feet (ft)', symbol: 'ft', toBase: (v) => v * 0.3048, fromBase: (v) => v / 0.3048 },
      { id: 'yd', label: 'Yards (yd)', symbol: 'yd', toBase: (v) => v * 0.9144, fromBase: (v) => v / 0.9144 },
      { id: 'mi', label: 'Miles (mi)', symbol: 'mi', toBase: (v) => v * 1609.344, fromBase: (v) => v / 1609.344 },
      { id: 'nmi', label: 'Nautical Miles (nmi)', symbol: 'nmi', toBase: (v) => v * 1852, fromBase: (v) => v / 1852 },
    ],
  },
  weight: {
    label: 'Weight',
    defaultFrom: 'kg',
    defaultTo: 'lb',
    presets: [1, 10, 50, 100],
    units: [
      { id: 'mcg', label: 'Micrograms (µg)', symbol: 'µg', toBase: (v) => v * 1e-9, fromBase: (v) => v / 1e-9 },
      { id: 'mg', label: 'Milligrams (mg)', symbol: 'mg', toBase: (v) => v * 1e-6, fromBase: (v) => v / 1e-6 },
      { id: 'g', label: 'Grams (g)', symbol: 'g', toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
      { id: 'kg', label: 'Kilograms (kg)', symbol: 'kg', toBase: (v) => v, fromBase: (v) => v },
      { id: 't', label: 'Metric Tons (t)', symbol: 't', toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
      { id: 'oz', label: 'Ounces (oz)', symbol: 'oz', toBase: (v) => v * 0.028349523125, fromBase: (v) => v / 0.028349523125 },
      { id: 'lb', label: 'Pounds (lb)', symbol: 'lb', toBase: (v) => v * 0.45359237, fromBase: (v) => v / 0.45359237 },
      { id: 'st', label: 'Stones (st)', symbol: 'st', toBase: (v) => v * 6.35029318, fromBase: (v) => v / 6.35029318 },
      { id: 'uston', label: 'US Short Tons (ton)', symbol: 'ton', toBase: (v) => v * 907.18474, fromBase: (v) => v / 907.18474 },
    ],
  },
  temperature: {
    label: 'Temperature',
    defaultFrom: 'c',
    defaultTo: 'f',
    presets: [-40, 0, 25, 37, 100],
    units: [
      { id: 'c', label: 'Celsius (°C)', symbol: '°C', toBase: (v) => v, fromBase: (v) => v },
      { id: 'f', label: 'Fahrenheit (°F)', symbol: '°F', toBase: (v) => ((v - 32) * 5) / 9, fromBase: (v) => (v * 9) / 5 + 32 },
      { id: 'k', label: 'Kelvin (K)', symbol: 'K', toBase: (v) => v - 273.15, fromBase: (v) => v + 273.15 },
      { id: 'r', label: 'Rankine (°R)', symbol: '°R', toBase: (v) => ((v - 491.67) * 5) / 9, fromBase: (v) => ((v + 273.15) * 9) / 5 },
    ],
  },
  area: {
    label: 'Area',
    defaultFrom: 'sqft',
    defaultTo: 'sqm',
    presets: [100, 1000, 2500, 10000],
    units: [
      { id: 'sqft', label: 'Square Feet (sq ft)', symbol: 'sq ft', toBase: (v) => v * 0.09290304, fromBase: (v) => v / 0.09290304 },
      { id: 'sqm', label: 'Square Meters (m²)', symbol: 'm²', toBase: (v) => v, fromBase: (v) => v },
      { id: 'sqyd', label: 'Square Yards / Gaj', symbol: 'sq yd', toBase: (v) => v * 0.83612736, fromBase: (v) => v / 0.83612736 },
      { id: 'acre', label: 'Acres', symbol: 'acre', toBase: (v) => v * 4046.85642, fromBase: (v) => v / 4046.85642 },
      { id: 'ha', label: 'Hectares (ha)', symbol: 'ha', toBase: (v) => v * 10000, fromBase: (v) => v / 10000 },
    ],
  },
  speed: {
    label: 'Speed',
    defaultFrom: 'kmh',
    defaultTo: 'mph',
    presets: [10, 50, 100, 120],
    units: [
      { id: 'kmh', label: 'km/h', symbol: 'km/h', toBase: (v) => v / 3.6, fromBase: (v) => v * 3.6 },
      { id: 'ms', label: 'm/s', symbol: 'm/s', toBase: (v) => v, fromBase: (v) => v },
      { id: 'mph', label: 'mph', symbol: 'mph', toBase: (v) => v * 0.44704, fromBase: (v) => v / 0.44704 },
    ],
  },
  data: {
    label: 'Data',
    defaultFrom: 'gb',
    defaultTo: 'mb',
    presets: [1, 10, 256, 1024],
    units: [
      { id: 'kb', label: 'Kilobytes (KB)', symbol: 'KB', toBase: (v) => v, fromBase: (v) => v },
      { id: 'mb', label: 'Megabytes (MB)', symbol: 'MB', toBase: (v) => v * 1024, fromBase: (v) => v / 1024 },
      { id: 'gb', label: 'Gigabytes (GB)', symbol: 'GB', toBase: (v) => v * 1024 * 1024, fromBase: (v) => v / (1024 * 1024) },
      { id: 'tb', label: 'Terabytes (TB)', symbol: 'TB', toBase: (v) => v * 1024 * 1024 * 1024, fromBase: (v) => v / (1024 * 1024 * 1024) },
    ],
  },
};

function formatConvertedNumber(val: number): string {
  if (!Number.isFinite(val)) return '—';
  const abs = Math.abs(val);
  if (abs === 0) return '0';
  if (abs >= 1e9 || abs < 1e-6) {
    return Number(val.toPrecision(6)).toString();
  }
  return Number(val.toFixed(6)).toString();
}

function formatDisplayNumber(val: number): string {
  if (!Number.isFinite(val)) return '—';
  const abs = Math.abs(val);
  if (abs === 0) return '0';
  if (abs >= 1e9 || abs < 1e-5) {
    return Number(val.toPrecision(6)).toString();
  }
  return val.toLocaleString(undefined, { maximumFractionDigits: 6 });
}

export const AllCalculatorPage: React.FC = () => {
  const [activeTool, setActiveTool] = useState<CalcToolId>('hub');

  useRegisterBackHandler(activeTool !== 'hub', () => setActiveTool('hub'));

  // ---- 1. SCIENTIFIC CALCULATOR STATE ----
  const [expr, setExpr] = useState('0');
  const [sciOpen, setSciOpen] = useState(true);
  const [angleUnit, setAngleUnit] = useState<AngleUnit>('DEG');
  const [calcError, setCalcError] = useState('');
  const [calcHistory, setCalcHistory] = useState<{ expr: string; result: string }[]>([]);

  const handleCalcAppend = (token: string) => {
    setCalcError('');
    setExpr((prev) => {
      if (prev === '0' && /^[0-9]$/.test(token)) return token;
      if (prev === '0' && (token === 'sin(' || token === 'cos(' || token === 'tan(' || token === 'sqrt(' || token === 'log(' || token === 'ln(' || token === 'π' || token === 'e' || token === '(')) {
        return token;
      }
      return prev + token;
    });
  };

  const handleCalcEquals = () => {
    try {
      const value = evaluateMathExpression(expr, angleUnit);
      const formatted = String(value);
      setCalcHistory((prev) => [{ expr, result: formatted }, ...prev].slice(0, 8));
      setExpr(formatted);
      setCalcError('');
    } catch (err) {
      setCalcError(err instanceof Error ? err.message : 'Invalid expression');
    }
  };

  const handleCalcBackspace = () => {
    setCalcError('');
    setExpr((prev) => (prev.length <= 1 ? '0' : prev.slice(0, -1)));
  };

  const handleCalcClear = () => {
    setCalcError('');
    setExpr('0');
  };

  // ---- 2. BMI CALCULATOR STATE ----
  const [bmiUnit, setBmiUnit] = useState<'metric' | 'imperial'>('metric');
  const [weightKg, setWeightKg] = useState('68');
  const [heightCm, setHeightCm] = useState('172');
  const [weightLbs, setWeightLbs] = useState('150');
  const [heightFt, setHeightFt] = useState('5');
  const [heightIn, setHeightIn] = useState('8');

  const bmiResult = useMemo(() => {
    let wKg = 0;
    let hM = 0;
    if (bmiUnit === 'metric') {
      wKg = Number(weightKg);
      hM = Number(heightCm) / 100;
    } else {
      wKg = Number(weightLbs) * 0.45359237;
      const totalInches = Number(heightFt) * 12 + Number(heightIn);
      hM = totalInches * 0.0254;
    }

    if (!Number.isFinite(wKg) || !Number.isFinite(hM) || wKg <= 0 || hM <= 0) {
      return null;
    }

    const bmi = wKg / (hM * hM);
    let category = 'Normal Weight';
    let toneClass = 'text-accent-700 dark:text-accent-300';
    if (bmi < 18.5) {
      category = 'Underweight';
      toneClass = 'text-sky-600 dark:text-sky-400';
    } else if (bmi < 25) {
      category = 'Normal Weight';
      toneClass = 'text-accent-700 dark:text-accent-300';
    } else if (bmi < 30) {
      category = 'Overweight';
      toneClass = 'text-amber-600 dark:text-amber-400';
    } else {
      category = 'Obesity';
      toneClass = 'text-rose-600 dark:text-rose-400';
    }

    const minHealthyKg = 18.5 * hM * hM;
    const maxHealthyKg = 24.9 * hM * hM;
    const markerPct = Math.min(100, Math.max(0, ((bmi - 12) / (40 - 12)) * 100));

    return {
      bmi,
      category,
      toneClass,
      minHealthyKg,
      maxHealthyKg,
      markerPct,
    };
  }, [bmiUnit, weightKg, heightCm, weightLbs, heightFt, heightIn]);

  // ---- 3. EMI / LOAN CALCULATOR STATE ----
  const [currency, setCurrency] = useState<'₹' | '$'>('₹');
  const [loanAmount, setLoanAmount] = useState('1000000');
  const [interestRate, setInterestRate] = useState('8.5');
  const [tenureValue, setTenureValue] = useState('10');
  const [tenureUnit, setTenureUnit] = useState<'years' | 'months'>('years');

  const emiResult = useMemo(() => {
    const P = Number(loanAmount);
    const annualRate = Number(interestRate);
    const rawTenure = Number(tenureValue);
    const n = tenureUnit === 'years' ? Math.round(rawTenure * 12) : Math.round(rawTenure);

    if (!Number.isFinite(P) || !Number.isFinite(annualRate) || !Number.isFinite(n) || P <= 0 || n <= 0 || annualRate < 0) {
      return null;
    }

    const r = annualRate / 12 / 100;
    const emi =
      r === 0
        ? P / n
        : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

    const totalPayment = emi * n;
    const totalInterest = totalPayment - P;
    const principalPct = totalPayment > 0 ? (P / totalPayment) * 100 : 100;

    return {
      emi,
      totalInterest,
      totalPayment,
      principal: P,
      months: n,
      principalPct,
    };
  }, [loanAmount, interestRate, tenureValue, tenureUnit]);

  // ---- 4. GST CALCULATOR STATE ----
  const [gstAmount, setGstAmount] = useState('10000');
  const [gstRate, setGstRate] = useState('18');
  const [gstMode, setGstMode] = useState<'exclusive' | 'inclusive'>('exclusive');

  const gstResult = useMemo(() => {
    const amt = Number(gstAmount);
    const rate = Number(gstRate);
    if (!Number.isFinite(amt) || !Number.isFinite(rate) || amt < 0 || rate < 0) return null;

    if (gstMode === 'exclusive') {
      const gst = (amt * rate) / 100;
      const total = amt + gst;
      return { net: amt, gst, cgst: gst / 2, sgst: gst / 2, total };
    } else {
      const net = amt / (1 + rate / 100);
      const gst = amt - net;
      return { net, gst, cgst: gst / 2, sgst: gst / 2, total: amt };
    }
  }, [gstAmount, gstRate, gstMode]);

  // ---- 5. DISCOUNT CALCULATOR STATE ----
  const [origPrice, setOrigPrice] = useState('2499');
  const [discountPct, setDiscountPct] = useState('25');
  const [extraTaxPct, setExtraTaxPct] = useState('0');

  const discountResult = useMemo(() => {
    const p = Number(origPrice);
    const d = Number(discountPct);
    const t = Number(extraTaxPct);
    if (!Number.isFinite(p) || !Number.isFinite(d) || !Number.isFinite(t) || p < 0 || d < 0 || d > 100 || t < 0) {
      return null;
    }
    const saved = (p * d) / 100;
    const discounted = p - saved;
    const tax = (discounted * t) / 100;
    const finalPrice = discounted + tax;
    return { saved, discounted, tax, finalPrice };
  }, [origPrice, discountPct, extraTaxPct]);

  // ---- 6. PERCENTAGE CALCULATOR STATE ----
  const [pctX1, setPctX1] = useState('15');
  const [pctY1, setPctY1] = useState('400');
  const [pctX2, setPctX2] = useState('45');
  const [pctY2, setPctY2] = useState('180');
  const [pctFrom, setPctFrom] = useState('120');
  const [pctTo, setPctTo] = useState('150');

  // ---- 7. UNIT CONVERTER STATE ----
  const UNIT_HISTORY_KEY = 'aio_unit_conv_history_v1';
  interface UnitConversionEntry {
    id: string;
    category: UnitCategory;
    fromUnitId: string;
    toUnitId: string;
    fromSymbol: string;
    toSymbol: string;
    fromVal: string;
    toVal: string;
    timestamp: number;
  }

  const [unitCat, setUnitCat] = useState<UnitCategory>('length');
  const [unitVal, setUnitVal] = useState('10');
  const [toUnitVal, setToUnitVal] = useState(() =>
    formatConvertedNumber(UNIT_CATALOG.length.units[7].fromBase(10))
  );
  const [fromUnitId, setFromUnitId] = useState('m');
  const [toUnitId, setToUnitId] = useState('ft');
  const [unitCopied, setUnitCopied] = useState(false);
  const [unitHistory, setUnitHistory] = useState<UnitConversionEntry[]>(() => {
    try {
      const raw = localStorage.getItem(UNIT_HISTORY_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as UnitConversionEntry[]).slice(0, 5) : [];
    } catch {
      return [];
    }
  });
  const unitHistoryDebounceRef = useRef<number | null>(null);
  const unitCopyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(UNIT_HISTORY_KEY, JSON.stringify(unitHistory));
    } catch {
      // Ignore storage errors
    }
  }, [unitHistory]);

  useEffect(() => {
    return () => {
      if (unitHistoryDebounceRef.current !== null) {
        window.clearTimeout(unitHistoryDebounceRef.current);
      }
      if (unitCopyTimerRef.current !== null) {
        window.clearTimeout(unitCopyTimerRef.current);
      }
    };
  }, []);

  const computeConversion = (
    cat: UnitCategory,
    rawVal: string,
    srcId: string,
    dstId: string
  ): string => {
    if (rawVal.trim() === '' || rawVal === '-') return '';
    const num = Number(rawVal);
    if (!Number.isFinite(num)) return '';
    const units = UNIT_CATALOG[cat].units;
    const src = units.find((u) => u.id === srcId) ?? units[0];
    const dst = units.find((u) => u.id === dstId) ?? units[0];
    return formatConvertedNumber(dst.fromBase(src.toBase(num)));
  };

  const pushUnitHistory = (
    cat: UnitCategory,
    srcId: string,
    dstId: string,
    fVal: string,
    tVal: string
  ) => {
    if (!fVal.trim() || !tVal.trim()) return;
    if (!Number.isFinite(Number(fVal)) || !Number.isFinite(Number(tVal))) return;
    const units = UNIT_CATALOG[cat].units;
    const src = units.find((u) => u.id === srcId);
    const dst = units.find((u) => u.id === dstId);
    if (!src || !dst) return;

    const entry: UnitConversionEntry = {
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      category: cat,
      fromUnitId: src.id,
      toUnitId: dst.id,
      fromSymbol: src.symbol,
      toSymbol: dst.symbol,
      fromVal: fVal.trim(),
      toVal: tVal.trim(),
      timestamp: Date.now(),
    };

    setUnitHistory((prev) => {
      const deduped = prev.filter(
        (item) =>
          !(
            item.category === entry.category &&
            item.fromUnitId === entry.fromUnitId &&
            item.toUnitId === entry.toUnitId &&
            item.fromVal === entry.fromVal
          )
      );
      return [entry, ...deduped].slice(0, 5);
    });
  };

  const scheduleUnitHistory = (
    cat: UnitCategory,
    srcId: string,
    dstId: string,
    fVal: string,
    tVal: string
  ) => {
    if (unitHistoryDebounceRef.current !== null) {
      window.clearTimeout(unitHistoryDebounceRef.current);
    }
    unitHistoryDebounceRef.current = window.setTimeout(() => {
      pushUnitHistory(cat, srcId, dstId, fVal, tVal);
    }, 650);
  };

  const handleChangeUnitCategory = (cat: UnitCategory) => {
    if (unitHistoryDebounceRef.current !== null) {
      window.clearTimeout(unitHistoryDebounceRef.current);
    }
    const config = UNIT_CATALOG[cat];
    const nextFromVal = cat === 'temperature' ? '25' : '10';
    setUnitCat(cat);
    setFromUnitId(config.defaultFrom);
    setToUnitId(config.defaultTo);
    setUnitVal(nextFromVal);
    setToUnitVal(computeConversion(cat, nextFromVal, config.defaultFrom, config.defaultTo));
    setUnitCopied(false);
  };

  const handleFromValueChange = (nextVal: string, immediateHistory = false) => {
    setUnitVal(nextVal);
    const converted = computeConversion(unitCat, nextVal, fromUnitId, toUnitId);
    setToUnitVal(converted);
    if (immediateHistory) {
      if (unitHistoryDebounceRef.current !== null) {
        window.clearTimeout(unitHistoryDebounceRef.current);
      }
      pushUnitHistory(unitCat, fromUnitId, toUnitId, nextVal, converted);
    } else {
      scheduleUnitHistory(unitCat, fromUnitId, toUnitId, nextVal, converted);
    }
  };

  const handleToValueChange = (nextVal: string) => {
    setToUnitVal(nextVal);
    const reversed = computeConversion(unitCat, nextVal, toUnitId, fromUnitId);
    setUnitVal(reversed);
    scheduleUnitHistory(unitCat, fromUnitId, toUnitId, reversed, nextVal);
  };

  const handleFromUnitChange = (nextFromId: string) => {
    setFromUnitId(nextFromId);
    const converted = computeConversion(unitCat, unitVal, nextFromId, toUnitId);
    setToUnitVal(converted);
    pushUnitHistory(unitCat, nextFromId, toUnitId, unitVal, converted);
  };

  const handleToUnitChange = (nextToId: string) => {
    setToUnitId(nextToId);
    const converted = computeConversion(unitCat, unitVal, fromUnitId, nextToId);
    setToUnitVal(converted);
    pushUnitHistory(unitCat, fromUnitId, nextToId, unitVal, converted);
  };

  const handleSwapUnits = () => {
    const prevFrom = fromUnitId;
    const prevTo = toUnitId;
    setFromUnitId(prevTo);
    setToUnitId(prevFrom);
    const converted = computeConversion(unitCat, unitVal, prevTo, prevFrom);
    setToUnitVal(converted);
    pushUnitHistory(unitCat, prevTo, prevFrom, unitVal, converted);
  };

  const handleReuseUnitHistory = (entry: UnitConversionEntry) => {
    if (unitHistoryDebounceRef.current !== null) {
      window.clearTimeout(unitHistoryDebounceRef.current);
    }
    setUnitCat(entry.category);
    setFromUnitId(entry.fromUnitId);
    setToUnitId(entry.toUnitId);
    setUnitVal(entry.fromVal);
    setToUnitVal(computeConversion(entry.category, entry.fromVal, entry.fromUnitId, entry.toUnitId));
    setUnitCopied(false);
  };

  const activeCategoryConfig = UNIT_CATALOG[unitCat];
  const activeFromUnit =
    activeCategoryConfig.units.find((u) => u.id === fromUnitId) ?? activeCategoryConfig.units[0];
  const activeToUnit =
    activeCategoryConfig.units.find((u) => u.id === toUnitId) ?? activeCategoryConfig.units[0];

  const allUnitEquivalents = useMemo(() => {
    const num = Number(unitVal);
    if (unitVal.trim() === '' || !Number.isFinite(num)) return [];
    const base = activeFromUnit.toBase(num);
    return activeCategoryConfig.units.map((u) => ({
      unit: u,
      value: u.fromBase(base),
    }));
  }, [unitVal, activeFromUnit, activeCategoryConfig]);

  const unitFormulaText = useMemo(() => {
    if (unitCat === 'temperature') {
      if (fromUnitId === 'c' && toUnitId === 'f') return 'Formula: (°C × 9/5) + 32 = °F';
      if (fromUnitId === 'f' && toUnitId === 'c') return 'Formula: (°F − 32) × 5/9 = °C';
      if (fromUnitId === 'c' && toUnitId === 'k') return 'Formula: °C + 273.15 = K';
      if (fromUnitId === 'k' && toUnitId === 'c') return 'Formula: K − 273.15 = °C';
      if (fromUnitId === 'f' && toUnitId === 'k') return 'Formula: ((°F − 32) × 5/9) + 273.15 = K';
      return `Reference: 0 °C = 32 °F = 273.15 K = 491.67 °R`;
    }
    const oneUnitResult = activeToUnit.fromBase(activeFromUnit.toBase(1));
    return `1 ${activeFromUnit.symbol} = ${formatDisplayNumber(oneUnitResult)} ${activeToUnit.symbol}`;
  }, [unitCat, fromUnitId, toUnitId, activeFromUnit, activeToUnit]);

  const handleCopyUnitResult = async () => {
    if (!toUnitVal) return;
    const text = `${unitVal || '0'} ${activeFromUnit.symbol} = ${toUnitVal} ${activeToUnit.symbol}`;
    try {
      await navigator.clipboard.writeText(text);
      setUnitCopied(true);
      if (unitCopyTimerRef.current !== null) {
        window.clearTimeout(unitCopyTimerRef.current);
      }
      unitCopyTimerRef.current = window.setTimeout(() => {
        unitCopyTimerRef.current = null;
        setUnitCopied(false);
      }, 2000);
    } catch {
      // Ignore clipboard restriction
    }
  };

  // ---- 8. AGE & DATE DIFFERENCE STATE ----
  const todayStr = (() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  })();
  const [startDate, setStartDate] = useState('2000-05-15');
  const [endDate, setEndDate] = useState(todayStr);

  const dateDiffResult = useMemo(() => {
    if (!startDate || !endDate) return null;
    const d1 = new Date(`${startDate}T00:00:00`);
    const d2 = new Date(`${endDate}T00:00:00`);
    if (Number.isNaN(d1.getTime()) || Number.isNaN(d2.getTime()) || d2 < d1) return null;

    let years = d2.getFullYear() - d1.getFullYear();
    let months = d2.getMonth() - d1.getMonth();
    let days = d2.getDate() - d1.getDate();

    if (days < 0) {
      const prevMonthDays = new Date(d2.getFullYear(), d2.getMonth(), 0).getDate();
      days += prevMonthDays;
      months -= 1;
    }
    if (months < 0) {
      months += 12;
      years -= 1;
    }

    const totalDays = Math.round((d2.getTime() - d1.getTime()) / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);

    // Next anniversary / birthday countdown from endDate
    const nextBday = new Date(d2.getFullYear(), d1.getMonth(), d1.getDate());
    if (nextBday < d2) {
      nextBday.setFullYear(d2.getFullYear() + 1);
    }
    const daysUntilNext = Math.round((nextBday.getTime() - d2.getTime()) / (1000 * 60 * 60 * 24));

    return { years, months, days, totalDays, totalWeeks, daysUntilNext };
  }, [startDate, endDate]);

  const activeCardMeta = CALCULATOR_CARDS.find((c) => c.id === activeTool);

  return (
    <div className="space-y-5">
      {/* Top Switcher Strip when inside a calculator */}
      {activeTool !== 'hub' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setActiveTool('hub')}
              className="min-h-[42px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.06] dark:border-white/[0.08] text-sm font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-2 hover:border-accent-400 transition cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>All Calculators</span>
            </button>

            <h1 className="text-lg sm:text-xl font-extrabold text-[#111311] dark:text-[#F4F6F3]">
              {activeCardMeta?.name}
            </h1>
          </div>

          {/* Quick Pill Switcher across all 8 calculators */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {CALCULATOR_CARDS.map((card) => {
              const active = card.id === activeTool;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setActiveTool(card.id)}
                  className={`min-h-[36px] px-3.5 rounded-2xl text-xs font-bold whitespace-nowrap shrink-0 transition cursor-pointer ${
                    active
                      ? 'bg-accent-300 text-[#111311] shadow-sm'
                      : 'bg-white dark:bg-[#151815] text-[#646A63] dark:text-[#9BA399] border border-black/[0.05] dark:border-white/[0.06] hover:text-[#111311] dark:hover:text-white'
                  }`}
                >
                  {card.name}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== HUB VIEW ==================== */}
      {activeTool === 'hub' && (
        <>
          <div className="rounded-3xl bg-gradient-to-br from-[#EEF2FF] via-[#E0E7FF] to-[#C7D2FE] dark:from-[#1B1E38] dark:via-[#22274A] dark:to-[#16192E] p-6 sm:p-7 text-[#111311] dark:text-[#F4F6F3] shadow-sm border border-indigo-200/70 dark:border-indigo-900/40">
            <p className="text-xs font-bold text-indigo-700 dark:text-indigo-300">
              9 Built-In Tools · Works 100% Offline
            </p>
            <h1 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight">
              ALL Calculator
            </h1>
            <p className="mt-1.5 text-sm text-[#111311]/80 dark:text-white/80 max-w-xl">
              Scientific math, EMI loan planner, GST tax splitter, BMI health checker, discount,
              percentage, unit converter, currency converter, and exact age calculator in one place.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {CALCULATOR_CARDS.map((card, idx) => {
              const Icon = card.Icon;
              return (
                <motion.button
                  key={card.id}
                  type="button"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.025, duration: 0.2 }}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveTool(card.id)}
                  className="rounded-3xl bg-white dark:bg-[#151815] p-5 text-left shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] hover:border-accent-400 transition flex flex-col justify-between gap-4 cursor-pointer"
                >
                  <div className={`h-11 w-11 rounded-2xl flex items-center justify-center ${card.iconClass}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                      {card.name}
                    </h2>
                    <p className="mt-1 text-xs text-[#646A63] dark:text-[#9BA399]">
                      {card.subtitle}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </>
      )}

      {/* ==================== 1. SCIENTIFIC CALCULATOR ==================== */}
      {activeTool === 'scientific' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-8 rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-4">
            {/* Mode & Angle Strip */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSciOpen((v) => !v)}
                  className={`min-h-[34px] px-3 rounded-xl text-xs font-bold transition cursor-pointer ${
                    sciOpen
                      ? 'bg-accent-300 text-[#111311]'
                      : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399]'
                  }`}
                >
                  Scientific {sciOpen ? 'ON' : 'OFF'}
                </button>
                <button
                  type="button"
                  onClick={() => setAngleUnit((u) => (u === 'DEG' ? 'RAD' : 'DEG'))}
                  className="min-h-[34px] px-3 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-mono-tabular font-bold text-[#111311] dark:text-[#F4F6F3] cursor-pointer"
                >
                  {angleUnit}
                </button>
              </div>
              <span className="text-xs text-[#646A63] dark:text-[#9BA399]">
                Standard + Trig Engine
              </span>
            </div>

            {/* Display */}
            <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#0C0E0C] p-4 sm:p-5 border border-black/[0.05] dark:border-white/[0.08] text-right">
              <input
                type="text"
                value={expr}
                onChange={(e) => {
                  setCalcError('');
                  setExpr(e.target.value || '0');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleCalcEquals();
                  }
                }}
                aria-label="Calculator expression"
                className="w-full bg-transparent text-right text-2xl sm:text-3xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] focus:outline-none"
              />
              {calcError && (
                <p className="mt-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400">
                  {calcError}
                </p>
              )}
            </div>

            {/* Scientific Row */}
            {sciOpen && (
              <div className="grid grid-cols-5 gap-2">
                {[
                  { label: 'sin', token: 'sin(' },
                  { label: 'cos', token: 'cos(' },
                  { label: 'tan', token: 'tan(' },
                  { label: 'log', token: 'log(' },
                  { label: 'ln', token: 'ln(' },
                  { label: '√', token: 'sqrt(' },
                  { label: 'x²', token: '^2' },
                  { label: 'xʸ', token: '^' },
                  { label: 'π', token: 'π' },
                  { label: 'e', token: 'e' },
                ].map((btn) => (
                  <button
                    key={btn.label}
                    type="button"
                    onClick={() => handleCalcAppend(btn.token)}
                    className="min-h-[42px] rounded-xl bg-[#EEF2FF] dark:bg-[#1E2235] text-indigo-800 dark:text-indigo-200 text-xs sm:text-sm font-bold hover:opacity-85 transition cursor-pointer"
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            )}

            {/* Main Keypad */}
            <div className="grid grid-cols-4 gap-2.5">
              <button
                type="button"
                onClick={handleCalcClear}
                className="min-h-[52px] rounded-2xl bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 font-extrabold text-sm cursor-pointer"
              >
                AC
              </button>
              <button
                type="button"
                onClick={() => handleCalcAppend('(')}
                className="min-h-[52px] rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] font-bold text-base cursor-pointer"
              >
                (
              </button>
              <button
                type="button"
                onClick={() => handleCalcAppend(')')}
                className="min-h-[52px] rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] font-bold text-base cursor-pointer"
              >
                )
              </button>
              <button
                type="button"
                onClick={() => handleCalcAppend('÷')}
                className="min-h-[52px] rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 font-extrabold text-lg cursor-pointer"
              >
                ÷
              </button>

              {['7', '8', '9'].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => handleCalcAppend(d)}
                  className="min-h-[52px] rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] font-extrabold font-mono-tabular text-lg hover:bg-[#EAECE6] dark:hover:bg-[#262C24] cursor-pointer"
                >
                  {d}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleCalcAppend('×')}
                className="min-h-[52px] rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 font-extrabold text-lg cursor-pointer"
              >
                ×
              </button>

              {['4', '5', '6'].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => handleCalcAppend(d)}
                  className="min-h-[52px] rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] font-extrabold font-mono-tabular text-lg hover:bg-[#EAECE6] dark:hover:bg-[#262C24] cursor-pointer"
                >
                  {d}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleCalcAppend('−')}
                className="min-h-[52px] rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 font-extrabold text-lg cursor-pointer"
              >
                −
              </button>

              {['1', '2', '3'].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => handleCalcAppend(d)}
                  className="min-h-[52px] rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] font-extrabold font-mono-tabular text-lg hover:bg-[#EAECE6] dark:hover:bg-[#262C24] cursor-pointer"
                >
                  {d}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleCalcAppend('+')}
                className="min-h-[52px] rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 font-extrabold text-lg cursor-pointer"
              >
                +
              </button>

              <button
                type="button"
                onClick={() => handleCalcAppend('0')}
                className="min-h-[52px] rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] font-extrabold font-mono-tabular text-lg cursor-pointer"
              >
                0
              </button>
              <button
                type="button"
                onClick={() => handleCalcAppend('.')}
                className="min-h-[52px] rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] font-extrabold text-lg cursor-pointer"
              >
                .
              </button>
              <button
                type="button"
                onClick={handleCalcBackspace}
                aria-label="Backspace"
                className="min-h-[52px] rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] flex items-center justify-center cursor-pointer"
              >
                <Delete className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleCalcEquals}
                className="min-h-[52px] rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] font-extrabold text-xl cursor-pointer"
              >
                =
              </button>
            </div>
          </div>

          {/* Calculation History */}
          <div className="lg:col-span-4 rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                Recent History
              </h2>
              {calcHistory.length > 0 && (
                <button
                  type="button"
                  onClick={() => setCalcHistory([])}
                  className="text-xs font-bold text-rose-600 cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
            {calcHistory.length === 0 ? (
              <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
                Tap = to calculate and store results here. Tap any past answer to reuse it.
              </p>
            ) : (
              <div className="space-y-2">
                {calcHistory.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setCalcError('');
                      setExpr(item.result);
                    }}
                    className="w-full rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3 text-right hover:border-accent-400 border border-transparent transition cursor-pointer"
                  >
                    <p className="text-xs font-mono-tabular text-[#646A63] dark:text-[#9BA399] truncate">
                      {item.expr}
                    </p>
                    <p className="text-base font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                      = {item.result}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== 2. BMI & HEALTH CALCULATOR ==================== */}
      {activeTool === 'bmi' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-4">
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D]">
              <button
                type="button"
                onClick={() => setBmiUnit('metric')}
                className={`min-h-[38px] rounded-xl text-xs font-bold cursor-pointer ${
                  bmiUnit === 'metric'
                    ? 'bg-white dark:bg-[#151815] text-[#111311] dark:text-[#F4F6F3] shadow-sm'
                    : 'text-[#646A63] dark:text-[#9BA399]'
                }`}
              >
                Metric (kg / cm)
              </button>
              <button
                type="button"
                onClick={() => setBmiUnit('imperial')}
                className={`min-h-[38px] rounded-xl text-xs font-bold cursor-pointer ${
                  bmiUnit === 'imperial'
                    ? 'bg-white dark:bg-[#151815] text-[#111311] dark:text-[#F4F6F3] shadow-sm'
                    : 'text-[#646A63] dark:text-[#9BA399]'
                }`}
              >
                Imperial (lb / ft-in)
              </button>
            </div>

            {bmiUnit === 'metric' ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold mb-1.5">Weight (kg)</label>
                  <input
                    type="number"
                    min={1}
                    value={weightKg}
                    onChange={(e) => setWeightKg(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] font-mono-tabular font-bold text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1.5">Height (cm)</label>
                  <input
                    type="number"
                    min={30}
                    value={heightCm}
                    onChange={(e) => setHeightCm(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] font-mono-tabular font-bold text-sm focus:outline-none"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold mb-1.5">Weight (lbs)</label>
                  <input
                    type="number"
                    min={1}
                    value={weightLbs}
                    onChange={(e) => setWeightLbs(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] font-mono-tabular font-bold text-sm focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold mb-1.5">Feet</label>
                    <input
                      type="number"
                      min={1}
                      value={heightFt}
                      onChange={(e) => setHeightFt(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] font-mono-tabular font-bold text-sm focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1.5">Inches</label>
                    <input
                      type="number"
                      min={0}
                      max={11}
                      value={heightIn}
                      onChange={(e) => setHeightIn(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] font-mono-tabular font-bold text-sm focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#151815] p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-5">
            {!bmiResult ? (
              <p className="text-sm text-[#646A63] dark:text-[#9BA399]">
                Enter valid positive height and weight values.
              </p>
            ) : (
              <>
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-[#646A63] dark:text-[#9BA399]">
                      Your Body Mass Index
                    </p>
                    <p className="mt-1 text-4xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                      {bmiResult.bmi.toFixed(1)}
                    </p>
                  </div>
                  <p className={`text-lg font-extrabold ${bmiResult.toneClass}`}>
                    {bmiResult.category}
                  </p>
                </div>

                {/* BMI Scale Bar */}
                <div className="space-y-2">
                  <div className="relative h-3.5 w-full rounded-full overflow-hidden flex">
                    <div className="w-[23%] bg-sky-400" title="Underweight <18.5" />
                    <div className="w-[23%] bg-accent-400" title="Normal 18.5-24.9" />
                    <div className="w-[18%] bg-amber-400" title="Overweight 25-29.9" />
                    <div className="w-[36%] bg-rose-500" title="Obesity 30+" />
                  </div>
                  <div className="relative h-4">
                    <div
                      className="absolute -translate-x-1/2 top-0 h-3 w-3 rotate-45 bg-[#111311] dark:bg-white"
                      style={{ left: `${bmiResult.markerPct}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-[11px] font-mono-tabular text-[#646A63] dark:text-[#9BA399]">
                    <span>&lt;18.5 Under</span>
                    <span>18.5–24.9 Normal</span>
                    <span>25–29.9 Over</span>
                    <span>30+ Obese</span>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 text-sm">
                  <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
                    Healthy weight range for your height
                  </p>
                  <p className="mt-1 font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                    {bmiResult.minHealthyKg.toFixed(1)} kg – {bmiResult.maxHealthyKg.toFixed(1)} kg
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ==================== 3. EMI / LOAN CALCULATOR ==================== */}
      {activeTool === 'emi' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-extrabold">Loan Inputs</h2>
              <div className="inline-flex p-0.5 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D]">
                {(['₹', '$'] as const).map((sym) => (
                  <button
                    key={sym}
                    type="button"
                    onClick={() => setCurrency(sym)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                      currency === sym
                        ? 'bg-white dark:bg-[#151815] text-[#111311] dark:text-[#F4F6F3] shadow-sm'
                        : 'text-[#646A63]'
                    }`}
                  >
                    {sym}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1.5">Loan Amount ({currency})</label>
              <input
                type="number"
                min={1}
                value={loanAmount}
                onChange={(e) => setLoanAmount(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] font-mono-tabular font-bold text-sm focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1.5">Annual Interest Rate (%)</label>
              <input
                type="number"
                min={0}
                step={0.1}
                value={interestRate}
                onChange={(e) => setInterestRate(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] font-mono-tabular font-bold text-sm focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1.5">Loan Tenure</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  min={1}
                  value={tenureValue}
                  onChange={(e) => setTenureValue(e.target.value)}
                  className="flex-1 min-h-[44px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] font-mono-tabular font-bold text-sm focus:outline-none"
                />
                <select
                  value={tenureUnit}
                  onChange={(e) => setTenureUnit(e.target.value as 'years' | 'months')}
                  className="min-h-[44px] px-3 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] font-bold text-xs focus:outline-none"
                >
                  <option value="years">Years</option>
                  <option value="months">Months</option>
                </select>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {!emiResult ? (
              <div className="rounded-3xl bg-white dark:bg-[#151815] p-6 text-sm text-[#646A63]">
                Enter valid positive loan amount and tenure.
              </div>
            ) : (
              <>
                <div className="rounded-3xl bg-gradient-to-br from-accent-200 via-accent-400 to-accent-600 p-6 text-[#111311]">
                  <p className="text-xs font-bold text-[#111311]/75">
                    Monthly EMI ({emiResult.months} months)
                  </p>
                  <p className="mt-1 text-3xl sm:text-4xl font-extrabold font-mono-tabular">
                    {currency}
                    {Math.round(emiResult.emi).toLocaleString()}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="rounded-3xl bg-white dark:bg-[#151815] p-4 border border-black/[0.04] dark:border-white/[0.06]">
                    <p className="text-xs text-[#646A63] dark:text-[#9BA399]">Principal</p>
                    <p className="mt-1 text-lg font-extrabold font-mono-tabular">
                      {currency}
                      {Math.round(emiResult.principal).toLocaleString()}
                    </p>
                  </div>
                  <div className="rounded-3xl bg-white dark:bg-[#151815] p-4 border border-black/[0.04] dark:border-white/[0.06]">
                    <p className="text-xs text-[#646A63] dark:text-[#9BA399]">Total Interest</p>
                    <p className="mt-1 text-lg font-extrabold font-mono-tabular text-amber-600 dark:text-amber-400">
                      {currency}
                      {Math.round(emiResult.totalInterest).toLocaleString()}
                    </p>
                  </div>
                  <div className="rounded-3xl bg-white dark:bg-[#151815] p-4 border border-black/[0.04] dark:border-white/[0.06]">
                    <p className="text-xs text-[#646A63] dark:text-[#9BA399]">Total Payment</p>
                    <p className="mt-1 text-lg font-extrabold font-mono-tabular">
                      {currency}
                      {Math.round(emiResult.totalPayment).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="rounded-3xl bg-white dark:bg-[#151815] p-5 border border-black/[0.04] dark:border-white/[0.06] space-y-2.5">
                  <div className="flex justify-between text-xs font-bold">
                    <span>Principal ({emiResult.principalPct.toFixed(1)}%)</span>
                    <span>Interest ({(100 - emiResult.principalPct).toFixed(1)}%)</span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-amber-400 overflow-hidden">
                    <div
                      className="h-full bg-accent-400"
                      style={{ width: `${emiResult.principalPct}%` }}
                    />
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ==================== 4. GST / TAX CALCULATOR ==================== */}
      {activeTool === 'gst' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 border border-black/[0.04] dark:border-white/[0.06] space-y-4">
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D]">
              <button
                type="button"
                onClick={() => setGstMode('exclusive')}
                className={`min-h-[38px] rounded-xl text-xs font-bold cursor-pointer ${
                  gstMode === 'exclusive'
                    ? 'bg-white dark:bg-[#151815] text-[#111311] dark:text-[#F4F6F3] shadow-sm'
                    : 'text-[#646A63]'
                }`}
              >
                Add GST (+)
              </button>
              <button
                type="button"
                onClick={() => setGstMode('inclusive')}
                className={`min-h-[38px] rounded-xl text-xs font-bold cursor-pointer ${
                  gstMode === 'inclusive'
                    ? 'bg-white dark:bg-[#151815] text-[#111311] dark:text-[#F4F6F3] shadow-sm'
                    : 'text-[#646A63]'
                }`}
              >
                Remove GST (−)
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1.5">Amount (₹)</label>
              <input
                type="number"
                min={0}
                value={gstAmount}
                onChange={(e) => setGstAmount(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] font-mono-tabular font-bold text-sm focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1.5">GST Rate (%)</label>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {['5', '12', '18', '28'].map((slab) => (
                  <button
                    key={slab}
                    type="button"
                    onClick={() => setGstRate(slab)}
                    className={`min-h-[34px] px-3 rounded-xl text-xs font-bold font-mono-tabular cursor-pointer ${
                      gstRate === slab
                        ? 'bg-accent-300 text-[#111311]'
                        : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63]'
                    }`}
                  >
                    {slab}%
                  </button>
                ))}
              </div>
              <input
                type="number"
                min={0}
                step={0.5}
                value={gstRate}
                onChange={(e) => setGstRate(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] font-mono-tabular font-bold text-sm focus:outline-none"
              />
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#151815] p-6 border border-black/[0.04] dark:border-white/[0.06] space-y-4">
            {!gstResult ? (
              <p className="text-sm text-[#646A63]">Enter a valid amount and GST rate.</p>
            ) : (
              <>
                <div className="rounded-2xl bg-accent-100 dark:bg-accent-900 p-5">
                  <p className="text-xs font-bold text-accent-700 dark:text-accent-300">
                    Total Gross Amount
                  </p>
                  <p className="mt-1 text-3xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                    ₹{gstResult.total.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4">
                    <p className="text-xs text-[#646A63] dark:text-[#9BA399]">Net Amount</p>
                    <p className="mt-1 text-lg font-extrabold font-mono-tabular">
                      ₹{gstResult.net.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4">
                    <p className="text-xs text-[#646A63] dark:text-[#9BA399]">Total GST</p>
                    <p className="mt-1 text-lg font-extrabold font-mono-tabular">
                      ₹{gstResult.gst.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4">
                    <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
                      CGST ({(Number(gstRate) / 2).toFixed(1)}%)
                    </p>
                    <p className="mt-1 text-base font-extrabold font-mono-tabular">
                      ₹{gstResult.cgst.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4">
                    <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
                      SGST ({(Number(gstRate) / 2).toFixed(1)}%)
                    </p>
                    <p className="mt-1 text-base font-extrabold font-mono-tabular">
                      ₹{gstResult.sgst.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ==================== 5. DISCOUNT CALCULATOR ==================== */}
      {activeTool === 'discount' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#151815] p-6 border border-black/[0.04] dark:border-white/[0.06] space-y-4">
            <div>
              <label className="block text-xs font-bold mb-1.5">Original Price</label>
              <input
                type="number"
                min={0}
                value={origPrice}
                onChange={(e) => setOrigPrice(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] font-mono-tabular font-bold text-sm focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1.5">Discount (%)</label>
              <input
                type="number"
                min={0}
                max={100}
                value={discountPct}
                onChange={(e) => setDiscountPct(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] font-mono-tabular font-bold text-sm focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1.5">Sales Tax / Extra Fee (%)</label>
              <input
                type="number"
                min={0}
                value={extraTaxPct}
                onChange={(e) => setExtraTaxPct(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] font-mono-tabular font-bold text-sm focus:outline-none"
              />
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#151815] p-6 border border-black/[0.04] dark:border-white/[0.06] space-y-4">
            {!discountResult ? (
              <p className="text-sm text-[#646A63]">Enter a price and discount between 0 and 100%.</p>
            ) : (
              <>
                <div className="rounded-2xl bg-accent-100 dark:bg-accent-900 p-5">
                  <p className="text-xs font-bold text-accent-700 dark:text-accent-300">
                    Final Payable Price
                  </p>
                  <p className="mt-1 text-3xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                    {discountResult.finalPrice.toLocaleString(undefined, {
                      maximumFractionDigits: 2,
                    })}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4">
                    <p className="text-xs text-[#646A63] dark:text-[#9BA399]">You Save</p>
                    <p className="mt-1 text-xl font-extrabold font-mono-tabular text-accent-600 dark:text-accent-300">
                      {discountResult.saved.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4">
                    <p className="text-xs text-[#646A63] dark:text-[#9BA399]">Tax Added</p>
                    <p className="mt-1 text-xl font-extrabold font-mono-tabular">
                      {discountResult.tax.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ==================== 6. PERCENTAGE CALCULATOR ==================== */}
      {activeTool === 'percentage' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-3xl bg-white dark:bg-[#151815] p-5 border border-black/[0.04] dark:border-white/[0.06] space-y-3">
            <div className="flex items-center gap-2 text-sm font-extrabold">
              <Percent className="h-4 w-4 text-accent-600 dark:text-accent-300" />
              <span>What is X% of Y?</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                value={pctX1}
                onChange={(e) => setPctX1(e.target.value)}
                aria-label="X percent"
                className="min-h-[42px] px-3 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] font-mono-tabular font-bold text-sm focus:outline-none"
              />
              <input
                type="number"
                value={pctY1}
                onChange={(e) => setPctY1(e.target.value)}
                aria-label="Y value"
                className="min-h-[42px] px-3 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] font-mono-tabular font-bold text-sm focus:outline-none"
              />
            </div>
            <div className="rounded-2xl bg-accent-100 dark:bg-accent-900 p-4">
              <p className="text-xs text-accent-700 dark:text-accent-300 font-bold">Result</p>
              <p className="text-2xl font-extrabold font-mono-tabular mt-0.5">
                {((Number(pctX1) * Number(pctY1)) / 100 || 0).toLocaleString(undefined, {
                  maximumFractionDigits: 4,
                })}
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-white dark:bg-[#151815] p-5 border border-black/[0.04] dark:border-white/[0.06] space-y-3">
            <div className="flex items-center gap-2 text-sm font-extrabold">
              <Percent className="h-4 w-4 text-accent-600 dark:text-accent-300" />
              <span>X is what % of Y?</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                value={pctX2}
                onChange={(e) => setPctX2(e.target.value)}
                aria-label="Part X"
                className="min-h-[42px] px-3 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] font-mono-tabular font-bold text-sm focus:outline-none"
              />
              <input
                type="number"
                value={pctY2}
                onChange={(e) => setPctY2(e.target.value)}
                aria-label="Whole Y"
                className="min-h-[42px] px-3 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] font-mono-tabular font-bold text-sm focus:outline-none"
              />
            </div>
            <div className="rounded-2xl bg-accent-100 dark:bg-accent-900 p-4">
              <p className="text-xs text-accent-700 dark:text-accent-300 font-bold">Result</p>
              <p className="text-2xl font-extrabold font-mono-tabular mt-0.5">
                {Number(pctY2) === 0
                  ? '—'
                  : `${((Number(pctX2) / Number(pctY2)) * 100).toFixed(2)}%`}
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-white dark:bg-[#151815] p-5 border border-black/[0.04] dark:border-white/[0.06] space-y-3">
            <div className="flex items-center gap-2 text-sm font-extrabold">
              <Percent className="h-4 w-4 text-accent-600 dark:text-accent-300" />
              <span>% Change (From → To)</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                value={pctFrom}
                onChange={(e) => setPctFrom(e.target.value)}
                aria-label="From value"
                className="min-h-[42px] px-3 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] font-mono-tabular font-bold text-sm focus:outline-none"
              />
              <input
                type="number"
                value={pctTo}
                onChange={(e) => setPctTo(e.target.value)}
                aria-label="To value"
                className="min-h-[42px] px-3 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] font-mono-tabular font-bold text-sm focus:outline-none"
              />
            </div>
            <div className="rounded-2xl bg-accent-100 dark:bg-accent-900 p-4">
              <p className="text-xs text-accent-700 dark:text-accent-300 font-bold">Change</p>
              <p className="text-2xl font-extrabold font-mono-tabular mt-0.5">
                {Number(pctFrom) === 0
                  ? '—'
                  : `${(((Number(pctTo) - Number(pctFrom)) / Math.abs(Number(pctFrom))) * 100).toFixed(2)}%`}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ==================== 7. UNIT CONVERTER ==================== */}
      {activeTool === 'units' && (
        <div className="space-y-5">
          {/* Primary Converter Card */}
          <div className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-5">
            {/* Category Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {(Object.keys(UNIT_CATALOG) as UnitCategory[]).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleChangeUnitCategory(cat)}
                    className={`min-h-[36px] px-3.5 rounded-2xl text-xs font-bold transition cursor-pointer ${
                      unitCat === cat
                        ? 'bg-accent-300 text-[#111311] shadow-sm'
                        : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-white'
                    }`}
                  >
                    {UNIT_CATALOG[cat].label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleCopyUnitResult}
                disabled={!toUnitVal}
                className="min-h-[36px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5 hover:border-accent-400 border border-transparent disabled:opacity-45 transition cursor-pointer"
              >
                {unitCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-accent-600 dark:text-accent-300" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Result</span>
                  </>
                )}
              </button>
            </div>

            {/* Quick Value Presets */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-semibold text-[#646A63] dark:text-[#9BA399] mr-1">
                Quick values:
              </span>
              {activeCategoryConfig.presets.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => handleFromValueChange(String(preset), true)}
                  className={`min-h-[32px] px-2.5 rounded-xl text-xs font-bold font-mono-tabular transition cursor-pointer ${
                    unitVal === String(preset)
                      ? 'bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 border border-accent-400/60'
                      : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-white'
                  }`}
                >
                  {preset} {activeFromUnit.symbol}
                </button>
              ))}
            </div>

            {/* Bidirectional From <-> To Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-end">
              <div className="md:col-span-5 space-y-2">
                <label
                  htmlFor="unit-from-input"
                  className="block text-xs font-bold text-[#111311] dark:text-[#F4F6F3]"
                >
                  From ({activeFromUnit.symbol})
                </label>
                <input
                  id="unit-from-input"
                  type="number"
                  step="any"
                  value={unitVal}
                  onChange={(e) => handleFromValueChange(e.target.value)}
                  placeholder="Enter value"
                  className="w-full min-h-[48px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] border border-black/[0.05] dark:border-white/[0.08] font-mono-tabular font-extrabold text-base text-[#111311] dark:text-[#F4F6F3] focus:border-accent-400 focus:outline-none transition"
                />
                <select
                  aria-label="Source unit"
                  value={fromUnitId}
                  onChange={(e) => handleFromUnitChange(e.target.value)}
                  className="w-full min-h-[42px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-sm font-bold text-[#111311] dark:text-[#F4F6F3] focus:outline-none cursor-pointer"
                >
                  {activeCategoryConfig.units.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-1 flex justify-center">
                <button
                  type="button"
                  onClick={handleSwapUnits}
                  aria-label="Swap units"
                  className="h-11 w-11 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center hover:bg-accent-300 hover:text-[#111311] transition cursor-pointer"
                >
                  <ArrowLeftRight className="h-5 w-5" />
                </button>
              </div>

              <div className="md:col-span-5 space-y-2">
                <label
                  htmlFor="unit-to-input"
                  className="block text-xs font-bold text-[#111311] dark:text-[#F4F6F3]"
                >
                  To ({activeToUnit.symbol})
                </label>
                <input
                  id="unit-to-input"
                  type="number"
                  step="any"
                  value={toUnitVal}
                  onChange={(e) => handleToValueChange(e.target.value)}
                  placeholder="Converted value"
                  className="w-full min-h-[48px] px-4 rounded-2xl bg-accent-100 dark:bg-accent-900 border border-accent-400/60 font-mono-tabular font-extrabold text-lg text-[#111311] dark:text-[#F4F6F3] focus:border-accent-400 focus:outline-none transition"
                />
                <select
                  aria-label="Target unit"
                  value={toUnitId}
                  onChange={(e) => handleToUnitChange(e.target.value)}
                  className="w-full min-h-[42px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-sm font-bold text-[#111311] dark:text-[#F4F6F3] focus:outline-none cursor-pointer"
                >
                  {activeCategoryConfig.units.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Conversion Reference Strip */}
            <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-mono-tabular font-bold text-[#111311] dark:text-[#F4F6F3]">
                {unitFormulaText}
              </span>
              <span className="text-[#646A63] dark:text-[#9BA399]">
                Edit either box to convert in both directions
              </span>
            </div>
          </div>

          {/* All Equivalents Live Comparison Grid */}
          <div className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                  All {activeCategoryConfig.label} Equivalents
                </h2>
                <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
                  Tap any unit card to set it as your target unit
                </p>
              </div>
              <span className="text-xs font-mono-tabular font-bold text-accent-600 dark:text-accent-300">
                {activeCategoryConfig.units.length} units
              </span>
            </div>

            {allUnitEquivalents.length === 0 ? (
              <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-5 text-center text-xs text-[#646A63] dark:text-[#9BA399]">
                Enter a numeric value above to view all {activeCategoryConfig.label.toLowerCase()}{' '}
                conversions simultaneously.
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {allUnitEquivalents.map(({ unit, value }) => {
                  const isTarget = unit.id === toUnitId;
                  const isSource = unit.id === fromUnitId;
                  return (
                    <button
                      key={unit.id}
                      type="button"
                      onClick={() => handleToUnitChange(unit.id)}
                      className={`rounded-2xl p-3.5 text-left border transition cursor-pointer ${
                        isTarget
                          ? 'bg-accent-100 dark:bg-accent-900 border-accent-400'
                          : isSource
                            ? 'bg-[#F4F5F2] dark:bg-[#1E221D] border-black/15 dark:border-white/15'
                            : 'bg-[#F4F5F2] dark:bg-[#1E221D] border-transparent hover:border-accent-400/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-bold text-[#646A63] dark:text-[#9BA399] truncate">
                          {unit.label}
                        </span>
                        {isTarget && (
                          <span className="text-[10px] font-extrabold text-accent-700 dark:text-accent-300 shrink-0">
                            Target
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 text-base font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] truncate">
                        {formatDisplayNumber(value)}{' '}
                        <span className="text-xs font-semibold text-[#646A63] dark:text-[#9BA399]">
                          {unit.symbol}
                        </span>
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Conversion History (Last 5 Conversions) */}
          <div className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <History className="h-4 w-4 text-accent-600 dark:text-accent-300" />
                <div>
                  <h2 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                    Conversion History
                  </h2>
                  <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
                    Last 5 conversions · Tap any item to reuse it
                  </p>
                </div>
              </div>

              {unitHistory.length > 0 && (
                <button
                  type="button"
                  onClick={() => setUnitHistory([])}
                  className="min-h-[34px] px-3 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-bold text-rose-600 dark:text-rose-400 inline-flex items-center gap-1.5 hover:opacity-85 transition cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Clear</span>
                </button>
              )}
            </div>

            {unitHistory.length === 0 ? (
              <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 text-center text-xs text-[#646A63] dark:text-[#9BA399]">
                Your recent conversions will appear here for quick reuse.
              </div>
            ) : (
              <div className="divide-y divide-black/[0.05] dark:divide-white/[0.06]">
                {unitHistory.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => handleReuseUnitHistory(entry)}
                    className="w-full py-3 first:pt-1 last:pb-1 flex flex-wrap items-center justify-between gap-3 text-left group hover:bg-[#F4F5F2]/60 dark:hover:bg-[#1E221D]/60 px-2.5 rounded-2xl transition cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="px-2.5 py-1 rounded-xl bg-accent-100 dark:bg-accent-900 text-[11px] font-bold text-accent-700 dark:text-accent-300 shrink-0">
                        {UNIT_CATALOG[entry.category].label}
                      </span>
                      <span className="text-sm font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] truncate">
                        {entry.fromVal} {entry.fromSymbol} → {entry.toVal} {entry.toSymbol}
                      </span>
                    </div>

                    <span className="text-xs font-bold text-accent-600 dark:text-accent-300 group-hover:underline shrink-0">
                      Reuse
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== 8. AGE & DATE DIFFERENCE ==================== */}
      {activeTool === 'age' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#151815] p-6 border border-black/[0.04] dark:border-white/[0.06] space-y-4">
            <div>
              <label className="block text-xs font-bold mb-1.5">Date of Birth / Start Date</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] font-mono-tabular font-bold text-sm focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1.5">Target Date</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] font-mono-tabular font-bold text-sm focus:outline-none"
              />
            </div>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#151815] p-6 border border-black/[0.04] dark:border-white/[0.06] space-y-4">
            {!dateDiffResult ? (
              <p className="text-sm text-rose-600 dark:text-rose-400 font-semibold">
                Target date must be on or after the start date.
              </p>
            ) : (
              <>
                <div className="rounded-2xl bg-accent-100 dark:bg-accent-900 p-5">
                  <p className="text-xs font-bold text-accent-700 dark:text-accent-300">
                    Exact Duration
                  </p>
                  <p className="mt-1 text-2xl sm:text-3xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                    {dateDiffResult.years} yrs · {dateDiffResult.months} mos · {dateDiffResult.days}{' '}
                    days
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4">
                    <p className="text-xs text-[#646A63] dark:text-[#9BA399]">Total Days</p>
                    <p className="mt-1 text-lg font-extrabold font-mono-tabular">
                      {dateDiffResult.totalDays.toLocaleString()}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4">
                    <p className="text-xs text-[#646A63] dark:text-[#9BA399]">Total Weeks</p>
                    <p className="mt-1 text-lg font-extrabold font-mono-tabular">
                      {dateDiffResult.totalWeeks.toLocaleString()}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4">
                    <p className="text-xs text-[#646A63] dark:text-[#9BA399]">Next Anniversary</p>
                    <p className="mt-1 text-lg font-extrabold font-mono-tabular">
                      {dateDiffResult.daysUntilNext} d
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* ==================== 9. CURRENCY CONVERTER ==================== */}
      {activeTool === 'currency' && <CurrencyConverterTool />}
    </div>
  );
};
