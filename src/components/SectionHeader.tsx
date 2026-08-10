import React from 'react';

interface SectionHeaderProps {
  category?: string;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  category,
  title,
  subtitle,
  children,
}) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-4 border-b border-[#D8D8D3] gap-3">
      <div>
        {category && (
          <span className="text-[10px] font-mono tracking-wider text-[#777777] uppercase block mb-1">
            {category}
          </span>
        )}
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#111111] uppercase font-sans">
          {title}
        </h2>
        {subtitle && (
          <p className="text-xs sm:text-sm text-[#777777] mt-0.5 font-sans">
            {subtitle}
          </p>
        )}
      </div>
      {children && <div className="flex items-center gap-2 self-start sm:self-auto">{children}</div>}
    </div>
  );
};
