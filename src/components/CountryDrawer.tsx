import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Activity, ShieldAlert, HeartPulse, ShieldCheck, TrendingUp, Users } from 'lucide-react';
import type { CountryData } from '../types/covid';
import { CountryFlag } from './CountryFlag';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts';

interface CountryDrawerProps {
  country: CountryData | null;
  onClose: () => void;
}

export const CountryDrawer: React.FC<CountryDrawerProps> = ({ country, onClose }) => {
  // ESC key listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!country) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#111111]/60 backdrop-blur-xs transition-opacity"
        />

        {/* Slide-over Drawer Panel */}
        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="w-screen max-w-md bg-[#F5F5F2] border-l border-[#D8D8D3] shadow-2xl flex flex-col justify-between"
          >
            {/* Drawer Header */}
            <div className="p-6 bg-white border-b border-[#D8D8D3]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CountryFlag code={country.code} className="w-8 h-5 object-cover rounded-[2px] shadow-sm" />
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-xl font-bold text-[#111111] font-sans">
                        {country.name}
                      </h2>
                      <span className="text-xs font-mono font-bold text-[#777777] uppercase px-1.5 py-0.5 bg-[#F5F5F2] rounded-[2px] border border-[#D8D8D3]">
                        {country.code}
                      </span>
                    </div>
                    <p className="text-xs text-[#777777] font-mono mt-0.5">
                      Population: {(country.population / 1000000).toFixed(2)}M residents
                    </p>
                  </div>
                </div>

                <button
                  onClick={onClose}
                  className="p-1.5 rounded-[3px] text-[#777777] hover:text-[#111111] hover:bg-[#F5F5F2] transition-colors"
                  aria-label="Close drawer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Content Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Primary Metric Grid (2x2) */}
              <div className="grid grid-cols-2 gap-3">
                {/* Total Cases */}
                <div className="bg-white p-3.5 border border-[#D8D8D3] rounded-[4px]">
                  <div className="flex items-center justify-between text-[#777777] mb-1">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider">
                      TOTAL CASES
                    </span>
                    <Activity className="w-3.5 h-3.5 text-[#FF4B3E]" />
                  </div>
                  <div className="text-xl font-extrabold text-[#111111] font-sans">
                    {country.totalCases.toLocaleString()}
                  </div>
                  <div className="text-[11px] font-mono text-[#FF4B3E] mt-1 font-semibold">
                    +{country.dailyCases.toLocaleString()} today
                  </div>
                </div>

                {/* Active Cases */}
                <div className="bg-white p-3.5 border border-[#D8D8D3] rounded-[4px]">
                  <div className="flex items-center justify-between text-[#777777] mb-1">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider">
                      ACTIVE CASES
                    </span>
                    <HeartPulse className="w-3.5 h-3.5 text-[#5B8CFF]" />
                  </div>
                  <div className="text-xl font-extrabold text-[#111111] font-sans">
                    {country.activeCases.toLocaleString()}
                  </div>
                  <div className="text-[11px] font-mono text-[#777777] mt-1">
                    {((country.activeCases / country.totalCases) * 100).toFixed(1)}% of total
                  </div>
                </div>

                {/* Fatalities */}
                <div className="bg-white p-3.5 border border-[#D8D8D3] rounded-[4px]">
                  <div className="flex items-center justify-between text-[#777777] mb-1">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider">
                      FATALITIES
                    </span>
                    <ShieldAlert className="w-3.5 h-3.5 text-[#111111]" />
                  </div>
                  <div className="text-xl font-extrabold text-[#111111] font-sans">
                    {country.fatalities.toLocaleString()}
                  </div>
                  <div className="text-[11px] font-mono text-[#111111] mt-1 font-semibold">
                    {country.fatalityRate}% fatality rate
                  </div>
                </div>

                {/* Recoveries */}
                <div className="bg-white p-3.5 border border-[#D8D8D3] rounded-[4px]">
                  <div className="flex items-center justify-between text-[#777777] mb-1">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider">
                      RECOVERIES
                    </span>
                    <ShieldCheck className="w-3.5 h-3.5 text-[#38A169]" />
                  </div>
                  <div className="text-xl font-extrabold text-[#111111] font-sans">
                    {country.recoveries.toLocaleString()}
                  </div>
                  <div className="text-[11px] font-mono text-[#38A169] mt-1 font-semibold">
                    {((country.recoveries / country.totalCases) * 100).toFixed(1)}% recovered
                  </div>
                </div>
              </div>

              {/* Epidemiological Ratios & Population Stats */}
              <div className="bg-white p-4 border border-[#D8D8D3] rounded-[4px] space-y-3">
                <h4 className="text-xs font-mono font-bold uppercase text-[#111111] border-b border-[#D8D8D3] pb-2">
                  Epidemiological Indices
                </h4>

                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#777777] flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#777777]" />
                    Infection Density (Per 100k):
                  </span>
                  <span className="font-bold text-[#111111]">
                    {country.casesPer100k.toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#777777] flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5 text-[#777777]" />
                    Population Infected:
                  </span>
                  <span className="font-bold text-[#FF4B3E]">
                    {country.percentInfected}%
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#777777]">24h Relative Growth:</span>
                  <span className="font-bold text-[#111111] bg-[#F5F5F2] px-2 py-0.5 rounded-[2px] border border-[#D8D8D3]">
                    +{country.dailyCasesPercent}%
                  </span>
                </div>
              </div>

              {/* Mini Trend Line Chart */}
              <div className="bg-white p-4 border border-[#D8D8D3] rounded-[4px]">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs font-mono font-bold uppercase text-[#111111]">
                    7-Day Cumulative Trend
                  </h4>
                  <span className="text-[10px] font-mono text-[#777777]">May 25–31</span>
                </div>

                <div className="h-[140px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={country.history} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                      <XAxis dataKey="date" tick={{ fontSize: 10, fontFamily: 'JetBrains Mono' }} />
                      <YAxis tick={{ fontSize: 10, fontFamily: 'JetBrains Mono' }} tickFormatter={(v) => `${(v/1000).toFixed(0)}k`} />
                      <Tooltip
                        content={({ active, payload }) => {
                          if (active && payload && payload.length) {
                            const d = payload[0].payload;
                            return (
                              <div className="bg-[#111111] text-white p-2 rounded-[3px] text-[10px] font-mono">
                                <div>{d.date}: <strong>{d.cases.toLocaleString()}</strong></div>
                                <div className="text-[#FF4B3E]">+{d.daily.toLocaleString()} daily</div>
                              </div>
                            );
                          }
                          return null;
                        }}
                      />
                      <Line type="monotone" dataKey="cases" stroke="#FF4B3E" strokeWidth={2.5} dot={{ r: 3, fill: '#FF4B3E' }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="p-4 bg-white border-t border-[#D8D8D3] text-center text-[11px] font-mono text-[#777777]">
              Historical Reference Data Snapshot • 31 May 2020
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
