import React from 'react';
import LoginForm from '../components/LoginForm';

/**
 * Login Page Component
 * Renders the role-enabled LoginForm with public demonstration credentials showcase.
 */
export const Login = ({ onLoginSuccess, onNavigateHome, loginError = '', isLoading = false }) => {
  return (
    <div className="min-h-screen bg-[#F3F8FC] flex flex-col justify-between py-8 px-4 sm:px-6">
      <div className="max-w-md mx-auto w-full pt-2 pb-4">
        <button
          onClick={onNavigateHome}
          className="text-xs text-[#0064AC] hover:underline font-semibold cursor-pointer inline-flex items-center gap-1"
        >
          ← Return to Semera University Home
        </button>
      </div>

      <main className="my-auto py-2 flex justify-center">
        <LoginForm
          onLoginSuccess={onLoginSuccess}
          onReturnHome={onNavigateHome}
          loginError={loginError}
          isLoading={isLoading}
        />
      </main>

      <footer className="text-center py-6 text-xs text-slate-400">
        Semera University (ሰመራ ዩኒቨርሲቲ) — Digital Dagu Academic Information Management System
      </footer>
    </div>
  );
};

export default Login;
