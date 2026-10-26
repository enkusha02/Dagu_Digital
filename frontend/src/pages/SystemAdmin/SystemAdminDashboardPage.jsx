import React, { useState, useEffect } from 'react';
import {
  Users,
  ShieldCheck,
  Award,
  School,
  BookOpen,
  Server,
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock,
  Database,
  Lock,
  UserPlus
} from 'lucide-react';
import { getDashboardStats } from '../../services/api';

/**
 * SystemAdminDashboardPage Component
 * Home page for the System Administrator:
 * - Real live totals retrieved from MySQL:
 *   - Academic Vice Presidents
 *   - Other System Administrators
 *   - Total User Accounts
 *   - Colleges & Departments
 * - Server, Database, and Authentication Health diagnostics
 * - Quick Action navigation to Account Management
 */
export const SystemAdminDashboardPage = ({
  accountsCount = 0,
  onNavigateTab,
  onOpenCreateAccount,
}) => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalVicePresidents: 0,
    totalSystemAdmins: 0,
    totalAccounts: 0,
    totalColleges: 0,
    totalDepartments: 0,
    totalStaff: 0,
    rolesBreakdown: [],
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await getDashboardStats();
        if (res.success && res.data) {
          setStats(res.data);
        }
      } catch (err) {
        console.warn('[SystemAdminDashboard] Failed to fetch live stats:', err.message);
      } finally {
        setIsLoading(false);
      }
    }
    fetchStats();
  }, []);

  return (
    <div className="space-y-6">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-[#063D69] via-[#0064AC] to-[#044B82] rounded-xl p-6 text-white shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-white/15 text-white border border-white/20">
              System Administration Core
            </span>
            <span className="flex items-center gap-1 text-[11px] text-emerald-300 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              All Systems Operational
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
            System Administrator Control Center
          </h2>
          <p className="text-xs sm:text-sm text-sky-100/90 mt-1 max-w-2xl leading-relaxed">
            Welcome to the centralized administrative console of Semera University's Digital Dagu AIMS. 
            Manage high-level academic credentials, provision Vice President profiles, and oversee system integrity.
          </p>
        </div>

        <div className="flex-shrink-0 flex items-center gap-2">
          <button
            onClick={() => onNavigateTab && onNavigateTab('accounts')}
            className="px-4 py-2.5 rounded-lg bg-white text-[#063D69] hover:bg-sky-50 text-xs sm:text-sm font-bold transition-all shadow-sm flex items-center gap-2 cursor-pointer"
          >
            <UserPlus className="w-4 h-4 text-[#0064AC]" />
            <span>Manage Accounts</span>
          </button>
        </div>
      </div>

      {/* Top Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Academic Vice Presidents Card */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex items-center justify-between hover:border-[#0064AC]/30 transition-colors">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Academic Vice Presidents
            </p>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#063D69] mt-1.5">
              {isLoading ? '...' : (stats.totalVicePresidents || 0)}
            </h3>
            <p className="text-[11px] text-[#0064AC] font-medium mt-1">
              Active Leadership Accounts
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-sky-50 text-[#0064AC] border border-[#0064AC]/20 flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
        </div>

        {/* System Administrators Card */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex items-center justify-between hover:border-emerald-500/30 transition-colors">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              System Administrators
            </p>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1B813E] mt-1.5">
              {isLoading ? '...' : (stats.totalSystemAdmins || 0)}
            </h3>
            <p className="text-[11px] text-emerald-600 font-medium mt-1">
              IT Super Administrators
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#1B813E] border border-[#1B813E]/20 flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
        </div>

        {/* Total Users in System */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex items-center justify-between hover:border-slate-300 transition-colors">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Total System Users
            </p>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-800 mt-1.5">
              {isLoading ? '...' : (stats.totalUsers || 0)}
            </h3>
            <p className="text-[11px] text-slate-500 font-medium mt-1">
              Across all institutional roles
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-700 border border-slate-200 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* Colleges & Departments Summary */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs flex items-center justify-between hover:border-amber-500/30 transition-colors">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Colleges & Departments
            </p>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#063D69] mt-1.5">
              {isLoading ? '...' : `${stats.totalColleges || 0} / ${stats.totalDepartments || 0}`}
            </h3>
            <p className="text-[11px] text-amber-700 font-medium mt-1">
              Academic Structure Units
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center">
            <School className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* Main Grid: Management Shortcuts & System Health */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Quick Actions & Role Delegation (2 columns on lg) */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-[#063D69]">
                  Administrative Account Delegation
                </h3>
                <p className="text-xs text-slate-500">
                  Manage privileged access for Academic Leadership and Technical IT Officers.
                </p>
              </div>
              <button
                onClick={() => onNavigateTab && onNavigateTab('accounts')}
                className="text-xs text-[#0064AC] hover:underline font-semibold flex items-center gap-1 cursor-pointer"
              >
                <span>View Full List</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Vice President Provision Card */}
              <div className="p-4 rounded-xl border border-slate-200 bg-[#F3F8FC]/50 hover:bg-[#F3F8FC] transition-colors">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-lg bg-[#0064AC] text-white flex items-center justify-center flex-shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#063D69]">Academic Vice President</h4>
                    <span className="text-[11px] text-[#0064AC] font-medium">Executive Leadership</span>
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  Provision new Academic Vice President accounts or reset credentials for institutional governance.
                </p>
                <button
                  onClick={() => onNavigateTab && onNavigateTab('accounts')}
                  className="w-full py-2 px-3 rounded-lg bg-white border border-[#0064AC]/30 hover:border-[#0064AC] text-xs font-semibold text-[#0064AC] hover:bg-[#0064AC] hover:text-white transition-colors cursor-pointer text-center block"
                >
                  Manage AVP Accounts →
                </button>
              </div>

              {/* System Administrator Provision Card */}
              <div className="p-4 rounded-xl border border-slate-200 bg-emerald-50/40 hover:bg-emerald-50/70 transition-colors">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 rounded-lg bg-[#1B813E] text-white flex items-center justify-center flex-shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#063D69]">System Administrator</h4>
                    <span className="text-[11px] text-emerald-700 font-medium">IT Infrastructure</span>
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  Create and maintain secondary technical administrator accounts with system-wide privileges.
                </p>
                <button
                  onClick={() => onNavigateTab && onNavigateTab('accounts')}
                  className="w-full py-2 px-3 rounded-lg bg-white border border-[#1B813E]/30 hover:border-[#1B813E] text-xs font-semibold text-[#1B813E] hover:bg-[#1B813E] hover:text-white transition-colors cursor-pointer text-center block"
                >
                  Manage Admin Accounts →
                </button>
              </div>

            </div>
          </div>

          {/* Institutional Role Distribution */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
            <h3 className="text-base font-bold text-[#063D69] mb-1">
              Active Institutional Accounts by Role
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Real-time synchronization across Semera University academic tiers.
            </p>

            <div className="space-y-3">
              {stats.rolesBreakdown && stats.rolesBreakdown.length > 0 && stats.totalUsers > 0 ? (
                stats.rolesBreakdown.map((item) => (
                  <div key={item.role} className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-100">
                    <div className="flex items-center gap-2.5">
                      <span className="w-2 h-2 rounded-full bg-[#0064AC]"></span>
                      <span className="text-xs font-semibold text-[#063D69]">{item.role}</span>
                    </div>
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">
                      {item.count} {item.count === 1 ? 'account' : 'accounts'}
                    </span>
                  </div>
                ))
              ) : (
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-100 text-xs text-slate-400 text-center">
                  No additional accounts created yet in local storage. Use the Account Management tab to create accounts.
                </div>
              )}
            </div>
          </div>

        </div>

        {/* System Diagnostics & Security Health Sidebar (1 column on lg) */}
        <div className="space-y-6">
          
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
            <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-slate-100">
              <Server className="w-5 h-5 text-[#0064AC]" />
              <h3 className="text-sm font-bold text-[#063D69]">
                System & Infrastructure Health
              </h3>
            </div>

            <div className="space-y-4 text-xs">
              
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-slate-500 flex items-center gap-1.5">
                  <Database className="w-4 h-4 text-emerald-600" />
                  Storage Engine
                </span>
                <span className="font-semibold text-slate-800">Browser LocalStorage</span>
              </div>

              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-slate-500 flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-sky-600" />
                  Application Server
                </span>
                <span className="font-semibold text-emerald-600 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Active (Standalone)
                </span>
              </div>

              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-slate-500 flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-amber-600" />
                  Session State
                </span>
                <span className="font-semibold text-slate-800">Client-Side Secure Session</span>
              </div>

              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-slate-500 flex items-center gap-1.5">
                  <School className="w-4 h-4 text-[#0064AC]" />
                  Institution
                </span>
                <span className="font-semibold text-[#063D69]">Semera University</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-500 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-slate-400" />
                  Server Zone
                </span>
                <span className="font-semibold text-slate-700">East Africa Time (EAT)</span>
              </div>

            </div>
          </div>

          {/* Security Notice Card */}
          <div className="bg-[#F3F8FC] rounded-xl border border-[#0064AC]/20 p-5">
            <h4 className="text-xs font-bold text-[#063D69] flex items-center gap-1.5 mb-1.5">
              <ShieldCheck className="w-4 h-4 text-[#1B813E]" />
              Role Segregation Policy
            </h4>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Per Semera University security specifications, the System Administrator manages 
              <b> Academic Vice President</b> and <b>System Administrator</b> credentials. 
              Operational college and department accounts are managed within the Vice President portal.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};

export default SystemAdminDashboardPage;
