import React, { useState } from 'react';
import type { CountryData } from '../types/covid';
import { SectionHeader } from './SectionHeader';
import { CountryFlag } from './CountryFlag';
import { motion } from 'framer-motion';

import type { SortOption } from '../types/covid';

interface CountryCasesProps {
  countries: CountryData[];
  onSelectCountry: (country: CountryData) => void;
  maxGlobalCases: number;
  activeFilter?: SortOption;
}

export const CountryCases: React.FC<CountryCasesProps> = ({
  countries,
  onSelectCountry,
  maxGlobalCases,
  activeFilter = 'all',
}) => {
  const [metric, setMetric] = useState<'total' | 'active'>('total');
  const [hoveredCountry, setHoveredCountry] = useState<CountryData | null>(null);

  // Preserve global activeFilter sort order if active, otherwise use section metric toggle
  const sortedCountries = React.useMemo(() => {
    if (activeFilter !== 'all') {
      return countries;
    }
    return [...countries].sort((a, b) =>
      metric === 'total' ? b.totalCases - a.totalCases : b.activeCases - a.activeCases
    );
  }, [countries, metric, activeFilter]);

  // Maximum value for proportional progress bar
  const maxVal = sortedCountries.length
    ? metric === 'total'
      ? sortedCountries[0].totalCases
      : sortedCountries[0].activeCases
    : 1;

  return (
    <section className="py-8 border-b border-[#D8D8D3]">
      <SectionHeader
        category="VIRUS CASES BY COUNTRY"
        title="CONFIRMED & ACTIVE CASES"
        subtitle="Distribution of total confirmed and ongoing active cases by region"
      >
        <div className="flex items-center bg-[#EFEFEA] p-0.5 rounded-[3px] border border-[#D8D8D3]">
          <button
            onClick={() => setMetric('total')}
            className={`px-3 py-1 text-[11px] font-mono font-semibold rounded-[2px] transition-all ${
              metric === 'total'
                ? 'bg-[#111111] text-white shadow-xs'
                : 'text-[#777777] hover:text-[#111111]'
            }`}
          >
            TOTAL CASES
          </button>
          <button
            onClick={() => setMetric('active')}
            className={`px-3 py-1 text-[11px] font-mono font-semibold rounded-[2px] transition-all ${
              metric === 'active'
                ? 'bg-[#111111] text-white shadow-xs'
                : 'text-[#777777] hover:text-[#111111]'
            }`}
          >
            ACTIVE CASES
          </button>
        </div>
      </SectionHeader>

      <div className="mt-6 space-y-2.5">
        {sortedCountries.map((c, index) => {
          const val = metric === 'total' ? c.totalCases : c.activeCases;
          const barWidthPercent = Math.max((val / maxVal) * 100, 1.5);
          const sharePercent = ((val / maxGlobalCases) * 100).toFixed(1);

          return (
            <div key={c.id} className="relative group">
              <button
                onClick={() => onSelectCountry(c)}
                onMouseEnter={() => setHoveredCountry(c)}
                onMouseLeave={() => setHoveredCountry(null)}
                className="w-full text-left bg-white hover:bg-[#F5F5F2] border border-[#D8D8D3] p-3 sm:px-4 rounded-[4px] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 group-hover:border-[#111111]"
              >
                {/* Flag + Country Info */}
                <div className="flex items-center gap-3 min-w-[200px]">
                  <span className="font-mono text-xs text-[#777777] w-6 text-right font-medium">
                    {index + 1}.
                  </span>
                  <CountryFlag code={c.code} className="w-5 h-3.5 object-cover rounded-[2px] shadow-xs" />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-sm text-[#111111] font-sans group-hover:underline">
                        {c.name}
                      </span>
                      <span className="text-[10px] font-mono text-[#777777] uppercase px-1 bg-[#F5F5F2] rounded-[2px] border border-[#D8D8D3]/60">
                        {c.code}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Animated Horizontal Bar & Value */}
                <div className="flex-1 flex items-center gap-4 min-w-0">
                  <div className="flex-1 bg-[#F5F5F2] h-4 rounded-[2px] overflow-hidden border border-[#D8D8D3]/60">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${barWidthPercent}%` }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                      className={`h-full ${
                        metric === 'total' ? 'bg-[#FF4B3E]' : 'bg-[#5B8CFF]'
                      }`}
                    />
                  </div>

                  <div className="text-right min-w-[110px] font-mono">
                    <div className="text-sm font-bold text-[#111111]">
                      {val.toLocaleString()}
                    </div>
                    <div className="text-[10px] text-[#777777]">
                      {sharePercent}% of global
                    </div>
                  </div>
                </div>
              </button>

              {/* Hover Interaction Tooltip Popover */}
              {hoveredCountry?.id === c.id && (
                <div className="absolute left-1/2 -translate-x-1/2 -top-24 z-20 hidden md:block bg-[#111111] text-white p-3 rounded-[4px] shadow-lg pointer-events-none w-64 border border-[#202020]">
                  <div className="flex items-center gap-2 mb-1.5 pb-1 border-b border-gray-800">
                    <CountryFlag code={c.code} className="w-4 h-3 rounded-[1px]" />
                    <span className="font-bold text-xs font-sans">{c.name}</span>
                    <span className="text-[10px] font-mono text-gray-400 font-normal">
                      (Pop: {(c.population / 1000000).toFixed(1)}M)
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-[11px] font-mono">
                    <div>
                      <span className="text-gray-400">Total:</span>{' '}
                      <span className="font-bold text-white">{c.totalCases.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Active:</span>{' '}
                      <span className="font-bold text-[#5B8CFF]">{c.activeCases.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">24h Change:</span>{' '}
                      <span className="font-bold text-[#FF4B3E]">+{c.dailyCases.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-gray-400">Per 100k:</span>{' '}
                      <span className="font-bold text-white">{c.casesPer100k}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
