import React from 'react';
import { Activity, Shield } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#111111] text-white border-t border-[#202020] mt-16 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-gray-800">
          {/* Brand Col */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-6 bg-[#FF4B3E]" />
              <span className="text-lg font-extrabold tracking-tight uppercase font-sans">
                COVID–19 Global Data Dashboard
              </span>
            </div>
            <p className="text-xs text-gray-400 font-mono mt-1">
              Editorial data journalism & epidemiological visualization system.
            </p>
          </div>

          {/* Snapshot Info */}
          <div className="text-xs text-gray-400 font-mono space-y-1">
            <div className="flex items-center gap-1.5 text-white font-bold mb-1">
              <Activity className="w-3.5 h-3.5 text-[#FF4B3E]" />
              SNAPSHOT TIMELINE
            </div>
            <p>Historical Reference Data: 31 May 2020 • 23:59 GMT</p>
            <p>Built as a frontend & data visualization evaluation project.</p>
          </div>

          {/* Disclaimer Col */}
          <div className="text-xs text-gray-400 font-mono space-y-1">
            <div className="flex items-center gap-1.5 text-white font-bold mb-1">
              <Shield className="w-3.5 h-3.5 text-[#5B8CFF]" />
              DISCLAIMER & METHODOLOGY
            </div>
            <p>
              Data presented is sourced from the historical 31.05.2020 reference snapshot for data visualization research.
            </p>
            <p className="text-gray-500">
              Not affiliated with official public health authorities or WHO.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 font-mono gap-3">
          <span>© 2020–2026 COVID–19 Global Data Dashboard</span>
          <span className="text-gray-400">Minimal Swiss Typography & Responsive Editorial Layout</span>
        </div>
      </div>
    </footer>
  );
};
