import React, { useState, useMemo } from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  School, 
  Award, 
  CheckCircle2, 
  Clock, 
  FileCheck, 
  Search, 
  LogOut, 
  Menu, 
  X, 
  User, 
  ChevronRight, 
  ShieldCheck, 
  GraduationCap 
} from 'lucide-react';
import semeraLogo from '../../assets/semera_logo.png';

/**
 * ProgramOfficerLayout Component
 * Dedicated portal for Academic Program Officer (APO):
 * - Program Curriculum & Quality Assurance Overview
 * - Academic Departments & Programs Catalog
 * - Curriculum Review & Accreditation Tracking
 */
export const ProgramOfficerLayout = ({
  onLogout,
  colleges = [],
  departments = [],
  accounts = [],
}) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterLevel, setFilterLevel] = useState('All');

  // Academic programs generated dynamically from stored departments
  const academicPrograms = useMemo(() => {
    return departments.flatMap((dept) => [
      {
        id: `prog_bsc_${dept.id}`,
        name: `Bachelor of Science in ${dept.name.replace('Department of ', '')}`,
        department: dept.name,
        college: dept.collegeName,
        level: 'Undergraduate (BSc)',
        duration: '4 Years',
        creditHours: 148,
        status: 'Accredited',
        lastAudit: '2025/2026',
      },
      {
        id: `prog_msc_${dept.id}`,
        name: `Master of Science in ${dept.name.replace('Department of ', '')}`,
        department: dept.name,
        college: dept.collegeName,
        level: 'Postgraduate (MSc)',
        duration: '2 Years',
        creditHours: 64,
        status: 'Accredited',
        lastAudit: '2025/2026',
      },
    ]);
  }, [departments]);

  const filteredPrograms = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return academicPrograms.filter((p) => {
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.department.toLowerCase().includes(q) ||
        p.college.toLowerCase().includes(q);
      const matchesLevel = filterLevel === 'All' || p.level.includes(filterLevel);
      return matchesSearch && matchesLevel;
    });
  }, [academicPrograms, searchQuery, filterLevel]);

  const menuItems = [
    { id: 'dashboard', label: 'Program Dashboard', icon: LayoutDashboard },
    { id: 'programs', label: 'Academic Programs Catalog', icon: GraduationCap },
    { id: 'colleges', label: 'Faculties & Departments', icon: School },
  ];

  const getPageTitle = () => {
    switch (activeTab) {
      case 'dashboard':
        return 'Academic Program Officer Dashboard';
      case 'programs':
        return 'Academic Degree Programs & Curriculum Directory';
      case 'colleges':
        return 'University Colleges & Departments Overview';
      default:
        return 'Academic Programs Portal';
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F8FC] flex flex-col md:flex-row">
      
      {/* Mobile Header */}
      <div className="md:hidden bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-2.5">
          <img
            src={semeraLogo}
            alt="Semera University"
            className="w-8 h-8 object-contain rounded-full border border-slate-200"
          />
          <div className="flex flex-col">
            <span className="font-bold text-[#063D69] text-xs leading-tight">
              Digital Dagu • Program Officer
            </span>
            <span className="text-[10px] text-slate-500">
              Office of Academic Programs
            </span>
          </div>
        </div>
        <button
          onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
          className="p-1.5 rounded-md text-slate-600 hover:bg-slate-100 cursor-pointer"
        >
          {isMobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside
        className={`fixed md:sticky top-0 inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 flex flex-col justify-between transition-transform duration-200 md:translate-x-0 ${
          isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } h-screen`}
      >
        <div>
          {/* Logo & Header */}
          <div className="p-5 border-b border-slate-200 flex items-center gap-3">
            <img
              src={semeraLogo}
              alt="Semera University Seal"
              className="w-10 h-10 object-contain rounded-full border border-slate-200 flex-shrink-0"
            />
            <div className="flex flex-col text-left overflow-hidden">
              <span className="font-bold text-[#063D69] text-sm tracking-tight truncate">
                Semera University
              </span>
              <span className="text-[11px] text-[#0064AC] font-medium truncate">
                Digital Dagu AIMS
              </span>
            </div>
          </div>

          {/* Role Status Tag */}
          <div className="px-5 py-3 bg-[#F3F8FC] border-b border-slate-200 text-xs">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-[#1B813E]"></span>
              <span className="font-semibold text-[#063D69]">Role: Academic Program Officer</span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium truncate">
              Curriculum & Academic Standards
            </p>
          </div>

          {/* Navigation Menu Items */}
          <nav className="p-3 space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsMobileSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#0064AC] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#0064AC] hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  {isActive && <ChevronRight className="w-3.5 h-3.5" />}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer: Logout */}
        <div className="p-3 border-t border-slate-200">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-slate-600 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4 text-slate-400" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Backdrop for Mobile Sidebar */}
      {isMobileSidebarOpen && (
        <div
          onClick={() => setIsMobileSidebarOpen(false)}
          className="fixed inset-0 bg-slate-900/40 z-40 md:hidden"
        />
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen">
        
        {/* Top Header */}
        <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-20">
          <div>
            <h1 className="text-lg sm:text-xl font-bold text-[#063D69] tracking-tight">
              {getPageTitle()}
            </h1>
            <p className="text-xs text-slate-500 hidden sm:block">
              Semera University • Office of the Academic Program Officer
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2.5 pl-3 border-l border-slate-200">
              <div className="w-8 h-8 rounded-full bg-[#EBF5EE] text-[#1B813E] flex items-center justify-center font-bold text-xs border border-[#1B813E]/20">
                <User className="w-4 h-4" />
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-xs font-bold text-[#063D69]">Academic Program Officer</p>
                <p className="text-[10px] text-slate-400">Quality Assurance & Curriculum</p>
              </div>
            </div>

            <button
              onClick={onLogout}
              className="text-xs font-semibold px-3 py-1.5 rounded border border-slate-200 hover:border-red-300 text-slate-600 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </header>

        {/* Tab Content */}
        <main className="p-4 sm:p-6 lg:p-8 flex-1">
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              
              {/* Welcome Banner */}
              <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-xs relative overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#0064AC] via-[#F5B025] to-[#1B813E]" />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EBF5EE] border border-[#1B813E]/30 text-[11px] font-semibold text-[#146330] mb-2">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Academic Standards & Curriculum Oversight</span>
                    </div>
                    <h2 className="text-2xl font-extrabold text-[#063D69] tracking-tight">
                      Academic Programs Dashboard
                    </h2>
                    <p className="text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
                      Monitoring degree program accreditations, curriculum compliance, and academic unit structure across Semera University.
                    </p>
                  </div>

                  <button
                    onClick={() => setActiveTab('programs')}
                    className="px-4 py-2.5 rounded-lg bg-[#0064AC] hover:bg-[#063D69] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer shadow-xs whitespace-nowrap"
                  >
                    View All Degree Programs
                  </button>
                </div>
              </div>

              {/* 4 Overview Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Active Programs
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-[#F3F8FC] text-[#0064AC] flex items-center justify-center">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                  </div>
                  <span className="text-3xl font-extrabold text-[#063D69]">
                    {academicPrograms.length}
                  </span>
                  <p className="text-[11px] text-slate-500 mt-2">
                    BSc & MSc Curriculum Tracks
                  </p>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Academic Colleges
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-[#EBF5EE] text-[#1B813E] flex items-center justify-center">
                      <School className="w-5 h-5" />
                    </div>
                  </div>
                  <span className="text-3xl font-extrabold text-[#063D69]">
                    {colleges.length}
                  </span>
                  <p className="text-[11px] text-slate-500 mt-2">
                    Active Faculties & Schools
                  </p>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Departments
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
                      <BookOpen className="w-5 h-5" />
                    </div>
                  </div>
                  <span className="text-3xl font-extrabold text-[#063D69]">
                    {departments.length}
                  </span>
                  <p className="text-[11px] text-slate-500 mt-2">
                    Accredited Academic Units
                  </p>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Accreditation Rate
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-[#EBF5EE] text-[#146330] flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                  </div>
                  <span className="text-3xl font-extrabold text-[#146330]">
                    {departments.length > 0 ? '100%' : '0%'}
                  </span>
                  <p className="text-[11px] text-slate-500 mt-2">
                    {departments.length > 0 ? 'MoE Standards Compliant' : 'No departments registered'}
                  </p>
                </div>
              </div>

              {/* Programs Table Preview */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
                <div className="p-5 border-b border-slate-200 flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold text-[#063D69]">
                      Accredited Degree Programs
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Curriculum programs registered under active departments
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab('programs')}
                    className="text-xs font-semibold text-[#0064AC] hover:underline cursor-pointer"
                  >
                    View All →
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="bg-[#F3F8FC] border-b border-slate-200 text-[#063D69] font-bold">
                        <th className="py-3 px-5">Program Title</th>
                        <th className="py-3 px-4">Level</th>
                        <th className="py-3 px-4">Department & College</th>
                        <th className="py-3 px-4">Credit Hours</th>
                        <th className="py-3 px-5 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {academicPrograms.length > 0 ? (
                        academicPrograms.slice(0, 6).map((prog) => (
                          <tr key={prog.id} className="hover:bg-slate-50 transition-colors">
                            <td className="py-3 px-5 font-bold text-[#063D69]">
                              {prog.name}
                            </td>
                            <td className="py-3 px-4">
                              <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-semibold text-[11px]">
                                {prog.level}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-slate-600">
                              <p className="font-semibold">{prog.department}</p>
                              <p className="text-[11px] text-slate-400">{prog.college}</p>
                            </td>
                            <td className="py-3 px-4 font-mono text-slate-700">
                              {prog.creditHours} ECTS / Cr
                            </td>
                            <td className="py-3 px-5 text-right">
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#EBF5EE] text-[#146330] border border-[#1B813E]/30">
                                <CheckCircle2 className="w-3 h-3" />
                                {prog.status}
                              </span>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} className="py-8 text-center text-slate-400">
                            No degree programs registered in local storage yet. Create departments in the AVP portal to populate programs.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {activeTab === 'programs' && (
            <div className="space-y-4">
              <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex-1 max-w-md relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search degree program, department, or college..."
                    className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-md text-[#1C2B39] focus:outline-hidden focus:border-[#0064AC]"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500 font-medium">Degree Level:</span>
                  <select
                    value={filterLevel}
                    onChange={(e) => setFilterLevel(e.target.value)}
                    className="px-3 py-2 text-xs bg-white border border-slate-300 rounded-md text-[#1C2B39] focus:outline-hidden focus:border-[#0064AC]"
                  >
                    <option value="All">All Levels</option>
                    <option value="Undergraduate">Undergraduate (BSc)</option>
                    <option value="Postgraduate">Postgraduate (MSc)</option>
                  </select>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
                <div className="p-4 border-b border-slate-200 flex items-center justify-between text-xs text-slate-500">
                  <span>Showing {filteredPrograms.length} of {academicPrograms.length} degree programs</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="bg-[#F3F8FC] border-b border-slate-200 text-[#063D69] font-bold">
                        <th className="py-3 px-5">Degree Program</th>
                        <th className="py-3 px-4">Level & Duration</th>
                        <th className="py-3 px-4">Department & College</th>
                        <th className="py-3 px-4">Curriculum ECTS</th>
                        <th className="py-3 px-5 text-right">Accreditation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredPrograms.map((prog) => (
                        <tr key={prog.id} className="hover:bg-slate-50 transition-colors">
                          <td className="py-3.5 px-5 font-bold text-[#063D69]">
                            {prog.name}
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-semibold text-[11px] block w-fit mb-0.5">
                              {prog.level}
                            </span>
                            <span className="text-[10px] text-slate-400">{prog.duration}</span>
                          </td>
                          <td className="py-3.5 px-4 text-slate-600">
                            <p className="font-semibold text-slate-800">{prog.department}</p>
                            <p className="text-[11px] text-slate-400">{prog.college}</p>
                          </td>
                          <td className="py-3.5 px-4 font-mono text-slate-700">
                            {prog.creditHours} Credits
                          </td>
                          <td className="py-3.5 px-5 text-right">
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#EBF5EE] text-[#146330] border border-[#1B813E]/30">
                              <CheckCircle2 className="w-3 h-3" />
                              {prog.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'colleges' && (
            <div className="space-y-6">
              {colleges.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {colleges.map((col) => {
                    const deptsInCollege = departments.filter((d) => String(d.collegeId) === String(col.id));
                    return (
                      <div key={col.id} className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
                        <div className="flex items-start gap-3 mb-3 pb-3 border-b border-slate-100">
                          <div className="w-9 h-9 rounded-lg bg-[#EBF5EE] text-[#1B813E] flex items-center justify-center flex-shrink-0">
                            <School className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="font-bold text-sm text-[#063D69]">{col.name}</h4>
                            <p className="text-xs text-slate-500 mt-0.5">{col.description}</p>
                          </div>
                        </div>

                        <div>
                          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2">
                            Academic Departments ({deptsInCollege.length}):
                          </span>
                          <div className="space-y-1.5">
                            {deptsInCollege.map((d) => (
                              <div key={d.id} className="p-2.5 rounded bg-slate-50 text-xs flex items-center justify-between">
                                <span className="font-semibold text-slate-800">{d.name}</span>
                                <span className="text-[10px] px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-600 font-mono">
                                  2 Programs
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-400 text-sm">
                  No colleges or faculties registered yet in local storage. Create colleges in the Academic Vice President portal.
                </div>
              )}
            </div>
          )}
        </main>

        <footer className="bg-white border-t border-slate-200 py-3.5 px-6 text-center text-xs text-slate-400">
          Semera University — Digital Dagu Academic Information Management System (Program Officer Portal)
        </footer>
      </div>

    </div>
  );
};

export default ProgramOfficerLayout;
