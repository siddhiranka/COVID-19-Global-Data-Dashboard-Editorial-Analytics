import React, { useMemo } from 'react';
import type { CountryData } from '../types/covid';
import { CountryFlag } from './CountryFlag';
import { TrendingUp, Award, AlertTriangle, Users } from 'lucide-react';

interface KeyInsightsProps {
  countries: CountryData[];
  onSelectCountry: (country: CountryData) => void;
}

export const KeyInsights: React.FC<KeyInsightsProps> = ({ countries, onSelectCountry }) => {
  const insights = useMemo(() => {
    if (!countries.length) return null;

    const highestCases = [...countries].sort((a, b) => b.totalCases - a.totalCases)[0];
    const fastestGrowth = [...countries].sort((a, b) => b.dailyCasesPercent - a.dailyCasesPercent)[0];
    const highestFatalityRate = [...countries].sort((a, b) => b.fatalityRate - a.fatalityRate)[0];
    const highestPerPop = [...countries].sort((a, b) => b.casesPer100k - a.casesPer100k)[0];

    return {
      highestCases,
      fastestGrowth,
      highestFatalityRate,
      highestPerPop,
    };
  }, [countries]);

  if (!insights) return null;

  const items = [
    {
      label: 'HIGHEST TOTAL CASES',
      icon: Award,
      country: insights.highestCases,
      metricLabel: `${insights.highestCases.totalCases.toLocaleString()} cases`,
      subText: `${((insights.highestCases.totalCases / 6150482) * 100).toFixed(1)}% of global total`,
      accentColor: 'border-l-4 border-l-[#FF4B3E]',
    },
    {
      label: 'FASTEST 24H GROWTH',
      icon: TrendingUp,
      country: insights.fastestGrowth,
      metricLabel: `+${insights.fastestGrowth.dailyCasesPercent}% (+${insights.fastestGrowth.dailyCases.toLocaleString()})`,
      subText: 'Highest daily relative surge',
      accentColor: 'border-l-4 border-l-[#E6A23C]',
    },
    {
      label: 'HIGHEST FATALITY RATE',
      icon: AlertTriangle,
      country: insights.highestFatalityRate,
      metricLabel: `${insights.highestFatalityRate.fatalityRate}% fatality rate`,
      subText: `${insights.highestFatalityRate.fatalities.toLocaleString()} total deaths`,
      accentColor: 'border-l-4 border-l-[#111111]',
    },
    {
      label: 'HIGHEST SPREAD PER POP',
      icon: Users,
      country: insights.highestPerPop,
      metricLabel: `${insights.highestPerPop.casesPer100k.toLocaleString()} per 100k`,
      subText: `${insights.highestPerPop.percentInfected}% of population`,
      accentColor: 'border-l-4 border-l-[#5B8CFF]',
    },
  ];

  return (
    <div className="bg-white border border-[#D8D8D3] p-4 sm:p-5 my-6 rounded-[4px]">
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#D8D8D3]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#FF4B3E] animate-pulse" />
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#111111]">
            KEY DATA INSIGHTS
          </h3>
        </div>
        <span className="text-[11px] font-mono text-[#777777]">Dynamically Calculated</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((item, idx) => {
          const Icon = item.icon;
          return (
            <button
              key={idx}
              onClick={() => onSelectCountry(item.country)}
              className={`bg-[#F5F5F2] hover:bg-[#EFEFEA] p-3 text-left transition-all group rounded-[2px] ${item.accentColor} flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center justify-between text-[#777777] mb-1.5">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider">
                    {item.label}
                  </span>
                  <Icon className="w-3.5 h-3.5 text-[#111111] group-hover:scale-110 transition-transform" />
                </div>
                <div className="flex items-center gap-2 my-1">
                  <CountryFlag code={item.country.code} className="w-4 h-3 rounded-[1px] object-cover" />
                  <span className="font-bold text-sm text-[#111111] font-sans group-hover:underline">
                    {item.country.name}
                  </span>
                </div>
              </div>

              <div className="mt-2 pt-2 border-t border-[#D8D8D3]/60">
                <div className="text-xs font-bold text-[#111111] font-mono">
                  {item.metricLabel}
                </div>
                <div className="text-[10px] text-[#777777] font-sans">
                  {item.subText}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
