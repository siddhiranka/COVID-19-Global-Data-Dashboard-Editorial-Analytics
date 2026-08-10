import React, { useState } from 'react';
import type { CountryData } from '../types/covid';
import { SectionHeader } from './SectionHeader';
import { CountryFlag } from './CountryFlag';
import { motion, AnimatePresence } from 'framer-motion';

import type { SortOption } from '../types/covid';

interface GrowthChartProps {
  countries: CountryData[];
  onSelectCountry: (country: CountryData) => void;
  activeFilter?: SortOption;
}

export const GrowthChart: React.FC<GrowthChartProps> = ({
  countries,
  onSelectCountry,
  activeFilter = 'all',
}) => {
  const [growthMetric, setGrowthMetric] = useState<'number' | 'percent'>('number');

  // Dynamically sort top 8 countries or respect global activeFilter
  const sortedCountries = React.useMemo(() => {
    if (activeFilter !== 'all') {
      return countries.slice(0, 8);
    }
    return [...countries]
      .sort((a, b) =>
        growthMetric === 'number'
          ? b.dailyCases - a.dailyCases
          : b.dailyCasesPercent - a.dailyCasesPercent
      )
      .slice(0, 8);
  }, [countries, growthMetric, activeFilter]);

  const maxVal = sortedCountries.length
    ? growthMetric === 'number'
      ? sortedCountries[0].dailyCases
      : sortedCountries[0].dailyCasesPercent
    : 1;

  return (
    <section className="py-8 border-b border-[#D8D8D3]">
      <SectionHeader
        category="RECENT VIRUS GROWTH BY COUNTRY"
        title="24-HOUR SURGE RATE"
        subtitle="Highest absolute and relative increase in cases recorded over the past 24 hours"
      >
        <div className="flex items-center bg-[#EFEFEA] p-0.5 rounded-[3px] border border-[#D8D8D3]">
          <button
            onClick={() => setGrowthMetric('number')}
            className={`px-3 py-1 text-[11px] font-mono font-semibold rounded-[2px] transition-all ${
              growthMetric === 'number'
                ? 'bg-[#111111] text-white shadow-xs'
                : 'text-[#777777] hover:text-[#111111]'
            }`}
          >
            BY NUMBER (+CASES)
          </button>
          <button
            onClick={() => setGrowthMetric('percent')}
            className={`px-3 py-1 text-[11px] font-mono font-semibold rounded-[2px] transition-all ${
              growthMetric === 'percent'
                ? 'bg-[#111111] text-white shadow-xs'
                : 'text-[#777777] hover:text-[#111111]'
            }`}
          >
            BY PERCENT (+%)
          </button>
        </div>
      </SectionHeader>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <AnimatePresence mode="popLayout">
          {sortedCountries.map((c, idx) => {
            const val = growthMetric === 'number' ? c.dailyCases : c.dailyCasesPercent;
            const widthPct = Math.max((val / maxVal) * 100, 2);

            return (
              <motion.button
                layout
                key={c.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                onClick={() => onSelectCountry(c)}
                className="text-left bg-white hover:bg-[#F5F5F2] border border-[#D8D8D3] p-3.5 rounded-[4px] transition-all flex flex-col justify-between group hover:border-[#FF4B3E]"
              >
                {/* Header info */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2.5">
                    <CountryFlag code={c.code} className="w-5 h-3.5 object-cover rounded-[2px]" />
                    <span className="font-bold text-sm text-[#111111] font-sans group-hover:underline">
                      {c.name}
                    </span>
                    <span className="text-[10px] font-mono text-[#777777] uppercase">
                      ({c.code})
                    </span>
                  </div>

                  <div className="flex items-center gap-2 font-mono">
                    <span className="text-xs font-bold text-[#FF4B3E] bg-[#FF4B3E]/10 px-2 py-0.5 rounded-[2px]">
                      +{c.dailyCases.toLocaleString()}
                    </span>
                    <span className="text-xs font-bold text-[#111111] bg-[#111111]/10 px-2 py-0.5 rounded-[2px]">
                      +{c.dailyCasesPercent}%
                    </span>
                  </div>
                </div>

                {/* Animated horizontal bar */}
                <div className="w-full bg-[#F5F5F2] h-3 rounded-[2px] overflow-hidden border border-[#D8D8D3]/60 mt-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${widthPct}%` }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-[#FF4B3E] to-[#E6A23C]"
                  />
                </div>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>
    </section>
  );
};
