import React from 'react';
import { Activity, Clock } from 'lucide-react';
import { GLOBAL_TOTALS } from '../data/covidData';

export const Header: React.FC = () => {
  return (
    <header className="border-b border-[#D8D8D3] bg-[#F5F5F2]/90 backdrop-blur-sm sticky top-0 z-30 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 sm:py-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Brand & Subtitle */}
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-7 bg-[#FF4B3E]" />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#111111] uppercase font-sans">
                  COVID–19
                </h1>
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-mono font-medium uppercase tracking-wider bg-[#111111] text-white rounded-[3px]">
                  <Activity className="w-3 h-3 text-[#FF4B3E] animate-pulse" />
                  Historical Reference Data
                </span>
              </div>
              <p className="text-xs text-[#777777] font-medium tracking-wide">
                Global Data Dashboard & Editorial Analytics
              </p>
            </div>
          </div>

          {/* Timestamp & Meta info */}
          <div className="flex items-center gap-2 text-xs text-[#777777] border-t sm:border-t-0 pt-2 sm:pt-0 border-[#D8D8D3]/60 font-mono">
            <Clock className="w-3.5 h-3.5 text-[#111111]" />
            <span>LAST UPDATED SNAPSHOT:</span>
            <span className="font-semibold text-[#111111]">{GLOBAL_TOTALS.lastUpdated}</span>
          </div>
        </div>
      </div>
    </header>
  );
};
