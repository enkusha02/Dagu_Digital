import React, { useState } from 'react';
import { Eye, EyeOff, ChevronDown, AlertCircle, ArrowRight } from 'lucide-react';
import semeraLogo from '../assets/semera_logo.png';
import { DEMO_CREDENTIALS } from '../services/storageService';

/**
 * LoginForm Component with Role Selection
 * 
 * Supports the 4 core institutional roles:
 * 1. Academic Vice President
 * 2. Academic Program Officer
 * 3. College/School Dean
 * 4. Department Head
 */
export const LoginForm = ({ onLoginSuccess, onReturnHome, loginError = '', isLoading = false }) => {
  const [role, setRole] = useState('Academic Vice President');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const ROLES = [
    'Academic Vice President',
    'System Administrator',
    'College/School Dean',
    'Department Head',
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = {};
    if (!role) {
      validationErrors.role = 'Please select an academic role.';
    }
    if (!identifier.trim()) {
      validationErrors.identifier = 'Please enter your institutional email or username.';
    }
    if (!password) {
      validationErrors.password = 'Please enter your password.';
    }

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    if (onLoginSuccess) {
      onLoginSuccess({
        role,
        identifier: identifier.trim(),
        username: identifier.trim(),
        password,
      });
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-xs relative overflow-hidden">
      
      {/* Top Border Accent */}
      <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#0064AC] via-[#F5B025] to-[#1B813E]" />

      {/* Header: Official Logo & Title */}
      <div className="text-center mb-6 pt-1">
        <div className="flex justify-center mb-3">
          <img
            src={semeraLogo}
            alt="Semera University Seal"
            className="w-16 h-16 object-contain rounded-full border border-slate-200 shadow-xs"
          />
        </div>
        <h1 className="text-xl font-bold text-[#063D69] tracking-tight">
          Digital Dagu Academic Management System
        </h1>
        <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500 mt-1">
          <span className="font-semibold text-[#1B813E]">Semera University</span>
          <span>•</span>
          <span>Portal Sign In</span>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        
        {loginError && (
          <div className="p-3 mb-4 rounded-md bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
            <span>{loginError}</span>
          </div>
        )}

        {/* Role Selection Dropdown */}
        <div>
          <label
            htmlFor="role-selector"
            className="block text-xs font-semibold text-[#1C2B39] mb-1.5"
          >
            Select Your Role <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <select
              id="role-selector"
              value={role}
              onChange={(e) => {
                setRole(e.target.value);
                if (errors.role) setErrors({ ...errors, role: null });
              }}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-[#1C2B39] focus:outline-hidden focus:border-[#0064AC] focus:ring-1 focus:ring-[#0064AC] transition-colors appearance-none cursor-pointer"
            >
              {ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400">
              <ChevronDown className="w-4 h-4" />
            </div>
          </div>
          {errors.role && (
            <p className="text-xs text-red-600 mt-1">{errors.role}</p>
          )}
        </div>

        {/* Username or Email */}
        <div>
          <label
            htmlFor="username-or-email"
            className="block text-xs font-semibold text-[#1C2B39] mb-1.5"
          >
            Institutional Email or Username <span className="text-red-500">*</span>
          </label>
          <input
            id="username-or-email"
            type="text"
            value={identifier}
            onChange={(e) => {
              setIdentifier(e.target.value);
              if (errors.identifier) setErrors({ ...errors, identifier: null });
            }}
            placeholder="e.g. avp@semera.edu.et"
            className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-md text-[#1C2B39] placeholder-slate-400 focus:outline-hidden focus:border-[#0064AC] focus:ring-1 focus:ring-[#0064AC] transition-colors ${
              errors.identifier ? 'border-red-400 bg-red-50/30' : 'border-slate-300'
            }`}
          />
          {errors.identifier && (
            <p className="text-xs text-red-600 mt-1">{errors.identifier}</p>
          )}
        </div>

        {/* Password with Show/Hide */}
        <div>
          <label
            htmlFor="user-password"
            className="block text-xs font-semibold text-[#1C2B39] mb-1.5"
          >
            Password <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <input
              id="user-password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors({ ...errors, password: null });
              }}
              placeholder="Enter your password"
              className={`w-full px-3.5 py-2.5 pr-10 text-sm bg-white border rounded-md text-[#1C2B39] placeholder-slate-400 focus:outline-hidden focus:border-[#0064AC] focus:ring-1 focus:ring-[#0064AC] transition-colors ${
                errors.password ? 'border-red-400 bg-red-50/30' : 'border-slate-300'
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.password && (
            <p className="text-xs text-red-600 mt-1">{errors.password}</p>
          )}
        </div>

        {/* Blue Login Button */}
        <button
          id="login-submit-btn"
          type="submit"
          disabled={isLoading}
          className="w-full mt-2 py-2.5 px-4 rounded-md bg-[#0064AC] hover:bg-[#063D69] text-white text-sm font-semibold transition-colors duration-150 cursor-pointer shadow-xs focus:outline-hidden focus:ring-2 focus:ring-[#0064AC] focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <span>{isLoading ? 'Signing In...' : `Sign In as ${role}`}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      {/* Back to Home Link */}
      {onReturnHome && (
        <div className="text-center mt-5 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={onReturnHome}
            className="text-xs text-[#0064AC] hover:underline cursor-pointer font-medium"
          >
            ← Back to University Home
          </button>
        </div>
      )}

    </div>
  );
};

export default LoginForm;
