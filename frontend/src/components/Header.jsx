import React from 'react';
import UniversityLogo from './UniversityLogo';

/**
 * Header Component
 * Clean university header using official Samara University blue and green colors.
 * Displays the official logo, system name, and single Login button.
 */
export const Header = ({ onOpenLogin }) => {
  return (
    <header className="w-full bg-white border-b border-slate-200 sticky top-0 z-30">
      {/* Subtle Institutional Color Top Accent Line: Blue, Gold, Green from logo */}
      <div className="h-1 w-full bg-gradient-to-r from-[#0064AC] via-[#F5B025] to-[#1B813E]" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Left: Semera University official logo & System title */}
        <div className="flex items-center gap-3">
          <UniversityLogo size="md" />
        </div>

        {/* Right: Single Login button in official SU Blue */}
        <div>
          <button
            id="header-login-btn"
            onClick={onOpenLogin}
            className="px-4 sm:px-5 py-2 rounded-md bg-[#0064AC] hover:bg-[#063D69] text-white text-sm font-semibold transition-colors duration-150 cursor-pointer shadow-xs focus:outline-hidden focus:ring-2 focus:ring-[#0064AC] focus:ring-offset-2"
          >
            Login
          </button>
        </div>

      </div>
    </header>
  );
};

export default Header;
