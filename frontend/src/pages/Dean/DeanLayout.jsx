import React, { useState, useMemo } from 'react';
import { 
  LayoutDashboard, 
  School, 
  BookOpen, 
  Users, 
  Award, 
  GraduationCap, 
  LogOut, 
  Menu, 
  X, 
  User, 
  ChevronRight, 
  ShieldCheck, 
  Search, 
  Building2,
  Mail,
  MapPin
} from 'lucide-react';
import semeraLogo from '../../assets/semera_logo.png';

/**
 * DeanLayout Component
 * Dedicated dashboard layout for College/School Dean:
 * - College Faculty Governance & Department Overview
 * - Departments Directory under this College
 * - Faculty & Academic Staff Directory
 */
export const DeanLayout = ({
  onLogout,
  currentUser,
  colleges = [],
  departments = [],
  accounts = [],
  staffList = [],
}) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [facultySearch, setFacultySearch] = useState('');

  // Determine current college assignment
  const currentCollege = useMemo(() => {
    if (currentUser?.collegeId) {
      return colleges.find((c) => c.id === currentUser.collegeId) || colleges[0] || null;
    }
    return colleges[0] || null;
  }, [colleges, currentUser]);

  // Departments under this Dean's college
  const collegeDepartments = useMemo(() => {
    if (!currentCollege) return [];
    return departments.filter((d) => String(d.collegeId) === String(currentCollege.id));
  }, [departments, currentCollege]);

  // Department Heads under this Dean's college
  const collegeDepartmentHeads = useMemo(() => {
    return accounts.filter(
      (a) =>
        a.role === 'Department Head' &&
        (String(a.collegeId) === String(currentCollege?.id) ||
          collegeDepartments.some((d) => d.id === a.departmentId))
    );
  }, [accounts, currentCollege, collegeDepartments]);

  // Faculty and staff in this college
  const collegeStaff = useMemo(() => {
    return staffList.filter((s) => {
      return !s.departmentId || collegeDepartments.some((d) => d.id === s.departmentId);
    });
  }, [staffList, collegeDepartments]);

  const filteredFaculty = useMemo(() => {
    const q = facultySearch.toLowerCase().trim();
    if (!q) return collegeStaff;
    return collegeStaff.filter(
      (s) =>
        s.fullName?.toLowerCase().includes(q) ||
        s.staffId?.toLowerCase().includes(q) ||
        s.rank?.toLowerCase().includes(q) ||
        s.specialization?.toLowerCase().includes(q)
    );
  }, [collegeStaff, facultySearch]);

  const menuItems = [
    { id: 'dashboard', label: 'College Dashboard', icon: LayoutDashboard },
    { id: 'departments', label: 'College Departments', icon: BookOpen },
    { id: 'faculty', label: 'Faculty & Staff Directory', icon: Users },
  ];

  const getPageTitle = () => {
    switch (activeTab) {
      case 'dashboard':
        return 'College Dean Dashboard';
      case 'departments':
        return 'Departments in College';
      case 'faculty':
        return 'College Faculty & Staff Directory';
      default:
        return 'College Dean Portal';
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F8FC] flex flex-col md:flex-row">
      
      {/* Mobile Header Bar */}
      <div className="md:hidden bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-2.5">
          <img
            src={semeraLogo}
            alt="Semera University"
            className="w-8 h-8 object-contain rounded-full border border-slate-200"
          />
          <div className="flex flex-col">
            <span className="font-bold text-[#063D69] text-xs leading-tight">
              Digital Dagu • College Dean
            </span>
            <span className="text-[10px] text-slate-500 truncate max-w-[170px]">
              {currentCollege?.name}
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

          {/* Dean Status Tag */}
          <div className="px-5 py-3 bg-[#F3F8FC] border-b border-slate-200 text-xs">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-[#1B813E]"></span>
              <span className="font-semibold text-[#063D69]">Role: College/School Dean</span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium truncate">
              {currentCollege?.name || 'No College Assigned'}
            </p>
          </div>

          {/* Navigation Menu */}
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

        {/* Sidebar Footer */}
        <div>
          <div className="p-3.5 mx-3 mb-3 rounded-lg bg-slate-50 border border-slate-200 text-[11px] text-slate-500">
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-slate-700">Departments:</span>
              <span className="font-bold text-[#0064AC]">{collegeDepartments.length}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-700">Faculty Total:</span>
              <span className="font-bold text-[#146330]">{collegeStaff.length}</span>
            </div>
          </div>

          <div className="p-3 border-t border-slate-200">
            <button
              onClick={onLogout}
              className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-slate-600 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4 text-slate-400" />
              <span>Logout</span>
            </button>
          </div>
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
            <div className="flex items-center gap-2">
              <h1 className="text-lg sm:text-xl font-bold text-[#063D69] tracking-tight">
                {getPageTitle()}
              </h1>
              {currentCollege && (
                <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-[#EBF5EE] text-[#146330] border border-[#1B813E]/30">
                  {currentCollege.name}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 hidden sm:block">
              Semera University Academic Information Management System
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2.5 pl-3 border-l border-slate-200">
              <div className="w-8 h-8 rounded-full bg-[#EBF5EE] text-[#1B813E] flex items-center justify-center font-bold text-xs border border-[#1B813E]/20">
                <User className="w-4 h-4" />
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-xs font-bold text-[#063D69]">{currentUser?.fullName || 'College Dean'}</p>
                <p className="text-[10px] text-slate-400 truncate max-w-[160px]">{currentCollege?.name || 'Semera University'}</p>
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
                      <span>Semera University • Dean Office</span>
                    </div>
                    <h2 className="text-2xl font-extrabold text-[#063D69] tracking-tight">
                      {currentCollege?.name || 'College Dean Portal'}
                    </h2>
                    <p className="text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
                      {currentCollege?.description || (currentCollege ? 'Faculty governance and departmental administration portal.' : 'No college registered or assigned in local storage yet. Add colleges in the AVP portal.')}
                    </p>
                  </div>

                  {currentCollege && (
                    <div className="px-3.5 py-1.5 rounded-md bg-[#F3F8FC] border border-slate-200 text-xs font-mono text-[#0064AC] whitespace-nowrap">
                      College ID: {currentCollege.id}
                    </div>
                  )}
                </div>
              </div>

              {/* 3 Metric Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Academic Departments
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
                      <BookOpen className="w-5 h-5" />
                    </div>
                  </div>
                  <span className="text-3xl font-extrabold text-[#063D69]">
                    {collegeDepartments.length}
                  </span>
                  <p className="text-[11px] text-slate-500 mt-2">
                    Disciplines in this college
                  </p>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Department Heads
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-[#F3F8FC] text-[#0064AC] flex items-center justify-center">
                      <User className="w-5 h-5" />
                    </div>
                  </div>
                  <span className="text-3xl font-extrabold text-[#063D69]">
                    {collegeDepartmentHeads.length}
                  </span>
                  <p className="text-[11px] text-slate-500 mt-2">
                    Appointed departmental leaders
                  </p>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Faculty & Staff
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-[#EBF5EE] text-[#1B813E] flex items-center justify-center">
                      <Users className="w-5 h-5" />
                    </div>
                  </div>
                  <span className="text-3xl font-extrabold text-[#146330]">
                    {collegeStaff.length}
                  </span>
                  <p className="text-[11px] text-slate-500 mt-2">
                    Active academic & lab staff
                  </p>
                </div>
              </div>

              {/* Departments Table */}
              <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
                <div className="p-5 border-b border-slate-200 flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-bold text-[#063D69]">
                      Departments under {currentCollege?.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Overview of academic units under faculty governance
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab('departments')}
                    className="text-xs font-semibold text-[#0064AC] hover:underline cursor-pointer"
                  >
                    View All →
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="bg-[#F3F8FC] border-b border-slate-200 text-[#063D69] font-bold">
                        <th className="py-3 px-5">Department Name</th>
                        <th className="py-3 px-4">Department Description</th>
                        <th className="py-3 px-5 text-right">Appointed Leadership</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {collegeDepartments.length > 0 ? (
                        collegeDepartments.map((dept) => {
                          const head = collegeDepartmentHeads.find((h) => h.departmentId === dept.id);
                          return (
                            <tr key={dept.id} className="hover:bg-slate-50 transition-colors">
                              <td className="py-3.5 px-5">
                                <div className="flex items-center gap-2.5">
                                  <div className="w-8 h-8 rounded-md bg-amber-50 text-amber-700 flex items-center justify-center flex-shrink-0">
                                    <BookOpen className="w-4 h-4" />
                                  </div>
                                  <span className="font-bold text-[#063D69] text-sm">
                                    {dept.name}
                                  </span>
                                </div>
                              </td>
                              <td className="py-3.5 px-4 text-slate-600 max-w-md">
                                {dept.description || 'Undergraduate and postgraduate academic unit.'}
                              </td>
                              <td className="py-3.5 px-5 text-right">
                                {head ? (
                                  <span className="font-semibold text-slate-800">
                                    {head.fullName}
                                  </span>
                                ) : (
                                  <span className="text-slate-400 italic text-[11px]">
                                    Assigned by Academic VP
                                  </span>
                                )}
                              </td>
                            </tr>
                          );
                        })
                      ) : (
                        <tr>
                          <td colSpan={3} className="py-6 text-center text-slate-400">
                            No departments currently assigned under this college.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {activeTab === 'departments' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {collegeDepartments.map((dept) => (
                  <div key={dept.id} className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
                    <div className="flex items-start gap-3 pb-3 border-b border-slate-100">
                      <div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center flex-shrink-0">
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-[#063D69]">{dept.name}</h4>
                        <p className="text-xs text-slate-500 mt-1">{dept.description}</p>
                      </div>
                    </div>
                    <div className="mt-3 text-xs text-slate-600 flex items-center justify-between">
                      <span className="text-slate-400">Department ID: {dept.id}</span>
                      <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-medium">
                        Active Academic Term
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'faculty' && (
            <div className="space-y-4">
              <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs flex items-center justify-between">
                <div className="max-w-md w-full relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={facultySearch}
                    onChange={(e) => setFacultySearch(e.target.value)}
                    placeholder="Search faculty by name, ID, rank, or specialization..."
                    className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-md text-[#1C2B39] focus:outline-hidden focus:border-[#0064AC]"
                  />
                </div>
                <span className="text-xs text-slate-500">
                  Total Faculty: <strong>{filteredFaculty.length}</strong>
                </span>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="bg-[#F3F8FC] border-b border-slate-200 text-[#063D69] font-bold">
                        <th className="py-3 px-5">Faculty Member</th>
                        <th className="py-3 px-4">Rank & Degree</th>
                        <th className="py-3 px-4">Specialization</th>
                        <th className="py-3 px-4">Contact</th>
                        <th className="py-3 px-5 text-right">Duty Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredFaculty.map((staff) => (
                        <tr key={staff.id} className="hover:bg-slate-50 transition-colors">
                          <td className="py-3.5 px-5">
                            <p className="font-bold text-[#063D69]">{staff.fullName}</p>
                            <p className="text-[11px] font-mono text-slate-400">{staff.staffId}</p>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-semibold text-[11px] block w-fit mb-0.5">
                              {staff.rank}
                            </span>
                            <span className="text-[11px] text-slate-600">{staff.qualification}</span>
                          </td>
                          <td className="py-3.5 px-4 text-slate-600">
                            {staff.specialization || 'General Studies'}
                          </td>
                          <td className="py-3.5 px-4 text-slate-600">
                            <p>{staff.email}</p>
                            <p className="text-[11px] text-slate-400">{staff.office || 'Campus Office'}</p>
                          </td>
                          <td className="py-3.5 px-5 text-right">
                            <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                              staff.status === 'Active'
                                ? 'bg-[#EBF5EE] text-[#146330] border border-[#1B813E]/30'
                                : 'bg-amber-50 text-amber-800 border border-amber-200'
                            }`}>
                              {staff.status}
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
        </main>

        <footer className="bg-white border-t border-slate-200 py-3.5 px-6 text-center text-xs text-slate-400">
          Semera University — Digital Dagu Academic Information Management System (College Dean Portal)
        </footer>
      </div>

    </div>
  );
};

export default DeanLayout;
