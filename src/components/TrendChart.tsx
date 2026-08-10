import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { GLOBAL_TREND_DATA } from '../data/covidData';
import { SectionHeader } from './SectionHeader';
import type { TimeRange } from '../types/covid';

export const TrendChart: React.FC = () => {
  const [timeRange, setTimeRange] = useState<TimeRange>('30d');

  // Filter trend data slice based on range selection
  const trendSlice = React.useMemo(() => {
    if (timeRange === '7d') return GLOBAL_TREND_DATA.slice(-7);
    if (timeRange === '14d') return GLOBAL_TREND_DATA.slice(-14);
    return GLOBAL_TREND_DATA;
  }, [timeRange]);

  const latestPoint = trendSlice[trendSlice.length - 1];

  return (
    <div className="bg-white border border-[#D8D8D3] p-4 sm:p-6 rounded-[4px]">
      <SectionHeader
        category="GLOBAL TREND"
        title="TOTAL CONFIRMED CASES TIMELINE"
        subtitle="Historical trajectory of cumulative COVID-19 cases globally"
      >
        <div className="flex items-center bg-[#EFEFEA] p-0.5 rounded-[3px] border border-[#D8D8D3]">
          {(['7d', '14d', '30d'] as TimeRange[]).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-3 py-1 text-[11px] font-mono font-semibold rounded-[2px] uppercase transition-all ${
                timeRange === range
                  ? 'bg-[#111111] text-white shadow-xs'
                  : 'text-[#777777] hover:text-[#111111]'
              }`}
            >
              {range === '7d' ? '7 DAYS' : range === '14d' ? '14 DAYS' : '30 DAYS'}
            </button>
          ))}
        </div>
      </SectionHeader>

      {/* Latest Highlight Banner */}
      <div className="mt-4 mb-2 flex flex-wrap items-center justify-between text-xs font-mono bg-[#F5F5F2] p-2.5 rounded-[3px] border border-[#D8D8D3]/60">
        <div>
          <span className="text-[#777777]">PEAK TOTAL CASES ({latestPoint.date}): </span>
          <strong className="text-[#111111] font-bold text-sm ml-1">
            {latestPoint.totalCases.toLocaleString()}
          </strong>
        </div>
        <div className="text-[#FF4B3E] font-semibold">
          +{latestPoint.dailyCases.toLocaleString()} new cases on {latestPoint.date}
        </div>
      </div>

      {/* Recharts Area Chart */}
      <div className="h-[280px] sm:h-[340px] w-full pt-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={trendSlice} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="totalCasesGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FF4B3E" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#FF4B3E" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#D8D8D3" opacity={0.6} />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 11, fontFamily: 'JetBrains Mono', fill: '#777777' }}
              tickLine={false}
              axisLine={{ stroke: '#D8D8D3' }}
            />
            <YAxis
              tick={{ fontSize: 11, fontFamily: 'JetBrains Mono', fill: '#777777' }}
              tickFormatter={(val) => `${(val / 1000000).toFixed(1)}M`}
              tickLine={false}
              axisLine={{ stroke: '#D8D8D3' }}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload;
                  return (
                    <div className="bg-[#111111] text-white p-3 rounded-[4px] border border-[#202020] shadow-xl text-xs font-mono">
                      <div className="font-bold text-gray-300 border-b border-gray-800 pb-1 mb-1.5">
                        {data.fullDate}
                      </div>
                      <div className="space-y-1">
                        <div>
                          <span className="text-gray-400">Total Cases:</span>{' '}
                          <strong className="text-white text-sm">
                            {data.totalCases.toLocaleString()}
                          </strong>
                        </div>
                        <div>
                          <span className="text-gray-400">24h Growth:</span>{' '}
                          <strong className="text-[#FF4B3E]">
                            +{data.dailyCases.toLocaleString()}
                          </strong>
                        </div>
                        <div>
                          <span className="text-gray-400">Total Recoveries:</span>{' '}
                          <strong className="text-[#38A169]">
                            {data.recoveries.toLocaleString()}
                          </strong>
                        </div>
                      </div>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Area
              type="monotone"
              dataKey="totalCases"
              stroke="#FF4B3E"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#totalCasesGradient)"
              activeDot={{ r: 6, fill: '#FF4B3E', stroke: '#FFFFFF', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
