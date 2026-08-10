import React from 'react';
import * as Flags from 'country-flag-icons/react/3x2';

interface CountryFlagProps {
  code: string;
  className?: string;
}

export const CountryFlag: React.FC<CountryFlagProps> = ({ code, className = 'w-5 h-3.5 object-cover rounded-[2px] shadow-xs' }) => {
  const upperCode = code ? code.toUpperCase() : 'US';
  
  // Dynamically retrieve flag component from country-flag-icons
  const FlagComponent = (Flags as Record<string, React.ComponentType<{ className?: string }>>)[upperCode];

  if (FlagComponent) {
    return <FlagComponent className={className} />;
  }

  // Fallback fallback text flag if SVG component not found
  return (
    <span className={`inline-flex items-center justify-center bg-[#202020] text-white text-[9px] font-mono font-bold uppercase rounded-[2px] px-1 ${className}`}>
      {upperCode}
    </span>
  );
};
