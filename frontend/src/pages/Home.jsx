import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Footer from '../components/Footer';

/**
 * Home Page Component
 * Minimal, clean university home page:
 * - Simple Header with Semera University branding and a single Login button
 * - Centered Main section with simple academic icon, heading, short description, and one blue Login button
 * - Clean Footer with Semera University and system name in muted text
 */
export const Home = ({ onNavigateLogin }) => {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-white text-[#263445]">
      {/* Header */}
      <Header onOpenLogin={onNavigateLogin} />

      {/* Main Section */}
      <main className="flex-grow flex items-center justify-center">
        <Hero onOpenLogin={onNavigateLogin} />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
