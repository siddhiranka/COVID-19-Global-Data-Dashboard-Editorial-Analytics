import React, { useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, ShieldAlert, HeartPulse, Activity } from 'lucide-react';
import { GLOBAL_TOTALS } from '../data/covidData';

interface CounterProps {
  value: number;
  duration?: number;
}

const Counter: React.FC<CounterProps> = ({ value, duration = 1.5 }) => {
  const [count, setCount] = useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    const startTime = performance.now();

    const updateCount = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const easeOutProgress = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOutProgress * end));

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(updateCount);
  }, [isInView, value, duration]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
};

export const GlobalStats: React.FC = () => {
  return (
    <section className="py-8 border-b border-[#D8D8D3] bg-[#F5F5F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Tag */}
        <div className="mb-4 flex items-center justify-between">
          <span className="text-[11px] font-mono tracking-widest uppercase text-[#777777] font-semibold">
            Global Snapshot Overview
          </span>
          <span className="text-xs text-[#777777] font-mono hidden sm:inline-block">
            Worldwide Aggregated Data
          </span>
        </div>

        {/* 3 Metric Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#D8D8D3]">
          {/* CASES */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="pb-6 md:pb-0 md:pr-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#777777]">
                  CASES
                </span>
                <Activity className="w-4 h-4 text-[#FF4B3E]" />
              </div>
              <div className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#111111] tracking-tight font-sans my-2">
                <Counter value={GLOBAL_TOTALS.totalCases} />
              </div>
            </div>

            <div className="flex items-center gap-2 mt-2">
              <span className="inline-flex items-center text-xs font-mono font-semibold text-[#FF4B3E] bg-[#FF4B3E]/10 px-2 py-0.5 rounded-[2px]">
                <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" />
                +{GLOBAL_TOTALS.dailyCases.toLocaleString()}
              </span>
              <span className="text-xs text-[#777777] font-mono">in past 24 hours</span>
            </div>
          </motion.div>

          {/* FATALITIES */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="py-6 md:py-0 md:px-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#777777]">
                  FATALITIES
                </span>
                <ShieldAlert className="w-4 h-4 text-[#111111]" />
              </div>
              <div className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#111111] tracking-tight font-sans my-2">
                <Counter value={GLOBAL_TOTALS.fatalities} />
              </div>
            </div>

            <div className="flex items-center gap-2 mt-2">
              <span className="inline-flex items-center text-xs font-mono font-semibold text-[#111111] bg-[#111111]/10 px-2 py-0.5 rounded-[2px]">
                <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" />
                +{GLOBAL_TOTALS.dailyFatalities.toLocaleString()}
              </span>
              <span className="text-xs text-[#777777] font-mono">in past 24 hours</span>
            </div>
          </motion.div>

          {/* ACTIVE CASES */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="pt-6 md:pt-0 md:pl-8 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#777777]">
                  ACTIVE CASES
                </span>
                <HeartPulse className="w-4 h-4 text-[#5B8CFF]" />
              </div>
              <div className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#111111] tracking-tight font-sans my-2">
                <Counter value={GLOBAL_TOTALS.activeCases} />
              </div>
            </div>

            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs text-[#777777] font-mono">
                {((GLOBAL_TOTALS.activeCases / GLOBAL_TOTALS.totalCases) * 100).toFixed(1)}% of total confirmed cases
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
