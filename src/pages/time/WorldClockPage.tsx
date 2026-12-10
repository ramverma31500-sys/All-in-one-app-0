import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Check, Globe, Moon, Plus, Search, Sun, Trash2, X } from 'lucide-react';
import { useTimeTools } from '../../contexts/TimeToolsContext';
import { WORLD_CITIES, WorldCityOption } from '../../data/worldCities';
import { ClockFormat } from '../../types/app';

interface WorldClockPageProps {
  clockFormat: ClockFormat;
  onBack: () => void;
}

function getZoneParts(date: Date, timeZone: string) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    hourCycle: 'h23',
  });
  const map: Record<string, number> = {};
  for (const part of formatter.formatToParts(date)) {
    if (part.type !== 'literal') {
      map[part.type] = parseInt(part.value, 10);
    }
  }
  return {
    year: map.year,
    month: map.month,
    day: map.day,
    hour: map.hour === 24 ? 0 : map.hour,
    minute: map.minute,
    second: map.second,
  };
}

function getRelativeOffsetText(now: Date, timeZone: string): { offsetLabel: string; dayDiffLabel: string } {
  const localParts = {
    year: now.getFullYear(),
    month: now.getMonth() + 1,
    day: now.getDate(),
    hour: now.getHours(),
    minute: now.getMinutes(),
  };
  const targetParts = getZoneParts(now, timeZone);

  const localUtcGuess = Date.UTC(
    localParts.year,
    localParts.month - 1,
    localParts.day,
    localParts.hour,
    localParts.minute
  );
  const targetUtcGuess = Date.UTC(
    targetParts.year,
    targetParts.month - 1,
    targetParts.day,
    targetParts.hour,
    targetParts.minute
  );

  const diffMinutes = Math.round((targetUtcGuess - localUtcGuess) / 60000);
  let offsetLabel = 'Same as local';
  if (diffMinutes !== 0) {
    const sign = diffMinutes > 0 ? '+' : '-';
    const absMins = Math.abs(diffMinutes);
    const hrs = Math.floor(absMins / 60);
    const mins = absMins % 60;
    offsetLabel = mins > 0 ? `${sign}${hrs}h ${mins}m` : `${sign}${hrs}h`;
  }

  const localDayUtc = Date.UTC(localParts.year, localParts.month - 1, localParts.day);
  const targetDayUtc = Date.UTC(targetParts.year, targetParts.month - 1, targetParts.day);
  const dayDelta = Math.round((targetDayUtc - localDayUtc) / 86400000);
  const dayDiffLabel = dayDelta === 0 ? 'Today' : dayDelta > 0 ? 'Tomorrow' : 'Yesterday';

  return { offsetLabel, dayDiffLabel };
}

