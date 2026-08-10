import React, { useState, useMemo } from 'react';
import { Header } from '../components/Header';
import { GlobalStats } from '../components/GlobalStats';
import { KeyInsights } from '../components/KeyInsights';
import { SearchAndFilterBar } from '../components/SearchAndFilterBar';
import { CountryCases } from '../components/CountryCases';
import { GrowthChart } from '../components/GrowthChart';
import { CountrySpread } from '../components/CountrySpread';
import { Fatalities } from '../components/Fatalities';
import { Recoveries } from '../components/Recoveries';
import { TrendChart } from '../components/TrendChart';
import { DailyGrowthChart } from '../components/DailyGrowthChart';
import { CountryDrawer } from '../components/CountryDrawer';
import { Footer } from '../components/Footer';
import { COUNTRIES_DATA, GLOBAL_TOTALS } from '../data/covidData';
import type { CountryData, SortOption } from '../types/covid';

export const Dashboard: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState<CountryData | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<SortOption>('all');

  // Filter and sort country list based on search and sort selection
  const filteredCountries = useMemo(() => {
    let result = [...COUNTRIES_DATA];

    if (searchTerm.trim() !== '') {
      const term = searchTerm.toLowerCase().trim();
      result = result.filter(
        (c) => c.name.toLowerCase().includes(term) || c.code.toLowerCase().includes(term)
      );
    }

    if (activeFilter === 'highest-cases') {
      result.sort((a, b) => b.totalCases - a.totalCases);
    } else if (activeFilter === 'highest-growth') {
      result.sort((a, b) => b.dailyCasesPercent - a.dailyCasesPercent);
    } else if (activeFilter === 'highest-fatality') {
      result.sort((a, b) => b.fatalityRate - a.fatalityRate);
    }

    return result;
  }, [searchTerm, activeFilter]);

  return (
    <div className="min-h-screen bg-[#F5F5F2] text-[#111111] flex flex-col font-sans">
      {/* Top Navigation */}
      <Header />

      {/* Hero Global Snapshot Overview */}
      <GlobalStats />

      {/* Main Content Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        {/* Dynamic Key Insights Panel */}
        <KeyInsights countries={COUNTRIES_DATA} onSelectCountry={setSelectedCountry} />

        {/* Global Search and Filter Bar */}
        <SearchAndFilterBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          totalResults={filteredCountries.length}
        />

        {/* Virus Cases by Country */}
        <CountryCases
          countries={filteredCountries}
          onSelectCountry={setSelectedCountry}
          maxGlobalCases={GLOBAL_TOTALS.totalCases}
          activeFilter={activeFilter}
        />

        {/* Recent Virus Growth by Country */}
        <GrowthChart
          countries={filteredCountries}
          onSelectCountry={setSelectedCountry}
          activeFilter={activeFilter}
        />

        {/* Virus Spread by Country (Population Relative) */}
        <CountrySpread
          countries={filteredCountries}
          onSelectCountry={setSelectedCountry}
          activeFilter={activeFilter}
        />

        {/* Fatalities Section */}
        <Fatalities
          countries={filteredCountries}
          onSelectCountry={setSelectedCountry}
          activeFilter={activeFilter}
        />

        {/* Recoveries & Outcomes Comparison */}
        <Recoveries />

        {/* Global Trend Chart & Daily Growth */}
        <section className="py-8 border-b border-[#D8D8D3] space-y-8">
          <TrendChart />
          <DailyGrowthChart />
        </section>
      </main>

      {/* Interactive Country Drawer */}
      <CountryDrawer country={selectedCountry} onClose={() => setSelectedCountry(null)} />

      {/* Editorial Footer */}
      <Footer />
    </div>
  );
};
