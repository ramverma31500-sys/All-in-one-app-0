import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ChevronRight, Compass, Globe, MapPin, Search } from 'lucide-react';
import { INDIAN_STATES } from '../data/indianStates';
import { useRegisterBackHandler } from '../contexts/BackNavigationContext';
import { IndianState } from '../types/app';

const REGIONS = ['All', 'North', 'South', 'East', 'West', 'Central', 'Northeast'] as const;

export const StatesPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState<(typeof REGIONS)[number]>('All');
  const [selectedState, setSelectedState] = useState<IndianState | null>(null);

  useRegisterBackHandler(Boolean(selectedState), () => setSelectedState(null));

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return INDIAN_STATES.filter((st) => {
      const matchesRegion = region === 'All' || st.region === region;
      const matchesQuery =
        !q ||
        st.name.toLowerCase().includes(q) ||
        st.capital.toLowerCase().includes(q) ||
        st.region.toLowerCase().includes(q);
      return matchesRegion && matchesQuery;
    });
  }, [search, region]);

  if (selectedState) {
    return (
      <motion.div
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.2 }}
        className="space-y-5"
      >
        <button
          type="button"
          onClick={() => setSelectedState(null)}
          className="min-h-[44px] px-4 rounded-2xl bg-white dark:bg-[#151815] text-[#111311] dark:text-[#F4F6F3] font-semibold text-sm inline-flex items-center gap-2 shadow-sm border border-black/5 dark:border-white/10 active:scale-95 transition"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>All 28 States</span>
        </button>

        {/* Hero Detail Card */}
        <div className="rounded-3xl bg-gradient-to-br from-accent-200 via-accent-400 to-accent-600 p-6 sm:p-8 text-[#111311] shadow-lg">
          <p className="text-xs font-bold text-[#111311]/75">
            {selectedState.region} India · Formed {selectedState.formed}
          </p>
          <h1 className="mt-1.5 text-3xl sm:text-4xl font-extrabold tracking-tight">
            {selectedState.name}
          </h1>
          <div className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-[#111311] text-white px-4 py-2 text-sm font-bold">
            <MapPin className="h-4 w-4 text-accent-300" />
            <span>Capital: {selectedState.capital}</span>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
          <div className="rounded-3xl bg-white dark:bg-[#151815] p-4 shadow-sm border border-black/[0.04] dark:border-white/[0.06]">
            <p className="text-xs font-medium text-[#646A63] dark:text-[#9BA399]">Area</p>
            <p className="mt-1 text-lg font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
              {selectedState.areaKm2} km²
            </p>
          </div>
          <div className="rounded-3xl bg-white dark:bg-[#151815] p-4 shadow-sm border border-black/[0.04] dark:border-white/[0.06]">
            <p className="text-xs font-medium text-[#646A63] dark:text-[#9BA399]">Region</p>
            <p className="mt-1 text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]">
              {selectedState.region}
            </p>
          </div>
          <div className="col-span-2 sm:col-span-1 rounded-3xl bg-white dark:bg-[#151815] p-4 shadow-sm border border-black/[0.04] dark:border-white/[0.06]">
            <p className="text-xs font-medium text-[#646A63] dark:text-[#9BA399]">Languages</p>
            <p className="mt-1 text-sm font-bold text-[#111311] dark:text-[#F4F6F3]">
              {selectedState.languages.join(', ')}
            </p>
          </div>
        </div>

        {/* Overview & Notable Places */}
        <div className="rounded-3xl bg-white dark:bg-[#151815] p-6 shadow-sm border border-black/[0.04] dark:border-white/[0.06] space-y-4">
          <div>
            <h2 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
              {selectedState.highlight}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4B514A] dark:text-[#B8BFB6]">
              {selectedState.description}
            </p>
          </div>

          <div className="pt-4 border-t border-black/[0.06] dark:border-white/[0.08]">
            <h3 className="text-sm font-bold text-[#111311] dark:text-[#F4F6F3] flex items-center gap-2">
              <Compass className="h-4 w-4 text-accent-600 dark:text-accent-300" />
              <span>Notable Places</span>
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {selectedState.famousPlaces.map((place) => (
                <span
                  key={place}
                  className="rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] px-3 py-1.5 text-xs font-semibold text-[#111311] dark:text-[#F4F6F3]"
                >
                  {place}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm font-medium text-[#646A63] dark:text-[#9BA399]">
          Complete offline directory of all {INDIAN_STATES.length} Indian states & capitals
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="h-4 w-4 text-[#8E948C] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by state name or capital..."
          className="w-full min-h-[48px] rounded-2xl bg-white dark:bg-[#151815] pl-11 pr-4 text-sm font-medium text-[#111311] dark:text-[#F4F6F3] placeholder:text-[#8E948C] shadow-sm border border-black/[0.04] dark:border-white/[0.06] focus:border-accent-400 focus:outline-none transition"
        />
      </div>

      {/* Region Filter Strip */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {REGIONS.map((reg) => {
          const active = region === reg;
          return (
            <button
              key={reg}
              type="button"
              onClick={() => setRegion(reg)}
              className={`min-h-[38px] px-4 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition ${
                active
                  ? 'bg-accent-300 text-[#111311] shadow-sm'
                  : 'bg-white dark:bg-[#151815] text-[#646A63] dark:text-[#9BA399] border border-black/[0.04] dark:border-white/[0.06]'
              }`}
            >
              {reg}
            </button>
          );
        })}
      </div>

      {/* State Cards Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl bg-white dark:bg-[#151815] p-8 text-center shadow-sm">
          <Globe className="h-8 w-8 mx-auto text-[#8E948C]" />
          <p className="mt-3 text-sm font-bold text-[#111311] dark:text-[#F4F6F3]">
            No states matched "{search}"
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {filtered.map((st) => (
            <motion.button
              key={st.id}
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedState(st)}
              className="rounded-3xl bg-white dark:bg-[#151815] p-5 text-left shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] hover:border-accent-400 transition flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <p className="text-xs font-medium text-accent-600 dark:text-accent-300">
                  {st.region} · Capital: {st.capital}
                </p>
                <h2 className="mt-1 text-base font-extrabold text-[#111311] dark:text-[#F4F6F3] truncate">
                  {st.name}
                </h2>
                <p className="mt-1 text-xs text-[#646A63] dark:text-[#9BA399] truncate">
                  {st.highlight}
                </p>
              </div>
              <span className="h-9 w-9 rounded-full bg-[#F4F5F2] dark:bg-[#1E221D] flex items-center justify-center shrink-0 text-[#111311] dark:text-[#F4F6F3]">
                <ChevronRight className="h-4 w-4" />
              </span>
            </motion.button>
          ))}
        </div>
      )}
    </div>
  );
};
