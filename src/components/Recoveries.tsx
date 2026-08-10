import React from 'react';
import { GLOBAL_TOTALS } from '../data/covidData';
import { SectionHeader } from './SectionHeader';
import { motion } from 'framer-motion';
import { ShieldCheck, ShieldAlert, ArrowUpRight, Scale } from 'lucide-react';

export const Recoveries: React.FC = () => {
  const fatalities = GLOBAL_TOTALS.fatalities;
  const recoveries = GLOBAL_TOTALS.recoveries;
  const totalClosedCases = fatalities + recoveries;

  const recoveryPercent = ((recoveries / totalClosedCases) * 100).toFixed(1);
  const fatalityPercent = ((fatalities / totalClosedCases) * 100).toFixed(1);
  const ratio = (recoveries / fatalities).toFixed(2);

  return (
    <section className="py-8 border-b border-[#D8D8D3]">
      <SectionHeader
        category="RECOVERIES & OUTCOMES"
        title="CLOSED OUTCOMES & RECOVERY RATIO"
        subtitle="Comparative analysis of resolved cases: recoveries vs fatalities"
      />

      <div className="mt-6 bg-white border border-[#D8D8D3] p-5 sm:p-6 rounded-[4px]">
        {/* Metric Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-6 border-b border-[#D8D8D3]">
          {/* RECOVERIES */}
          <div className="flex items-start gap-3">
            <div className="p-2.5 bg-[#38A169]/10 text-[#38A169] rounded-[4px]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#777777]">
                TOTAL RECOVERIES
              </span>
              <div className="text-3xl font-extrabold text-[#111111] font-sans my-0.5">
                {recoveries.toLocaleString()}
              </div>
              <span className="text-xs text-[#38A169] font-mono font-semibold">
                {recoveryPercent}% of resolved outcomes
              </span>
            </div>
          </div>

          {/* FATALITIES */}
          <div className="flex items-start gap-3">
            <div className="p-2.5 bg-[#111111]/10 text-[#111111] rounded-[4px]">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#777777]">
                TOTAL FATALITIES
              </span>
              <div className="text-3xl font-extrabold text-[#111111] font-sans my-0.5">
                {fatalities.toLocaleString()}
              </div>
              <span className="text-xs text-[#777777] font-mono font-semibold">
                {fatalityPercent}% of resolved outcomes
              </span>
            </div>
          </div>

          {/* RECOVERY TO FATALITY RATIO */}
          <div className="flex items-start gap-3 bg-[#F5F5F2] p-3 rounded-[4px] border border-[#D8D8D3]">
            <div className="p-2.5 bg-[#5B8CFF]/10 text-[#5B8CFF] rounded-[4px]">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#777777]">
                RECOVERY-TO-DEATH RATIO
              </span>
              <div className="text-3xl font-extrabold text-[#111111] font-sans my-0.5">
                {ratio}x
              </div>
              <span className="text-xs text-[#5B8CFF] font-mono font-medium">
                {ratio} recoveries per 1 fatality
              </span>
            </div>
          </div>
        </div>

        {/* Visual Proportional Comparison Bar */}
        <div className="mt-6">
          <div className="flex items-center justify-between text-xs font-mono mb-2">
            <span className="font-bold text-[#38A169] flex items-center gap-1">
              RECOVERIES ({recoveryPercent}%)
            </span>
            <span className="font-bold text-[#111111]">
              FATALITIES ({fatalityPercent}%)
            </span>
          </div>

          <div className="h-6 w-full bg-[#F5F5F2] rounded-[3px] overflow-hidden flex border border-[#D8D8D3]">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${recoveryPercent}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="h-full bg-[#38A169] flex items-center justify-end pr-2 text-white font-mono text-[10px] font-bold"
            >
              {recoveries.toLocaleString()}
            </motion.div>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${fatalityPercent}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
              className="h-full bg-[#111111] flex items-center justify-start pl-2 text-white font-mono text-[10px] font-bold"
            >
              {fatalities.toLocaleString()}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
