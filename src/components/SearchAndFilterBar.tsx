import React from 'react';
import { Search, X, SlidersHorizontal } from 'lucide-react';
import type { SortOption } from '../types/covid';

interface SearchAndFilterBarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  activeFilter: SortOption;
  onFilterChange: (filter: SortOption) => void;
  totalResults: number;
}

export const SearchAndFilterBar: React.FC<SearchAndFilterBarProps> = ({
  searchTerm,
  onSearchChange,
  activeFilter,
  onFilterChange,
  totalResults,
}) => {
  const filterOptions: { id: SortOption; label: string }[] = [
    { id: 'all', label: 'ALL COUNTRIES' },
    { id: 'highest-cases', label: 'HIGHEST CASES' },
    { id: 'highest-growth', label: 'HIGHEST 24H GROWTH' },
    { id: 'highest-fatality', label: 'HIGHEST FATALITY RATE' },
  ];

  return (
    <div className="bg-white border border-[#D8D8D3] p-3 sm:p-4 my-6 rounded-[4px] shadow-xs">
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#777777]">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search country by name or code (e.g. Brazil, US, Spain)..."
            className="w-full pl-9 pr-8 py-2 bg-[#F5F5F2] border border-[#D8D8D3] focus:border-[#111111] text-xs font-sans text-[#111111] placeholder-[#777777] rounded-[2px] transition-colors"
          />
          {searchTerm && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-[#777777] hover:text-[#111111]"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
          <div className="flex items-center gap-1 text-[11px] font-mono text-[#777777] mr-1">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">SORT:</span>
          </div>

          {filterOptions.map((opt) => {
            const isActive = activeFilter === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => onFilterChange(opt.id)}
                className={`px-3 py-1.5 text-[11px] font-mono font-medium rounded-[2px] transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-[#111111] text-white shadow-xs'
                    : 'bg-[#F5F5F2] text-[#111111] hover:bg-[#EFEFEA] border border-[#D8D8D3]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Search results count summary */}
      {searchTerm && (
        <div className="mt-2.5 pt-2 border-t border-[#D8D8D3]/60 flex items-center justify-between text-xs text-[#777777] font-mono">
          <span>
            Showing <strong className="text-[#111111]">{totalResults}</strong> matching result{totalResults !== 1 ? 's' : ''} for "{searchTerm}"
          </span>
          <button
            onClick={() => onSearchChange('')}
            className="text-[#FF4B3E] hover:underline font-semibold text-[11px]"
          >
            Reset Search
          </button>
        </div>
      )}
    </div>
  );
};
