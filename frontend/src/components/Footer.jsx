import React from 'react';

/**
 * Footer Component
 * Minimal university footer using the official brand typography and muted text.
 */
export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-white border-t border-slate-200 py-6 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
        <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-start">
          <p className="text-xs text-slate-500 font-medium">
            Semera University (ሰመራ ዩኒቨርሲቲ) — Digital Dagu Academic Information Management System
          </p>
        </div>
        <p className="text-xs text-slate-400">
          © {currentYear} Semera University. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
