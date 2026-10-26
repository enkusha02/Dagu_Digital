import React from 'react';
import semeraLogo from '../assets/semera_logo.png';

/**
 * Hero / Main Section Component
 * Centered academic layout incorporating the official Semera University logo
 * and color palette (Royal Blue #0064AC, Forest Green #1B813E, Gold #F5B025).
 */
export const Hero = ({ onOpenLogin }) => {
  return (
    <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white flex items-center justify-center min-h-[calc(100vh-10rem)]">
      <div className="max-w-3xl w-full mx-auto text-center">
        
        {/* Subtle Light-Blue Section for Enhanced Focus */}
        <div className="bg-[#F3F8FC] border border-[#DCE8F4] rounded-2xl p-8 sm:p-14 shadow-xs relative overflow-hidden">
          
          {/* Subtle Top Accent Ribbon from Logo Colors */}
          <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#0064AC] via-[#F5B025] to-[#1B813E]" />

          {/* Official University Seal Display */}
          <div className="flex justify-center mb-6">
            <div className="relative p-1.5 bg-white rounded-full border border-slate-200/90 shadow-xs">
              <img
                src={semeraLogo}
                alt="Semera University Official Seal"
                className="w-20 h-20 sm:w-24 sm:h-24 object-contain rounded-full"
              />
            </div>
          </div>

          {/* University Amharic & English Subheading */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold mb-4">
            <span className="text-[#0064AC]">ሰመራ ዩኒቨርሲቲ</span>
            <span className="text-slate-300">•</span>
            <span className="text-[#1B813E]">Samara University</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#063D69] tracking-tight mb-4 font-sans">
            Digital Dagu Academic Information Management System
          </h1>

          {/* Short Description */}
          <p className="text-sm sm:text-base text-[#1C2B39] leading-relaxed max-w-xl mx-auto mb-8 font-normal">
            A digital platform for academic information management at Semera University.
          </p>

          {/* Official Blue Login Button */}
          <div>
            <button
              id="main-login-btn"
              onClick={onOpenLogin}
              className="px-8 py-3.5 rounded-md bg-[#0064AC] hover:bg-[#063D69] text-white text-base font-semibold transition-all duration-150 cursor-pointer shadow-xs focus:outline-hidden focus:ring-2 focus:ring-[#0064AC] focus:ring-offset-2 hover:shadow-md"
            >
              Login to Your Account
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;
