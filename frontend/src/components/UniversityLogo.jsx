import React from 'react';
import semeraLogo from '../assets/semera_logo.png';

/**
 * UniversityLogo Component
 * Features the official Samara University (Semera University) emblem
 * as provided in the institutional seal.
 */
export const UniversityLogo = ({ size = 'md', showSubtext = true, className = '' }) => {
  const sizeMap = {
    sm: 'w-8 h-8',
    md: 'w-11 h-11',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24',
  };

  const currentSize = sizeMap[size] || sizeMap.md;

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Official Samara University Emblem */}
      <img
        src={semeraLogo}
        alt="Semera University Official Seal"
        className={`${currentSize} object-contain rounded-full drop-shadow-xs border border-slate-200/80`}
      />

      {/* University & System Title */}
      <div className="flex flex-col text-left">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="font-bold text-[#063D69] text-sm sm:text-base tracking-tight leading-tight">
            Semera University
          </span>
          <span className="text-[10px] font-semibold text-[#1B813E] bg-[#EBF5EE] border border-[#1B813E]/20 px-1.5 py-0.5 rounded">
            ሰመራ ዩኒቨርሲቲ
          </span>
        </div>
        {showSubtext && (
          <span className="text-xs text-[#0064AC] font-medium leading-tight hidden sm:block">
            Digital Dagu Academic Information Management System
          </span>
        )}
      </div>
    </div>
  );
};

export default UniversityLogo;
