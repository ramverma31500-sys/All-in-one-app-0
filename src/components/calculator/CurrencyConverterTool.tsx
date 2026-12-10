import React, { useMemo, useState } from 'react';
import { ArrowLeftRight, Check, Copy } from 'lucide-react';

interface CurrencyOption {
  code: string;
  name: string;
  symbol: string;
  rateFromUsd: number;
  decimals: number;
}

// Offline reference exchange rates relative to 1 USD
const MAJOR_CURRENCIES: CurrencyOption[] = [
  { code: 'USD', name: 'US Dollar', symbol: '$', rateFromUsd: 1, decimals: 2 },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹', rateFromUsd: 84.5, decimals: 2 },
  { code: 'EUR', name: 'Euro', symbol: '€', rateFromUsd: 0.95, decimals: 2 },
  { code: 'GBP', name: 'British Pound', symbol: '£', rateFromUsd: 0.79, decimals: 2 },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥', rateFromUsd: 150.2, decimals: 0 },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', rateFromUsd: 1.54, decimals: 2 },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', rateFromUsd: 1.4, decimals: 2 },
  { code: 'AED', name: 'UAE Dirham', symbol: 'د.إ', rateFromUsd: 3.6725, decimals: 2 },
  { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF', rateFromUsd: 0.88, decimals: 2 },
  { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$', rateFromUsd: 1.34, decimals: 2 },
  { code: 'CNY', name: 'Chinese Yuan', symbol: '¥', rateFromUsd: 7.25, decimals: 2 },
  { code: 'SAR', name: 'Saudi Riyal', symbol: '﷼', rateFromUsd: 3.75, decimals: 2 },
];

const QUICK_CURRENCY_CODES = ['USD', 'INR', 'EUR', 'GBP', 'JPY', 'AED'];
const AMOUNT_PRESETS = [1, 10, 100, 1000, 10000];
const STORAGE_KEY = 'aio_currency_pair_v1';

function loadSavedPair(): { from: string; to: string } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { from: 'USD', to: 'INR' };
    const parsed = JSON.parse(raw) as { from?: string; to?: string };
    const validFrom = MAJOR_CURRENCIES.some((c) => c.code === parsed.from) ? parsed.from! : 'USD';
    const validTo = MAJOR_CURRENCIES.some((c) => c.code === parsed.to) ? parsed.to! : 'INR';
    return { from: validFrom, to: validTo };
  } catch {
    return { from: 'USD', to: 'INR' };
  }
}

function savePair(from: string, to: string) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ from, to }));
  } catch {
    // Ignore storage errors
  }
}

function convertCurrency(amount: number, from: CurrencyOption, to: CurrencyOption): number {
  if (!Number.isFinite(amount)) return 0;
  const usdValue = amount / from.rateFromUsd;
  return usdValue * to.rateFromUsd;
}

function formatInputNumber(val: number): string {
  if (!Number.isFinite(val)) return '';
  if (val === 0) return '0';
  if (Math.abs(val) < 0.0001) return val.toPrecision(4);
  return Number(val.toFixed(4)).toString();
}

function formatDisplayMoney(val: number, decimals: number): string {
  if (!Number.isFinite(val)) return '0';
  return val.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: Math.max(decimals, Math.abs(val) < 1 ? 4 : decimals),
  });
}

