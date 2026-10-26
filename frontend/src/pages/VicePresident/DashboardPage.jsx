import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Building2, 
  BookOpen, 
  ArrowRight, 
  ShieldCheck, 
  Sparkles,
  School,
  GraduationCap
} from 'lucide-react';
import { getDashboardStats } from '../../services/api';

/**
 * DashboardPage Component
 * Main overview page for the Academic Vice President.
 * Fetches real live totals directly from MySQL backend API.
 */
export const DashboardPage = ({
  accountsCount = 0,
  collegesCount = 0,
  departmentsCount = 0,
  onNavigateTab,
}) => {
  const displayAccounts = accountsCount;
  const displayColleges = collegesCount;
  const displayDepartments = departmentsCount;
  return (
    <div className="space-y-6">
      
      {/* Welcome Banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-xs relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#0064AC] via-[#F5B025] to-[#1B813E]" />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EBF5EE] border border-[#1B813E]/30 text-[11px] font-semibold text-[#146330] mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Semera University • Academic Leadership Portal</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#063D69] tracking-tight">
              Welcome, Academic Vice President
            </h1>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
              Manage user accounts, colleges/schools, and academic departments from one place.
            </p>
          </div>

          <div className="px-3.5 py-1.5 rounded-md bg-[#F3F8FC] border border-slate-200 text-xs font-mono text-[#0064AC] whitespace-nowrap">
            Academic Year: 2025/2026
          </div>
        </div>
      </div>

      {/* 3 Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Card 1: Total User Accounts */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs hover:border-[#0064AC]/50 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Total User Accounts
            </span>
            <div className="w-10 h-10 rounded-lg bg-[#F3F8FC] text-[#0064AC] flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-[#063D69]">
              {displayAccounts}
            </span>
            <span className="text-xs text-slate-400 font-medium">active roles</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2">
            System Administrators, Deans & Department Heads
          </p>
        </div>

        {/* Card 2: Total Colleges/Schools */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs hover:border-[#1B813E]/50 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Total Colleges / Schools
            </span>
            <div className="w-10 h-10 rounded-lg bg-[#EBF5EE] text-[#1B813E] flex items-center justify-center">
              <School className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-[#063D69]">
              {displayColleges}
            </span>
            <span className="text-xs text-slate-400 font-medium">faculties</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2">
            Colleges, faculties & academic schools
          </p>
        </div>

        {/* Card 3: Total Departments */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs hover:border-amber-500/50 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Total Departments
            </span>
            <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-[#063D69]">
              {displayDepartments}
            </span>
            <span className="text-xs text-slate-400 font-medium">disciplines</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2">
            Undergraduate & Postgraduate academic units
          </p>
        </div>

      </div>

      {/* Quick-Action Buttons */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
        <h3 className="text-sm font-bold text-[#063D69] uppercase tracking-wider mb-4">
          Quick Actions & Management
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          
          <button
            onClick={() => onNavigateTab('accounts')}
            className="p-4 rounded-lg border border-slate-200 hover:border-[#0064AC] bg-[#F3F8FC] hover:bg-white text-left transition-all duration-150 group cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-8 h-8 rounded-md bg-[#0064AC] text-white flex items-center justify-center mb-3">
                <Users className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-sm text-[#063D69] group-hover:text-[#0064AC]">
                Manage Accounts
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                Create, edit, search, and manage authorized users.
              </p>
            </div>
            <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-[#0064AC]">
              <span>Open Accounts</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>

          <button
            onClick={() => onNavigateTab('colleges')}
            className="p-4 rounded-lg border border-slate-200 hover:border-[#1B813E] bg-[#EBF5EE]/50 hover:bg-white text-left transition-all duration-150 group cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-8 h-8 rounded-md bg-[#1B813E] text-white flex items-center justify-center mb-3">
                <School className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-sm text-[#063D69] group-hover:text-[#1B813E]">
                Manage Colleges/Schools
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                Configure Semera University academic colleges.
              </p>
            </div>
            <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-[#1B813E]">
              <span>Open Colleges</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>

          <button
            onClick={() => onNavigateTab('departments')}
            className="p-4 rounded-lg border border-slate-200 hover:border-amber-600 bg-amber-50/40 hover:bg-white text-left transition-all duration-150 group cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="w-8 h-8 rounded-md bg-amber-600 text-white flex items-center justify-center mb-3">
                <BookOpen className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-sm text-[#063D69] group-hover:text-amber-700">
                Manage Departments
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                Assign departments under respective colleges.
              </p>
            </div>
            <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-amber-700">
              <span>Open Departments</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>

        </div>
      </div>

      {/* Information Notice */}
      <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-500 flex items-center justify-between">
        <span>Digital Dagu Academic Information Management System</span>
        <span className="font-mono text-[11px] text-[#0064AC]">Semera University, Afar</span>
      </div>

    </div>
  );
};

export default DashboardPage;
