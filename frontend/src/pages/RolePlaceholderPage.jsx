import React from 'react';
import { ArrowLeft, Construction, LogIn, ShieldAlert } from 'lucide-react';
import semeraLogo from '../assets/semera_logo.png';

/**
 * RolePlaceholderPage Component
 * Displays a clean, professional placeholder for additional future roles,
 * with quick shortcuts to the 4 active academic portals.
 */
export const RolePlaceholderPage = ({
  role,
  onSwitchToAVP,
  onSwitchToAPO,
  onSwitchToDean,
  onSwitchToDeptHead,
  onReturnToLogin,
}) => {
  return (
    <div className="min-h-screen bg-[#F3F8FC] flex flex-col justify-between py-10 px-4 sm:px-6">
      
      {/* Top Header */}
      <div className="max-w-2xl mx-auto w-full flex items-center justify-between">
        <button
          onClick={onReturnToLogin}
          className="text-xs text-[#0064AC] hover:underline font-semibold flex items-center gap-1 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Login
        </button>

        <span className="text-xs text-slate-500 font-medium">
          Semera University • Digital Dagu
        </span>
      </div>

      {/* Main Card */}
      <main className="my-auto py-8 max-w-lg w-full mx-auto">
        <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm text-center relative overflow-hidden">
          
          <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#0064AC] via-[#F5B025] to-[#1B813E]" />

          {/* Logo */}
          <div className="flex justify-center mb-4">
            <img
              src={semeraLogo}
              alt="Semera University"
              className="w-16 h-16 object-contain rounded-full border border-slate-200"
            />
          </div>

          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200 mb-3">
            {role || 'Academic Role'} Portal
          </span>

          <h2 className="text-xl font-bold text-[#063D69] tracking-tight mb-2">
            Institutional Portal Hub
          </h2>

          <p className="text-sm text-slate-600 leading-relaxed mb-6">
            All 4 core institutional roles are fully functional and connected to browser localStorage. Select a portal below to enter:
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2">
            <button
              onClick={onSwitchToAVP}
              className="w-full sm:w-auto px-3 py-2 rounded-md bg-[#0064AC] hover:bg-[#063D69] text-white text-xs font-semibold transition-colors duration-150 cursor-pointer shadow-xs"
            >
              Academic Vice President
            </button>
            <button
              onClick={onSwitchToAPO}
              className="w-full sm:w-auto px-3 py-2 rounded-md bg-[#1B813E] hover:bg-[#146330] text-white text-xs font-semibold transition-colors duration-150 cursor-pointer shadow-xs"
            >
              System Administrator
            </button>
            <button
              onClick={onSwitchToDean}
              className="w-full sm:w-auto px-3 py-2 rounded-md bg-[#063D69] hover:bg-[#0064AC] text-white text-xs font-semibold transition-colors duration-150 cursor-pointer shadow-xs"
            >
              College Dean
            </button>
            <button
              onClick={onSwitchToDeptHead}
              className="w-full sm:w-auto px-3 py-2 rounded-md bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold transition-colors duration-150 cursor-pointer shadow-xs"
            >
              Department Head
            </button>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100">
            <button
              onClick={onReturnToLogin}
              className="text-xs text-slate-500 hover:text-slate-800 font-medium cursor-pointer"
            >
              Return to Login Page
            </button>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="text-center text-xs text-slate-400">
        Semera University (ሰመራ ዩኒቨርሲቲ) — Digital Dagu Academic Information Management System
      </footer>

    </div>
  );
};

export default RolePlaceholderPage;