export const CurrencyConverterTool: React.FC = () => {
  const initialPair = useMemo(() => loadSavedPair(), []);
  const [fromCode, setFromCode] = useState(initialPair.from);
  const [toCode, setToCode] = useState(initialPair.to);
  const [fromAmount, setFromAmount] = useState('100');
  const [toAmount, setToAmount] = useState(() => {
    const f = MAJOR_CURRENCIES.find((c) => c.code === initialPair.from) || MAJOR_CURRENCIES[0];
    const t = MAJOR_CURRENCIES.find((c) => c.code === initialPair.to) || MAJOR_CURRENCIES[1];
    return formatInputNumber(convertCurrency(100, f, t));
  });
  const [copied, setCopied] = useState(false);

  const fromCurrency = useMemo(
    () => MAJOR_CURRENCIES.find((c) => c.code === fromCode) || MAJOR_CURRENCIES[0],
    [fromCode]
  );
  const toCurrency = useMemo(
    () => MAJOR_CURRENCIES.find((c) => c.code === toCode) || MAJOR_CURRENCIES[1],
    [toCode]
  );

  const handleFromAmountChange = (raw: string) => {
    setFromAmount(raw);
    if (raw.trim() === '' || raw === '-' || raw === '.') {
      setToAmount('');
      return;
    }
    const num = Number(raw);
    if (!Number.isFinite(num)) {
      setToAmount('');
      return;
    }
    setToAmount(formatInputNumber(convertCurrency(num, fromCurrency, toCurrency)));
  };

  const handleToAmountChange = (raw: string) => {
    setToAmount(raw);
    if (raw.trim() === '' || raw === '-' || raw === '.') {
      setFromAmount('');
      return;
    }
    const num = Number(raw);
    if (!Number.isFinite(num)) {
      setFromAmount('');
      return;
    }
    setFromAmount(formatInputNumber(convertCurrency(num, toCurrency, fromCurrency)));
  };

  const handleFromCurrencyChange = (nextCode: string) => {
    const nextFrom = MAJOR_CURRENCIES.find((c) => c.code === nextCode) || MAJOR_CURRENCIES[0];
    setFromCode(nextCode);
    savePair(nextCode, toCode);
    const num = Number(fromAmount);
    if (fromAmount.trim() !== '' && Number.isFinite(num)) {
      setToAmount(formatInputNumber(convertCurrency(num, nextFrom, toCurrency)));
    }
  };

  const handleToCurrencyChange = (nextCode: string) => {
    const nextTo = MAJOR_CURRENCIES.find((c) => c.code === nextCode) || MAJOR_CURRENCIES[1];
    setToCode(nextCode);
    savePair(fromCode, nextCode);
    const num = Number(fromAmount);
    if (fromAmount.trim() !== '' && Number.isFinite(num)) {
      setToAmount(formatInputNumber(convertCurrency(num, fromCurrency, nextTo)));
    }
  };

  const handleSwapCurrencies = () => {
    const prevFrom = fromCode;
    const prevTo = toCode;
    const nextFromObj = toCurrency;
    const nextToObj = fromCurrency;
    setFromCode(prevTo);
    setToCode(prevFrom);
    savePair(prevTo, prevFrom);
    const num = Number(fromAmount);
    if (fromAmount.trim() !== '' && Number.isFinite(num)) {
      setToAmount(formatInputNumber(convertCurrency(num, nextFromObj, nextToObj)));
    }
  };

  const handleCopyResult = async () => {
    if (!toAmount) return;
    try {
      await navigator.clipboard.writeText(`${toAmount} ${toCurrency.code}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const unitRate = convertCurrency(1, fromCurrency, toCurrency);
  const reverseRate = convertCurrency(1, toCurrency, fromCurrency);

  const allCurrencyEquivalents = useMemo(() => {
    if (fromAmount.trim() === '') return [];
    const num = Number(fromAmount);
    if (!Number.isFinite(num)) return [];
    return MAJOR_CURRENCIES.map((cur) => ({
      currency: cur,
      value: convertCurrency(num, fromCurrency, cur),
    }));
  }, [fromAmount, fromCurrency]);

  return (
    <div className="space-y-5">
      {/* Main Converter Card */}
      <div className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div>
            <h2 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
              Offline Currency Converter
            </h2>
            <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
              Hardcoded reference rates (USD base) · Works 100% offline
            </p>
          </div>

          <button
            type="button"
            disabled={!toAmount}
            onClick={handleCopyResult}
            className="min-h-[36px] px-3 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5 hover:opacity-85 disabled:opacity-40 transition cursor-pointer"
          >
            {copied ? (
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

        {/* Quick Amount Presets */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-bold text-[#646A63] dark:text-[#9BA399] mr-1">
            Quick amount:
          </span>
          {AMOUNT_PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => handleFromAmountChange(String(preset))}
              className={`min-h-[32px] px-2.5 rounded-xl text-xs font-bold font-mono-tabular transition cursor-pointer ${
                fromAmount === String(preset)
                  ? 'bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 border border-accent-400/60'
                  : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-white'
              }`}
            >
              {fromCurrency.symbol}
              {preset.toLocaleString()}
            </button>
          ))}
        </div>

        {/* Bidirectional Currency Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-end">
          <div className="md:col-span-5 space-y-2">
            <label
              htmlFor="currency-from-input"
              className="block text-xs font-bold text-[#111311] dark:text-[#F4F6F3]"
            >
              From ({fromCurrency.code} · {fromCurrency.symbol})
            </label>
            <input
              id="currency-from-input"
              type="number"
              min={0}
              step="any"
              value={fromAmount}
              onChange={(e) => handleFromAmountChange(e.target.value)}
              placeholder="Enter amount"
              className="w-full min-h-[48px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] border border-black/[0.05] dark:border-white/[0.08] font-mono-tabular font-extrabold text-base text-[#111311] dark:text-[#F4F6F3] focus:border-accent-400 focus:outline-none transition"
            />
            <select
              aria-label="Source currency"
              value={fromCode}
              onChange={(e) => handleFromCurrencyChange(e.target.value)}
              className="w-full min-h-[42px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-sm font-bold text-[#111311] dark:text-[#F4F6F3] focus:outline-none cursor-pointer"
            >
              {MAJOR_CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} — {c.name} ({c.symbol})
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-1 flex justify-center">
            <button
              type="button"
              onClick={handleSwapCurrencies}
              aria-label="Swap currencies"
              className="h-11 w-11 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center hover:bg-accent-300 hover:text-[#111311] transition cursor-pointer"
            >
              <ArrowLeftRight className="h-5 w-5" />
            </button>
          </div>

          <div className="md:col-span-5 space-y-2">
            <label
              htmlFor="currency-to-input"
              className="block text-xs font-bold text-[#111311] dark:text-[#F4F6F3]"
            >
              To ({toCurrency.code} · {toCurrency.symbol})
            </label>
            <input
              id="currency-to-input"
              type="number"
              min={0}
              step="any"
              value={toAmount}
              onChange={(e) => handleToAmountChange(e.target.value)}
              placeholder="Converted amount"
              className="w-full min-h-[48px] px-4 rounded-2xl bg-accent-100 dark:bg-accent-900 border border-accent-400/60 font-mono-tabular font-extrabold text-lg text-[#111311] dark:text-[#F4F6F3] focus:border-accent-400 focus:outline-none transition"
            />
            <select
              aria-label="Target currency"
              value={toCode}
              onChange={(e) => handleToCurrencyChange(e.target.value)}
              className="w-full min-h-[42px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-sm font-bold text-[#111311] dark:text-[#F4F6F3] focus:outline-none cursor-pointer"
            >
              {MAJOR_CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} — {c.name} ({c.symbol})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Quick Toggle Strip for Popular Target Currencies */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-bold text-[#646A63] dark:text-[#9BA399] mr-1">
            Convert to:
          </span>
          {QUICK_CURRENCY_CODES.map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => handleToCurrencyChange(code)}
              className={`min-h-[34px] px-3 rounded-xl text-xs font-bold transition cursor-pointer ${
                toCode === code
                  ? 'bg-accent-300 text-[#111311]'
                  : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399] hover:text-[#111311] dark:hover:text-white'
              }`}
            >
              {code}
            </button>
          ))}
        </div>

        {/* Rate Reference Strip */}
        <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-mono-tabular font-bold text-[#111311] dark:text-[#F4F6F3]">
            1 {fromCurrency.code} = {formatInputNumber(unitRate)} {toCurrency.code}
          </span>
          <span className="font-mono-tabular text-[#646A63] dark:text-[#9BA399]">
            1 {toCurrency.code} = {formatInputNumber(reverseRate)} {fromCurrency.code}
          </span>
        </div>
      </div>

      {/* All Major Currencies Comparison Grid */}
      <div className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
              All Major Currencies
            </h3>
            <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
              Tap any currency card to set it as your target currency
            </p>
          </div>
          <span className="text-xs font-mono-tabular font-bold text-accent-600 dark:text-accent-300">
            {MAJOR_CURRENCIES.length} currencies
          </span>
        </div>

        {allCurrencyEquivalents.length === 0 ? (
          <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-5 text-center text-xs text-[#646A63] dark:text-[#9BA399]">
            Enter an amount above to compare across all major currencies offline.
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {allCurrencyEquivalents.map(({ currency, value }) => {
              const isTarget = currency.code === toCode;
              const isSource = currency.code === fromCode;
              return (
                <button
                  key={currency.code}
                  type="button"
                  onClick={() => handleToCurrencyChange(currency.code)}
                  className={`rounded-2xl p-3.5 text-left border transition cursor-pointer ${
                    isTarget
                      ? 'bg-accent-100 dark:bg-accent-900 border-accent-400'
                      : isSource
                        ? 'bg-[#F4F5F2] dark:bg-[#1E221D] border-black/15 dark:border-white/15'
                        : 'bg-[#F4F5F2] dark:bg-[#1E221D] border-transparent hover:border-accent-400/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                      {currency.code}
                    </span>
                    {isTarget ? (
                      <span className="text-[10px] font-extrabold text-accent-700 dark:text-accent-300">
                        Target
                      </span>
                    ) : (
                      <span className="text-[11px] text-[#646A63] dark:text-[#9BA399] truncate">
                        {currency.name}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-base font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] truncate">
                    {currency.symbol} {formatDisplayMoney(value, currency.decimals)}
                  </p>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