export const WorldClockPage: React.FC<WorldClockPageProps> = ({ clockFormat, onBack }) => {
  const { data, addWorldCity, removeWorldCity, toggleWorldClockSeconds } = useTimeTools();
  const { pinnedCityIds, showSeconds } = data.worldClock;

  const [now, setNow] = useState(() => new Date());
  const [cityPickerOpen, setCityPickerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  const localTimeZone = useMemo(
    () => Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local Time',
    []
  );

  const localTimeText = now.toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit',
    second: showSeconds ? '2-digit' : undefined,
    hour12: clockFormat === '12h',
  });

  const localDateText = now.toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  const pinnedCities = useMemo(
    () =>
      pinnedCityIds
        .map((id) => WORLD_CITIES.find((c) => c.id === id))
        .filter((c): c is WorldCityOption => Boolean(c)),
    [pinnedCityIds]
  );

  const filteredCatalog = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return WORLD_CITIES;
    return WORLD_CITIES.filter(
      (c) =>
        c.city.toLowerCase().includes(q) ||
        c.country.toLowerCase().includes(q) ||
        c.region.toLowerCase().includes(q) ||
        c.timeZone.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  return (
    <div className="space-y-5">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[42px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] text-xs sm:text-sm font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-2 shadow-sm hover:border-accent-400 transition"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Time Tools</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleWorldClockSeconds}
            className={`min-h-[42px] px-3.5 rounded-2xl text-xs font-bold border transition ${
              showSeconds
                ? 'bg-accent-100 dark:bg-accent-900 border-transparent text-accent-700 dark:text-accent-300'
                : 'bg-white dark:bg-[#151815] border-black/[0.05] dark:border-white/[0.08] text-[#111311] dark:text-[#F4F6F3]'
            }`}
          >
            {showSeconds ? 'Seconds: ON' : 'Seconds: OFF'}
          </button>

          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setCityPickerOpen(true);
            }}
            className="min-h-[42px] px-4 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 shadow-sm active:scale-[0.98] transition"
          >
            <Plus className="h-4 w-4 stroke-[2.5]" />
            <span>Add City</span>
          </button>
        </div>
      </div>

      {/* Local Reference Time Card */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-bold text-accent-600 dark:text-accent-300">
            Current Device Timezone
          </p>
          <h2 className="mt-0.5 text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3] truncate">
            {localTimeZone.replace(/_/g, ' ')}
          </h2>
          <p className="text-xs text-[#646A63] dark:text-[#9BA399]">{localDateText}</p>
        </div>

        <p className="text-3xl sm:text-4xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] shrink-0">
          {localTimeText}
        </p>
      </section>

      {/* Pinned World Cities */}
      <section className="space-y-3">
        {pinnedCities.length === 0 ? (
          <div className="rounded-3xl bg-white dark:bg-[#151815] p-8 text-center shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]">
            <Globe className="h-8 w-8 mx-auto text-accent-400" />
            <p className="mt-3 text-sm font-bold text-[#111311] dark:text-[#F4F6F3]">
              No world cities pinned
            </p>
            <p className="mt-1 text-xs text-[#646A63] dark:text-[#9BA399]">
              Tap Add City to track international times offline.
            </p>
            <button
              type="button"
              onClick={() => setCityPickerOpen(true)}
              className="mt-4 min-h-[42px] px-5 rounded-2xl bg-accent-300 text-[#111311] text-xs font-extrabold"
            >
              Add City
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {pinnedCities.map((city) => {
              const formattedTime = now.toLocaleTimeString(undefined, {
                timeZone: city.timeZone,
                hour: '2-digit',
                minute: '2-digit',
                second: showSeconds ? '2-digit' : undefined,
                hour12: clockFormat === '12h',
              });
              const formattedDate = now.toLocaleDateString(undefined, {
                timeZone: city.timeZone,
                weekday: 'short',
                month: 'short',
                day: 'numeric',
              });
              const parts = getZoneParts(now, city.timeZone);
              const isDaytime = parts.hour >= 6 && parts.hour < 18;
              const { offsetLabel, dayDiffLabel } = getRelativeOffsetText(now, city.timeZone);

              return (
                <div
                  key={city.id}
                  className="rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] flex flex-col justify-between gap-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        {isDaytime ? (
                          <Sun className="h-4 w-4 text-amber-500 shrink-0" />
                        ) : (
                          <Moon className="h-4 w-4 text-sky-400 shrink-0" />
                        )}
                        <h3 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3] truncate">
                          {city.city}
                        </h3>
                      </div>
                      <p className="mt-0.5 text-xs text-[#646A63] dark:text-[#9BA399] truncate">
                        {city.country} · {dayDiffLabel} ({offsetLabel})
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeWorldCity(city.id)}
                      aria-label={`Remove ${city.city}`}
                      className="h-9 w-9 rounded-xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399] hover:text-rose-600 dark:hover:text-rose-400 flex items-center justify-center shrink-0 transition"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex items-baseline justify-between gap-2 pt-2 border-t border-black/[0.05] dark:border-white/[0.06]">
                    <span className="text-xs font-medium text-[#646A63] dark:text-[#9BA399]">
                      {formattedDate}
                    </span>
                    <span className="text-2xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                      {formattedTime}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* City Picker Modal */}
      {cityPickerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-4"
          onClick={() => setCityPickerOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-t-3xl sm:rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-2xl border border-black/5 dark:border-white/10 flex flex-col max-h-[82vh]"
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                  Add World City
                </h3>
                <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
                  Offline timezone directory ({WORLD_CITIES.length} cities)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCityPickerOpen(false)}
                aria-label="Close city picker"
                className="h-9 w-9 rounded-full bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399] flex items-center justify-center"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative mb-3">
              <Search className="h-4 w-4 text-[#9BA399] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                autoFocus
                placeholder="Search city, country, or region..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full min-h-[44px] pl-10 pr-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-sm font-semibold text-[#111311] dark:text-[#F4F6F3] placeholder:text-[#9BA399] focus:outline-none focus:ring-2 focus:ring-accent-300"
              />
            </div>

            <div className="overflow-y-auto divide-y divide-black/[0.05] dark:divide-white/[0.06] pr-1">
              {filteredCatalog.length === 0 ? (
                <p className="py-8 text-center text-xs text-[#646A63] dark:text-[#9BA399]">
                  No matching cities found.
                </p>
              ) : (
                filteredCatalog.map((city) => {
                  const isAdded = pinnedCityIds.includes(city.id);
                  const previewTime = now.toLocaleTimeString(undefined, {
                    timeZone: city.timeZone,
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: clockFormat === '12h',
                  });
                  return (
                    <button
                      key={city.id}
                      type="button"
                      onClick={() => {
                        if (isAdded) {
                          removeWorldCity(city.id);
                        } else {
                          addWorldCity(city.id);
                        }
                      }}
                      className="w-full py-3 flex items-center justify-between gap-3 text-left hover:bg-[#F4F5F2]/60 dark:hover:bg-[#1E221D]/60 px-2 rounded-xl transition"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#111311] dark:text-[#F4F6F3] truncate">
                          {city.city}
                        </p>
                        <p className="text-xs text-[#646A63] dark:text-[#9BA399] truncate">
                          {city.country} · {city.region}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-sm font-bold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                          {previewTime}
                        </span>
                        <span
                          className={`h-8 w-8 rounded-xl flex items-center justify-center ${
                            isAdded
                              ? 'bg-accent-300 text-[#111311]'
                              : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399]'
                          }`}
                        >
                          {isAdded ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                        </span>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
