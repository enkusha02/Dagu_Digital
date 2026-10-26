import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  LogOut, 
  Menu, 
  X, 
  User, 
  ChevronRight,
  ShieldCheck,
  Building2,
  BookOpen
} from 'lucide-react';
import semeraLogo from '../../assets/semera_logo.png';
import DashboardPage from './DashboardPage';
import StaffManagementPage from './StaffManagementPage';

/**
 * DepartmentHeadLayout Component
 * Dedicated portal for Department Head featuring:
 * - Dashboard as Home Page
 * - Staff Management Page (CRUD: Create, Search, Edit, Delete Staff)
 * - Navigation drawer & header with user role indicator
 */
export const DepartmentHeadLayout = ({
  onLogout,
  currentUser = null,
  staffList = [],
  setStaffList,
  currentDepartment = '',
  currentCollege = '',
}) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Trigger to automatically open create staff modal when navigating from dashboard
  const [openCreateOnTabSwitch, setOpenCreateOnTabSwitch] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard (Home)', icon: LayoutDashboard },
    { id: 'staff', label: 'Staff Management', icon: Users },
  ];

  const getPageTitle = () => {
    switch (activeTab) {
      case 'dashboard':
        return 'Department Head Dashboard';
      case 'staff':
        return 'Staff Management Directory';
      default:
        return 'Department Portal';
    }
  };

  const handleNavigateToStaff = () => {
    setActiveTab('staff');
    setIsMobileSidebarOpen(false);
  };

  const handleOpenCreateStaffFromDashboard = () => {
    setActiveTab('staff');
    setIsMobileSidebarOpen(false);
    // Let StaffManagementPage trigger its create modal
    setOpenCreateOnTabSwitch(true);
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
              Digital Dagu • Dept. Head
            </span>
            <span className="text-[10px] text-slate-500 truncate max-w-[170px]">
              {currentDepartment}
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
          {/* Logo & University Header in Sidebar */}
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

          {/* Department Head Role Tag */}
          <div className="px-5 py-3 bg-[#F3F8FC] border-b border-slate-200 text-xs">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-[#1B813E]"></span>
              <span className="font-semibold text-[#063D69]">Role: Department Head</span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium truncate">
              {currentDepartment}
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

        {/* Sidebar Footer: Department Stats & Logout */}
        <div>
          <div className="p-3.5 mx-3 mb-3 rounded-lg bg-slate-50 border border-slate-200 text-[11px] text-slate-500">
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-slate-700">Staff Total:</span>
              <span className="font-bold text-[#0064AC]">{staffList.length}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-700">Active Faculty:</span>
              <span className="font-bold text-[#146330]">
                {staffList.filter((s) => s.status === 'Active').length}
              </span>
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
              <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-[#F3F8FC] text-[#0064AC] border border-[#0064AC]/20">
                {currentDepartment}
              </span>
            </div>
            <p className="text-xs text-slate-500 hidden sm:block">
              Semera University Academic Information Management System
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* User Profile Tag */}
            <div className="flex items-center gap-2.5 pl-3 border-l border-slate-200">
              <div className="w-8 h-8 rounded-full bg-[#EBF5EE] text-[#1B813E] flex items-center justify-center font-bold text-xs border border-[#1B813E]/20">
                <User className="w-4 h-4" />
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-xs font-bold text-[#063D69]">{currentUser?.fullName || 'Department Head'}</p>
                <p className="text-[10px] text-slate-400">{currentDepartment || 'Semera University'}</p>
              </div>
            </div>

            {/* Header Logout Button */}
            <button
              onClick={onLogout}
              title="Logout from portal"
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
            <DashboardPage
              staffList={staffList}
              departmentName={currentDepartment}
              collegeName={currentCollege}
              currentUser={currentUser}
              onNavigateStaff={handleNavigateToStaff}
              onOpenCreateStaff={handleOpenCreateStaffFromDashboard}
            />
          )}

          {activeTab === 'staff' && (
            <StaffManagementPage
              staffList={staffList}
              setStaffList={setStaffList}
              departmentName={currentDepartment}
              collegeName={currentCollege}
            />
          )}
        </main>

        {/* Muted Footer */}
        <footer className="bg-white border-t border-slate-200 py-3.5 px-6 text-center text-xs text-slate-400">
          Semera University — Digital Dagu Academic Information Management System (Department Head Portal)
        </footer>

      </div>

    </div>
  );
};

export default DepartmentHeadLayout;
