import React from 'react';
import type { CountryData } from '../types/covid';
import { SectionHeader } from './SectionHeader';
import { CountryFlag } from './CountryFlag';
import { motion } from 'framer-motion';
import { Users, Info } from 'lucide-react';

import type { SortOption } from '../types/covid';

interface CountrySpreadProps {
  countries: CountryData[];
  onSelectCountry: (country: CountryData) => void;
  activeFilter?: SortOption;
}

export const CountrySpread: React.FC<CountrySpreadProps> = ({
  countries,
  onSelectCountry,
  activeFilter = 'all',
}) => {
  // Respect global activeFilter sort order if set, otherwise sort by infection density
  const sortedCountries = React.useMemo(() => {
    if (activeFilter !== 'all') {
      return countries;
    }
    return [...countries].sort((a, b) => b.casesPer100k - a.casesPer100k);
  }, [countries, activeFilter]);
  const maxSpread = sortedCountries.length ? sortedCountries[0].casesPer100k : 1;

  return (
    <section className="py-8 border-b border-[#D8D8D3]">
      <SectionHeader
        category="VIRUS SPREAD BY COUNTRY"
        title="INFECTION DENSITY & POPULATION RELATIVITY"
        subtitle="Confirmed cases relative to population size (cases per 100,000 residents)"
      />

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {sortedCountries.map((c, idx) => {
          const widthPct = Math.max((c.casesPer100k / maxSpread) * 100, 2);

          return (
            <motion.button
              key={c.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: Math.min(idx * 0.03, 0.5) }}
              onClick={() => onSelectCountry(c)}
              className="text-left bg-white hover:bg-[#F5F5F2] border border-[#D8D8D3] p-4 rounded-[4px] transition-all group flex flex-col justify-between hover:border-[#111111] hover:shadow-xs"
            >
              <div>
                {/* Header: Flag, Name, Pop */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <CountryFlag code={c.code} className="w-5 h-3.5 object-cover rounded-[2px]" />
                    <div>
                      <h4 className="font-bold text-sm text-[#111111] font-sans group-hover:underline">
                        {c.name}
                      </h4>
                      <span className="text-[10px] font-mono text-[#777777] uppercase block">
                        {(c.population / 1000000).toFixed(1)}M residents
                      </span>
                    </div>
                  </div>

                  <span className="text-xs font-mono font-extrabold text-[#111111] bg-[#F5F5F2] border border-[#D8D8D3] px-2 py-1 rounded-[2px]">
                    {c.percentInfected}%
                  </span>
                </div>

                {/* Metric text */}
                <div className="flex items-baseline justify-between text-xs font-mono mb-2">
                  <span className="text-[#777777] flex items-center gap-1">
                    <Users className="w-3 h-3 text-[#777777]" />
                    Infection Density:
                  </span>
                  <span className="font-bold text-[#111111]">
                    {c.casesPer100k.toLocaleString()} <span className="text-[10px] font-normal text-[#777777]">/ 100k</span>
                  </span>
                </div>

                {/* Horizontal Progress Bar */}
                <div className="w-full bg-[#F5F5F2] h-2.5 rounded-[2px] overflow-hidden border border-[#D8D8D3]/60 mb-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${widthPct}%` }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className="h-full bg-[#202020]"
                  />
                </div>
              </div>

              {/* Card Footer detail hint */}
              <div className="pt-2 border-t border-[#D8D8D3]/40 flex items-center justify-between text-[11px] font-mono text-[#777777] group-hover:text-[#111111]">
                <span>Total: {c.totalCases.toLocaleString()}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#FF4B3E]">
                  View Details <Info className="w-3 h-3" />
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
};
