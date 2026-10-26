import React from 'react';
import { 
  Users, 
  UserCheck, 
  GraduationCap, 
  BookOpen, 
  Plus, 
  ArrowRight, 
  School, 
  Award, 
  Clock, 
  Building2,
  FileText,
  ShieldCheck,
  Search
} from 'lucide-react';

/**
 * DashboardPage Component for Department Head
 * Overview of department staff metrics, rank distribution, qualification levels,
 * and quick shortcuts to staff management.
 */
export const DashboardPage = ({
  staffList = [],
  departmentName = '',
  collegeName = '',
  currentUser = null,
  onNavigateStaff,
  onOpenCreateStaff,
}) => {
  // Calculated Metrics
  const totalStaff = staffList.length;
  const activeStaff = staffList.filter((s) => s.status === 'Active').length;
  const onLeaveStaff = staffList.filter((s) => s.status === 'On Leave' || s.employmentType === 'On Study Leave' || s.employmentType === 'Sabbatical').length;
  const phdHolders = staffList.filter((s) => s.qualification && s.qualification.toLowerCase().includes('phd')).length;
  const mscHolders = staffList.filter((s) => s.qualification && s.qualification.toLowerCase().includes('msc')).length;
  const bscHolders = staffList.filter((s) => s.qualification && s.qualification.toLowerCase().includes('bsc')).length;

  // Rank breakdown
  const rankCounts = {
    'Professors & Assoc. Prof': staffList.filter((s) => s.rank?.includes('Professor')).length,
    'Assistant Professors': staffList.filter((s) => s.rank === 'Assistant Professor').length,
    'Lecturers': staffList.filter((s) => s.rank === 'Lecturer').length,
    'Assistant Lecturers & GA': staffList.filter((s) => s.rank === 'Assistant Lecturer' || s.rank === 'Graduate Assistant').length,
    'Technical Assistants': staffList.filter((s) => s.rank === 'Technical Assistant').length,
  };

  // Recent 4 staff
  const recentStaff = [...staffList].slice(-4).reverse();

  return (
    <div className="space-y-6">
      
      {/* Welcome & Department Header Banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-xs relative overflow-hidden">
        {/* Semera Official Color Accent Bar */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#0064AC] via-[#F5B025] to-[#1B813E]" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EBF5EE] border border-[#1B813E]/30 text-xs font-semibold text-[#146330] mb-2.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Semera University • Department Head Portal</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#063D69] tracking-tight">
              Welcome, Department Head
            </h1>

            <p className="text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
              {departmentName ? (
                <>Overview and staff administration for <strong className="text-[#063D69] font-bold">{departmentName}</strong>{collegeName && <> under the <span className="text-slate-700">{collegeName}</span></>}.</>
              ) : (
                <>Overview and staff administration for your academic department. Manage staff profiles and faculty records.</>
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenCreateStaff}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0064AC] hover:bg-[#063D69] text-white text-xs sm:text-sm font-semibold transition-colors shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Staff</span>
            </button>

            <button
              onClick={onNavigateStaff}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <Users className="w-4 h-4 text-[#0064AC]" />
              <span>Manage Staff</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4 Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        
        {/* Card 1: Total Department Staff */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:border-[#0064AC]/50 transition-all duration-200">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Total Staff
            </span>
            <div className="w-10 h-10 rounded-lg bg-[#F3F8FC] text-[#0064AC] flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-[#063D69]">
              {totalStaff}
            </span>
            <span className="text-xs text-slate-500 font-medium">members</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2 flex items-center gap-1">
            <Building2 className="w-3.5 h-3.5 text-slate-400" />
            Academic & Technical personnel
          </p>
        </div>

        {/* Card 2: Active on Campus */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:border-[#1B813E]/50 transition-all duration-200">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Active Faculty
            </span>
            <div className="w-10 h-10 rounded-lg bg-[#EBF5EE] text-[#1B813E] flex items-center justify-center">
              <UserCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-[#146330]">
              {activeStaff}
            </span>
            <span className="text-xs text-slate-500 font-medium">
              ({totalStaff > 0 ? Math.round((activeStaff / totalStaff) * 100) : 0}%)
            </span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2 flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#1B813E]"></span>
            Active on teaching & lab duty
          </p>
        </div>

        {/* Card 3: Study Leave / Sabbatical */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:border-amber-400/50 transition-all duration-200">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              On Leave / Study
            </span>
            <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-amber-800">
              {onLeaveStaff}
            </span>
            <span className="text-xs text-slate-500 font-medium">members</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2 flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-amber-500"></span>
            PhD/MSc studies & research leaves
          </p>
        </div>

        {/* Card 4: PhD Qualifications */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs hover:border-[#0064AC]/50 transition-all duration-200">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              PhD Holders
            </span>
            <div className="w-10 h-10 rounded-lg bg-[#F3F8FC] text-[#0064AC] flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-[#063D69]">
              {phdHolders}
            </span>
            <span className="text-xs text-slate-500 font-medium">Doctorates</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-2 flex items-center gap-1">
            <GraduationCap className="w-3.5 h-3.5 text-slate-400" />
            High-level academic leadership
          </p>
        </div>

      </div>

      {/* Analytics & Staff Distribution Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Academic Rank Breakdown */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="text-sm font-bold text-[#063D69] flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#0064AC]" />
                Academic Rank Structure
              </h3>
              <span className="text-xs text-slate-400 font-mono">Rank Level</span>
            </div>

            <div className="space-y-3.5">
              {Object.entries(rankCounts).map(([rankName, count]) => {
                const percentage = totalStaff > 0 ? Math.round((count / totalStaff) * 100) : 0;
                return (
                  <div key={rankName} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-700">{rankName}</span>
                      <span className="text-slate-500 font-medium">
                        {count} <span className="text-[10px] text-slate-400">({percentage}%)</span>
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#0064AC] rounded-full transition-all duration-300"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between">
            <span>Academic Capacity</span>
            <span className="font-semibold text-[#146330]">MoE Standard Aligned</span>
          </div>
        </div>

        {/* Qualification Distribution */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="text-sm font-bold text-[#063D69] flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#1B813E]" />
                Qualification Hierarchy
              </h3>
              <span className="text-xs text-slate-400 font-mono">Degrees</span>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="bg-[#F3F8FC] p-3 rounded-lg text-center border border-slate-200">
                <span className="block text-xl font-bold text-[#063D69]">{phdHolders}</span>
                <span className="text-[11px] font-semibold text-[#0064AC]">PhD</span>
              </div>
              <div className="bg-[#EBF5EE] p-3 rounded-lg text-center border border-slate-200">
                <span className="block text-xl font-bold text-[#146330]">{mscHolders}</span>
                <span className="text-[11px] font-semibold text-[#1B813E]">MSc / MA</span>
              </div>
              <div className="bg-amber-50 p-3 rounded-lg text-center border border-slate-200">
                <span className="block text-xl font-bold text-amber-800">{bscHolders}</span>
                <span className="text-[11px] font-semibold text-amber-700">BSc / BA</span>
              </div>
            </div>

            <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-2 text-xs text-slate-600">
              <p className="font-semibold text-slate-700">Department Staff Status:</p>
              <ul className="space-y-1 text-[11px] list-disc list-inside">
                <li>{totalStaff} staff member(s) registered in local storage.</li>
                <li>{activeStaff} active faculty member(s) currently on teaching/duty.</li>
                {onLeaveStaff > 0 && <li>{onLeaveStaff} staff member(s) currently on study or sabbatical leave.</li>}
              </ul>
            </div>
          </div>

          <button
            onClick={onNavigateStaff}
            className="mt-5 w-full py-2 px-3 rounded-md border border-slate-200 text-xs font-semibold text-[#0064AC] hover:bg-[#F3F8FC] hover:border-[#0064AC] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>View Complete Staff Directory</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Quick Operations & Department Info */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="text-sm font-bold text-[#063D69] flex items-center gap-2">
                <School className="w-4 h-4 text-[#F5B025]" />
                Department Information
              </h3>
              <span className="text-xs px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-medium">
                Academic Unit
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Department:</span>
                <span className="font-semibold text-slate-800 text-right">{departmentName || 'Not Assigned'}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Faculty/College:</span>
                <span className="font-semibold text-slate-800 text-right truncate max-w-[180px]">{collegeName || 'Not Assigned'}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Head of Department:</span>
                <span className="font-semibold text-[#063D69]">{currentUser?.fullName || 'Department Head'}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-slate-100">
                <span className="text-slate-500">Academic Year:</span>
                <span className="font-semibold text-slate-800">2025/2026 E.C.</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-slate-500">Location:</span>
                <span className="font-semibold text-slate-800">Semera University Main Campus</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100">
            <button
              onClick={onOpenCreateStaff}
              className="w-full py-2.5 px-3 rounded-lg bg-[#0064AC] hover:bg-[#063D69] text-white text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>Register New Staff Profile</span>
            </button>
          </div>
        </div>

      </div>

      {/* Staff Preview Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-[#063D69] tracking-tight">
              Recently Enrolled Staff Members
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Quick preview of departmental staff records
            </p>
          </div>

          <button
            onClick={onNavigateStaff}
            className="text-xs font-semibold text-[#0064AC] hover:text-[#063D69] flex items-center gap-1 cursor-pointer self-start sm:self-auto"
          >
            <span>Open Staff Management Page</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#F3F8FC] border-b border-slate-200 text-[#063D69] font-bold">
                <th className="py-3 px-5 uppercase tracking-wider text-[11px]">Staff Member</th>
                <th className="py-3 px-4 uppercase tracking-wider text-[11px]">Rank & Qualification</th>
                <th className="py-3 px-4 uppercase tracking-wider text-[11px]">Specialization</th>
                <th className="py-3 px-4 uppercase tracking-wider text-[11px]">Status</th>
                <th className="py-3 px-5 text-right uppercase tracking-wider text-[11px]">Office</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentStaff.length > 0 ? (
                recentStaff.map((staff) => (
                  <tr key={staff.id} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3.5 px-5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#0064AC]/10 text-[#0064AC] font-bold text-xs flex items-center justify-center flex-shrink-0 border border-[#0064AC]/20">
                          {staff.fullName.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-[#063D69]">{staff.fullName}</p>
                          <p className="text-[11px] text-slate-400 font-mono">{staff.staffId}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-slate-800">{staff.rank}</p>
                      <p className="text-[11px] text-slate-500">{staff.qualification}</p>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">
                      {staff.specialization || 'General Studies'}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                          staff.status === 'Active'
                            ? 'bg-[#EBF5EE] text-[#146330] border border-[#1B813E]/30'
                            : staff.status === 'On Leave'
                            ? 'bg-amber-50 text-amber-800 border border-amber-200'
                            : 'bg-slate-100 text-slate-600 border border-slate-200'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            staff.status === 'Active'
                              ? 'bg-[#1B813E]'
                              : staff.status === 'On Leave'
                              ? 'bg-amber-500'
                              : 'bg-slate-400'
                          }`}
                        />
                        {staff.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-right text-slate-600 font-mono text-[11px]">
                      {staff.office || 'Main Office'}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-400">
                    No staff records found. Click "Add New Staff" to enroll members.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>Showing latest {recentStaff.length} of {totalStaff} total staff records</span>
          <button
            onClick={onNavigateStaff}
            className="text-[#0064AC] font-semibold hover:underline cursor-pointer"
          >
            Manage All Staff Directory →
          </button>
        </div>
      </div>

    </div>
  );
};

export default DashboardPage;
