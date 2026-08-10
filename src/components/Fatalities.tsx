import React, { useState } from 'react';
import type { CountryData } from '../types/covid';
import { SectionHeader } from './SectionHeader';
import { CountryFlag } from './CountryFlag';
import { motion } from 'framer-motion';

import type { SortOption } from '../types/covid';

interface FatalitiesProps {
  countries: CountryData[];
  onSelectCountry: (country: CountryData) => void;
  activeFilter?: SortOption;
}

export const Fatalities: React.FC<FatalitiesProps> = ({
  countries,
  onSelectCountry,
  activeFilter = 'all',
}) => {
  const [fatalityMetric, setFatalityMetric] = useState<'number' | 'rate'>('number');

  // Respect global activeFilter sort order if set, otherwise sort by fatalities / fatalityRate metric
  const sortedCountries = React.useMemo(() => {
    if (activeFilter !== 'all') {
      return countries;
    }
    return [...countries].sort((a, b) =>
      fatalityMetric === 'number'
        ? b.fatalities - a.fatalities
        : b.fatalityRate - a.fatalityRate
    );
  }, [countries, fatalityMetric, activeFilter]);

  const maxVal = sortedCountries.length
    ? fatalityMetric === 'number'
      ? sortedCountries[0].fatalities
      : sortedCountries[0].fatalityRate
    : 1;

  return (
    <section className="py-8 border-b border-[#D8D8D3]">
      <SectionHeader
        category="FATALITIES"
        title="MORTALITY RATE & TOTAL DEATHS"
        subtitle="Reported fatalities and case fatality rate (CFR) proportion across nations"
      >
        <div className="flex items-center bg-[#EFEFEA] p-0.5 rounded-[3px] border border-[#D8D8D3]">
          <button
            onClick={() => setFatalityMetric('number')}
            className={`px-3 py-1 text-[11px] font-mono font-semibold rounded-[2px] transition-all ${
              fatalityMetric === 'number'
                ? 'bg-[#111111] text-white shadow-xs'
                : 'text-[#777777] hover:text-[#111111]'
            }`}
          >
            BY NUMBER (DEATHS)
          </button>
          <button
            onClick={() => setFatalityMetric('rate')}
            className={`px-3 py-1 text-[11px] font-mono font-semibold rounded-[2px] transition-all ${
              fatalityMetric === 'rate'
                ? 'bg-[#111111] text-white shadow-xs'
                : 'text-[#777777] hover:text-[#111111]'
            }`}
          >
            BY RATE (CFR %)
          </button>
        </div>
      </SectionHeader>

      <div className="mt-6 space-y-2">
        {sortedCountries.map((c, idx) => {
          const val = fatalityMetric === 'number' ? c.fatalities : c.fatalityRate;
          const barWidth = Math.max((val / maxVal) * 100, 1.5);

          return (
            <button
              key={c.id}
              onClick={() => onSelectCountry(c)}
              className="w-full text-left bg-white hover:bg-[#F5F5F2] border border-[#D8D8D3] p-3 sm:px-4 rounded-[4px] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 group hover:border-[#111111]"
            >
              {/* Flag + Country */}
              <div className="flex items-center gap-3 min-w-[200px]">
                <span className="font-mono text-xs text-[#777777] w-6 text-right font-medium">
                  {idx + 1}.
                </span>
                <CountryFlag code={c.code} className="w-5 h-3.5 object-cover rounded-[2px]" />
                <span className="font-bold text-sm text-[#111111] font-sans group-hover:underline">
                  {c.name}
                </span>
              </div>

              {/* Bar and Stats */}
              <div className="flex-1 flex items-center gap-4 min-w-0">
                <div className="flex-1 bg-[#F5F5F2] h-4 rounded-[2px] overflow-hidden border border-[#D8D8D3]/60">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${barWidth}%` }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className="h-full bg-[#111111]"
                  />
                </div>

                <div className="flex items-center gap-4 min-w-[150px] text-right font-mono">
                  <div className="flex-1">
                    <div className="text-sm font-bold text-[#111111]">
                      {c.fatalities.toLocaleString()}
                    </div>
                    {c.dailyFatalities > 0 && (
                      <div className="text-[10px] text-[#FF4B3E]">
                        +{c.dailyFatalities.toLocaleString()} today
                      </div>
                    )}
                  </div>
                  <div className="w-16 text-right font-bold text-xs bg-[#F5F5F2] py-1 px-1.5 rounded-[2px] border border-[#D8D8D3]">
                    {c.fatalityRate}%
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
