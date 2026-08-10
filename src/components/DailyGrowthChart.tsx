import React, { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { GLOBAL_TREND_DATA } from '../data/covidData';
import { SectionHeader } from './SectionHeader';
import type { TrendMetric } from '../types/covid';

export const DailyGrowthChart: React.FC = () => {
  const [metric, setMetric] = useState<TrendMetric>('daily');

  const config = {
    daily: {
      title: 'DAILY NEW CASES',
      key: 'dailyCases',
      color: '#FF4B3E',
      label: 'New Cases',
    },
    total: {
      title: 'CUMULATIVE TOTAL CASES',
      key: 'totalCases',
      color: '#202020',
      label: 'Total Cases',
    },
    fatalities: {
      title: 'DAILY MORTALITY SNAPSHOT',
      key: 'fatalities',
      color: '#111111',
      label: 'Fatalities',
    },
  }[metric];

  return (
    <div className="bg-white border border-[#D8D8D3] p-4 sm:p-6 rounded-[4px] mt-6">
      <SectionHeader
        category="DAILY EPIDEMIOLOGICAL METRICS"
        title={config.title}
        subtitle="Bar representation of daily metric shifts and daily surge volume"
      >
        <div className="flex items-center bg-[#EFEFEA] p-0.5 rounded-[3px] border border-[#D8D8D3]">
          {(['daily', 'total', 'fatalities'] as TrendMetric[]).map((m) => (
            <button
              key={m}
              onClick={() => setMetric(m)}
              className={`px-3 py-1 text-[11px] font-mono font-semibold rounded-[2px] uppercase transition-all ${
                metric === m
                  ? 'bg-[#111111] text-white shadow-xs'
                  : 'text-[#777777] hover:text-[#111111]'
              }`}
            >
              {m === 'daily' ? 'NEW CASES' : m === 'total' ? 'TOTAL CASES' : 'FATALITIES'}
            </button>
          ))}
        </div>
      </SectionHeader>

      <div className="h-[240px] sm:h-[280px] w-full pt-4">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={GLOBAL_TREND_DATA} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#D8D8D3" opacity={0.6} />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 11, fontFamily: 'JetBrains Mono', fill: '#777777' }}
              tickLine={false}
              axisLine={{ stroke: '#D8D8D3' }}
            />
            <YAxis
              tick={{ fontSize: 11, fontFamily: 'JetBrains Mono', fill: '#777777' }}
              tickFormatter={(val) =>
                val >= 1000000
                  ? `${(val / 1000000).toFixed(1)}M`
                  : val >= 1000
                  ? `${(val / 1000).toFixed(0)}k`
                  : `${val}`
              }
              tickLine={false}
              axisLine={{ stroke: '#D8D8D3' }}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload;
                  const value = data[config.key];
                  return (
                    <div className="bg-[#111111] text-white p-3 rounded-[4px] border border-[#202020] shadow-xl text-xs font-mono">
                      <div className="font-bold text-gray-300 border-b border-gray-800 pb-1 mb-1">
                        {data.fullDate}
                      </div>
                      <div className="text-sm">
                        <span className="text-gray-400">{config.label}:</span>{' '}
                        <strong className="text-white font-bold" style={{ color: config.color }}>
                          {value.toLocaleString()}
                        </strong>
                      </div>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar dataKey={config.key} fill={config.color} radius={[2, 2, 0, 0]} barSize={14} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
