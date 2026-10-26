import React, { useState, useMemo } from 'react';
import { 
  Edit2, 
  Trash2, 
  UserPlus, 
  Eye, 
  Mail, 
  Phone, 
  MapPin, 
  GraduationCap, 
  Award, 
  CheckCircle2, 
  AlertCircle,
  Filter,
  X
} from 'lucide-react';
import DataTable from '../../components/DataTable';
import FormModal from '../../components/FormModal';
import ConfirmDeleteDialog from '../../components/ConfirmDeleteDialog';

/**
 * StaffManagementPage Component
 * Full CRUD management for Department Staff:
 * - Create new staff
 * - Real-time Search by Name, Staff ID, Email, Specialization, Rank
 * - Filter by Academic Rank, Status, and Qualification
 * - Edit existing staff record
 * - Delete staff record with confirmation
 * - Detailed profile inspector modal
 */
export const StaffManagementPage = ({
  staffList = [],
  setStaffList,
  departmentName = '',
  collegeName = '',
}) => {
  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRank, setFilterRank] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterQualification, setFilterQualification] = useState('All');

  // Modals state
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  // Selected records
  const [editingStaff, setEditingStaff] = useState(null);
  const [staffToDelete, setStaffToDelete] = useState(null);
  const [viewingStaff, setViewingStaff] = useState(null);

  // Form Fields State
  const [fullName, setFullName] = useState('');
  const [staffId, setStaffId] = useState('');
  const [gender, setGender] = useState('Male');
  const [rank, setRank] = useState('Lecturer');
  const [qualification, setQualification] = useState('Master of Science (MSc)');
  const [specialization, setSpecialization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [office, setOffice] = useState('');
  const [employmentType, setEmploymentType] = useState('Full-time');
  const [status, setStatus] = useState('Active');
  const [joinYear, setJoinYear] = useState('2024');
  const [errors, setErrors] = useState({});

  // Constants for dropdowns
  const ACADEMIC_RANKS = [
    'Professor',
    'Associate Professor',
    'Assistant Professor',
    'Lecturer',
    'Assistant Lecturer',
    'Graduate Assistant',
    'Technical Assistant',
  ];

  const QUALIFICATIONS = [
    'PhD / Doctorate Degree',
    'Master of Science (MSc)',
    'Master of Arts (MA)',
    'Bachelor of Science (BSc)',
    'Bachelor of Arts (BA)',
    'Diploma / Advanced Diploma',
    'Certificate / Other',
  ];

  const EMPLOYMENT_TYPES = [
    'Full-time',
    'Part-time',
    'On Study Leave',
    'Sabbatical',
    'Contractual',
  ];

  const STATUS_OPTIONS = ['Active', 'On Leave', 'Inactive'];

  // Filtered staff list based on search and filters
  const filteredStaff = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return staffList.filter((s) => {
      // Search matches
      const matchesSearch =
        !q ||
        s.fullName?.toLowerCase().includes(q) ||
        s.staffId?.toLowerCase().includes(q) ||
        s.email?.toLowerCase().includes(q) ||
        s.specialization?.toLowerCase().includes(q) ||
        s.rank?.toLowerCase().includes(q) ||
        s.office?.toLowerCase().includes(q);

      // Rank filter
      const matchesRank = filterRank === 'All' || s.rank === filterRank;

      // Status filter
      const matchesStatus = filterStatus === 'All' || s.status === filterStatus;

      // Qualification filter
      const matchesQualification =
        filterQualification === 'All' ||
        (filterQualification === 'PhD' && s.qualification?.includes('PhD')) ||
        (filterQualification === 'MSc' && s.qualification?.includes('MSc')) ||
        (filterQualification === 'BSc' && s.qualification?.includes('BSc')) ||
        (filterQualification === 'Diploma' && s.qualification?.includes('Diploma'));

      return matchesSearch && matchesRank && matchesStatus && matchesQualification;
    });
  }, [staffList, searchQuery, filterRank, filterStatus, filterQualification]);

  // Open Create Form
  const handleOpenCreate = () => {
    setEditingStaff(null);
    setFullName('');
    // Auto-generate next staff ID
    const nextIdNum = String(staffList.length + 1).padStart(3, '0');
    setStaffId(`SU-STF-${nextIdNum}`);
    setGender('Male');
    setRank('Lecturer');
    setQualification('Master of Science (MSc)');
    setSpecialization('');
    setEmail('');
    setPhone('');
    setOffice('');
    setEmploymentType('Full-time');
    setStatus('Active');
    setJoinYear(new Date().getFullYear().toString());
    setErrors({});
    setIsFormModalOpen(true);
  };

  // Open Edit Form
  const handleOpenEdit = (staff) => {
    setEditingStaff(staff);
    setFullName(staff.fullName || '');
    setStaffId(staff.staffId || '');
    setGender(staff.gender || 'Male');
    setRank(staff.rank || 'Lecturer');
    setQualification(staff.qualification || 'Master of Science (MSc)');
    setSpecialization(staff.specialization || '');
    setEmail(staff.email || '');
    setPhone(staff.phone || '');
    setOffice(staff.office || '');
    setEmploymentType(staff.employmentType || 'Full-time');
    setStatus(staff.status || 'Active');
    setJoinYear(staff.joinYear || '2024');
    setErrors({});
    setIsFormModalOpen(true);
  };

  // Open View Details
  const handleOpenView = (staff) => {
    setViewingStaff(staff);
    setIsDetailModalOpen(true);
  };

  // Open Delete Confirmation
  const handleOpenDelete = (staff) => {
    setStaffToDelete(staff);
    setIsDeleteModalOpen(true);
  };

  // Confirm Delete
  const handleConfirmDelete = () => {
    if (staffToDelete) {
      setStaffList((prev) => prev.filter((s) => s.id !== staffToDelete.id));
      setIsDeleteModalOpen(false);
      setStaffToDelete(null);
    }
  };

  // Form Submit (Create or Update)
  const handleFormSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!fullName.trim()) newErrors.fullName = 'Full Name is required.';
    if (!staffId.trim()) newErrors.staffId = 'Staff ID is required.';
    if (!email.trim()) {
      newErrors.email = 'University email is required.';
    } else if (!email.includes('@')) {
      newErrors.email = 'Please provide a valid email format.';
    }
    if (!specialization.trim()) {
      newErrors.specialization = 'Academic Specialization is required.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (editingStaff) {
      // Update existing
      setStaffList((prev) =>
        prev.map((s) =>
          s.id === editingStaff.id
            ? {
                ...s,
                fullName: fullName.trim(),
                staffId: staffId.trim(),
                gender,
                rank,
                qualification,
                specialization: specialization.trim(),
                email: email.trim().toLowerCase(),
                phone: phone.trim(),
                office: office.trim(),
                employmentType,
                status,
                joinYear,
              }
            : s
        )
      );
    } else {
      // Create new
      const newStaff = {
        id: `st-${Date.now()}`,
        fullName: fullName.trim(),
        staffId: staffId.trim(),
        gender,
        rank,
        qualification,
        specialization: specialization.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        office: office.trim() || 'Block 24, Department Office',
        employmentType,
        status,
        joinYear: joinYear || '2025',
      };
      setStaffList((prev) => [newStaff, ...prev]);
    }

    setIsFormModalOpen(false);
  };

  // Check if any filters are active
  const hasActiveFilters =
    filterRank !== 'All' ||
    filterStatus !== 'All' ||
    filterQualification !== 'All' ||
    searchQuery.trim() !== '';

  const handleResetFilters = () => {
    setSearchQuery('');
    setFilterRank('All');
    setFilterStatus('All');
    setFilterQualification('All');
  };

  // Table Columns
  const columns = [
    { header: 'Staff Member' },
    { header: 'Academic Rank & Qualification' },
    { header: 'Specialization' },
    { header: 'Contact & Location' },
    { header: 'Status' },
    { header: 'Actions', align: 'right' },
  ];

  return (
    <div className="space-y-5">
      
      {/* Top Filter and Controls Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-sm font-bold text-[#063D69] flex items-center gap-1.5">
              <Filter className="w-4 h-4 text-[#0064AC]" />
              Staff Directory Filters
            </h3>
            <p className="text-xs text-slate-500">
              Department: <strong className="text-slate-700">{departmentName}</strong>
            </p>
          </div>

          {hasActiveFilters && (
            <button
              onClick={handleResetFilters}
              className="text-xs text-red-600 hover:text-red-700 font-semibold flex items-center gap-1 cursor-pointer self-start sm:self-auto"
            >
              <X className="w-3.5 h-3.5" />
              <span>Clear All Filters</span>
            </button>
          )}
        </div>

        {/* Filter Dropdowns Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
          {/* Rank Filter */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              Filter by Academic Rank
            </label>
            <select
              value={filterRank}
              onChange={(e) => setFilterRank(e.target.value)}
              className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-md text-[#1C2B39] focus:outline-hidden focus:border-[#0064AC]"
            >
              <option value="All">All Ranks ({staffList.length})</option>
              {ACADEMIC_RANKS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          {/* Qualification Filter */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              Filter by Degree Level
            </label>
            <select
              value={filterQualification}
              onChange={(e) => setFilterQualification(e.target.value)}
              className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-md text-[#1C2B39] focus:outline-hidden focus:border-[#0064AC]"
            >
              <option value="All">All Degrees</option>
              <option value="PhD">Doctorate (PhD)</option>
              <option value="MSc">Master's (MSc / MA)</option>
              <option value="BSc">Bachelor's (BSc / BA)</option>
              <option value="Diploma">Diploma / Tech</option>
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              Filter by Status
            </label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded-md text-[#1C2B39] focus:outline-hidden focus:border-[#0064AC]"
            >
              <option value="All">All Statuses</option>
              {STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Staff Data Table */}
      <DataTable
        title="Department Staff Management"
        subtitle={`Total registered personnel: ${staffList.length} • Currently displaying: ${filteredStaff.length}`}
        searchPlaceholder="Search staff by name, ID, rank, email, specialization..."
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        onAddNew={handleOpenCreate}
        addNewLabel="Add Staff Member"
        columns={columns}
        data={filteredStaff}
        emptyMessage={
          hasActiveFilters
            ? 'No staff members match the selected search and filter criteria.'
            : 'No department staff registered yet. Click "Add Staff Member" to begin.'
        }
        renderRow={(staff) => (
          <tr key={staff.id} className="hover:bg-slate-50 transition-colors">
            {/* Staff Member Info */}
            <td className="py-3.5 px-4 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#0064AC]/10 text-[#0064AC] font-bold text-xs flex items-center justify-center flex-shrink-0 border border-[#0064AC]/20">
                  {staff.fullName.charAt(0)}
                </div>
                <div>
                  <button
                    onClick={() => handleOpenView(staff)}
                    className="font-bold text-[#063D69] hover:text-[#0064AC] hover:underline text-left cursor-pointer"
                  >
                    {staff.fullName}
                  </button>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-1.5 py-0.2 rounded">
                      {staff.staffId}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      • {staff.gender}
                    </span>
                  </div>
                </div>
              </div>
            </td>

            {/* Rank & Qualification */}
            <td className="py-3.5 px-4 sm:px-6">
              <span className="inline-block px-2 py-0.5 rounded text-xs font-semibold bg-[#F3F8FC] text-[#0064AC] border border-[#0064AC]/20 mb-1">
                {staff.rank}
              </span>
              <p className="text-[11px] text-slate-600 font-medium">
                {staff.qualification}
              </p>
            </td>

            {/* Specialization */}
            <td className="py-3.5 px-4 sm:px-6 max-w-xs">
              <p className="font-medium text-slate-800 text-xs">
                {staff.specialization || 'Not specified'}
              </p>
              <p className="text-[10px] text-slate-400">
                Joined: {staff.joinYear || '2024'}
              </p>
            </td>

            {/* Contact & Location */}
            <td className="py-3.5 px-4 sm:px-6 text-xs text-slate-600">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-slate-700">
                  <Mail className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                  <span className="truncate max-w-[170px]">{staff.email}</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-500 text-[11px]">
                  <Phone className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                  <span>{staff.phone || 'N/A'}</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-500 text-[11px]">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                  <span>{staff.office || 'Main Office'}</span>
                </div>
              </div>
            </td>

            {/* Status */}
            <td className="py-3.5 px-4 sm:px-6">
              <div className="space-y-1">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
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
                <p className="text-[10px] text-slate-400">
                  {staff.employmentType}
                </p>
              </div>
            </td>

            {/* Actions */}
            <td className="py-3.5 px-4 sm:px-6 text-right">
              <div className="flex items-center justify-end gap-1.5">
                <button
                  onClick={() => handleOpenView(staff)}
                  title="View Staff Profile"
                  className="p-1.5 rounded hover:bg-[#F3F8FC] text-slate-500 hover:text-[#0064AC] transition-colors cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleOpenEdit(staff)}
                  title="Edit Staff Member"
                  className="p-1.5 rounded hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleOpenDelete(staff)}
                  title="Delete Staff Member"
                  className="p-1.5 rounded hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </td>
          </tr>
        )}
      />

      {/* Create / Edit Staff Form Modal */}
      <FormModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        title={editingStaff ? 'Edit Staff Member' : 'Register New Staff Member'}
        subtitle={
          editingStaff
            ? `Updating records for ${editingStaff.fullName} (${editingStaff.staffId})`
            : `Add an academic or technical staff member to ${departmentName}`
        }
        onSubmit={handleFormSubmit}
        submitLabel={editingStaff ? 'Update Staff Record' : 'Enroll Staff Member'}
        maxWidth="max-w-2xl"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          {/* Full Name */}
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#1C2B39] mb-1">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (errors.fullName) setErrors({ ...errors, fullName: null });
              }}
              placeholder="e.g. Dr. Mohammed Ahmed or Fatima Ali"
              className={`w-full px-3 py-2 text-xs sm:text-sm bg-white border rounded-md text-[#1C2B39] focus:outline-hidden focus:border-[#0064AC] ${
                errors.fullName ? 'border-red-400 bg-red-50/20' : 'border-slate-300'
              }`}
            />
            {errors.fullName && (
              <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>
            )}
          </div>

          {/* Staff ID */}
          <div>
            <label className="block text-xs font-semibold text-[#1C2B39] mb-1">
              Staff / Employee ID <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={staffId}
              onChange={(e) => {
                setStaffId(e.target.value);
                if (errors.staffId) setErrors({ ...errors, staffId: null });
              }}
              placeholder="e.g. SU-CS-010"
              className={`w-full px-3 py-2 text-xs sm:text-sm bg-white border rounded-md text-[#1C2B39] font-mono focus:outline-hidden focus:border-[#0064AC] ${
                errors.staffId ? 'border-red-400 bg-red-50/20' : 'border-slate-300'
              }`}
            />
            {errors.staffId && (
              <p className="text-xs text-red-600 mt-1">{errors.staffId}</p>
            )}
          </div>

          {/* Gender */}
          <div>
            <label className="block text-xs font-semibold text-[#1C2B39] mb-1">
              Gender
            </label>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-md text-[#1C2B39] focus:outline-hidden focus:border-[#0064AC]"
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          {/* Academic Rank */}
          <div>
            <label className="block text-xs font-semibold text-[#1C2B39] mb-1">
              Academic Rank <span className="text-red-500">*</span>
            </label>
            <select
              value={rank}
              onChange={(e) => setRank(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-md text-[#1C2B39] focus:outline-hidden focus:border-[#0064AC]"
            >
              {ACADEMIC_RANKS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          {/* Qualification */}
          <div>
            <label className="block text-xs font-semibold text-[#1C2B39] mb-1">
              Highest Qualification <span className="text-red-500">*</span>
            </label>
            <select
              value={qualification}
              onChange={(e) => setQualification(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-md text-[#1C2B39] focus:outline-hidden focus:border-[#0064AC]"
            >
              {QUALIFICATIONS.map((q) => (
                <option key={q} value={q}>
                  {q}
                </option>
              ))}
            </select>
          </div>

          {/* Specialization / Area */}
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-[#1C2B39] mb-1">
              Specialization / Research Field <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={specialization}
              onChange={(e) => {
                setSpecialization(e.target.value);
                if (errors.specialization) setErrors({ ...errors, specialization: null });
              }}
              placeholder="e.g. Artificial Intelligence, Cloud Infrastructure, Database Systems"
              className={`w-full px-3 py-2 text-xs sm:text-sm bg-white border rounded-md text-[#1C2B39] focus:outline-hidden focus:border-[#0064AC] ${
                errors.specialization ? 'border-red-400 bg-red-50/20' : 'border-slate-300'
              }`}
            />
            {errors.specialization && (
              <p className="text-xs text-red-600 mt-1">{errors.specialization}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-[#1C2B39] mb-1">
              University Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors({ ...errors, email: null });
              }}
              placeholder="e.g. name@su.edu.et"
              className={`w-full px-3 py-2 text-xs sm:text-sm bg-white border rounded-md text-[#1C2B39] focus:outline-hidden focus:border-[#0064AC] ${
                errors.email ? 'border-red-400 bg-red-50/20' : 'border-slate-300'
              }`}
            />
            {errors.email && (
              <p className="text-xs text-red-600 mt-1">{errors.email}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="block text-xs font-semibold text-[#1C2B39] mb-1">
              Phone Number
            </label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. +251 91 234 5678"
              className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-md text-[#1C2B39] focus:outline-hidden focus:border-[#0064AC]"
            />
          </div>

          {/* Office Location */}
          <div>
            <label className="block text-xs font-semibold text-[#1C2B39] mb-1">
              Office / Lab Room
            </label>
            <input
              type="text"
              value={office}
              onChange={(e) => setOffice(e.target.value)}
              placeholder="e.g. Block 24, Room 104"
              className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-md text-[#1C2B39] focus:outline-hidden focus:border-[#0064AC]"
            />
          </div>

          {/* Employment Type */}
          <div>
            <label className="block text-xs font-semibold text-[#1C2B39] mb-1">
              Employment Type
            </label>
            <select
              value={employmentType}
              onChange={(e) => setEmploymentType(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-md text-[#1C2B39] focus:outline-hidden focus:border-[#0064AC]"
            >
              {EMPLOYMENT_TYPES.map((et) => (
                <option key={et} value={et}>
                  {et}
                </option>
              ))}
            </select>
          </div>

          {/* Status */}
          <div>
            <label className="block text-xs font-semibold text-[#1C2B39] mb-1">
              Duty Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-md text-[#1C2B39] focus:outline-hidden focus:border-[#0064AC]"
            >
              {STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          {/* Join Year */}
          <div>
            <label className="block text-xs font-semibold text-[#1C2B39] mb-1">
              Appointment Year
            </label>
            <input
              type="number"
              value={joinYear}
              onChange={(e) => setJoinYear(e.target.value)}
              min="2005"
              max="2030"
              placeholder="2024"
              className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-md text-[#1C2B39] focus:outline-hidden focus:border-[#0064AC]"
            />
          </div>

        </div>
      </FormModal>

      {/* Delete Confirmation Dialog */}
      <ConfirmDeleteDialog
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Staff Member Record"
        message="Are you sure you want to remove this staff member from the department directory? This will remove all associated academic records."
        itemName={staffToDelete ? `${staffToDelete.fullName} (${staffToDelete.staffId})` : ''}
      />

      {/* View Staff Profile Detail Modal */}
      {isDetailModalOpen && viewingStaff && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/50 backdrop-blur-xs animate-fadeIn"
          onClick={() => setIsDetailModalOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-1.5 bg-gradient-to-r from-[#0064AC] via-[#F5B025] to-[#1B813E]" />

            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#0064AC]/10 text-[#0064AC] font-bold text-base flex items-center justify-center border border-[#0064AC]/20">
                    {viewingStaff.fullName.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#063D69]">
                      {viewingStaff.fullName}
                    </h3>
                    <p className="text-xs text-slate-500 font-mono">
                      Staff ID: {viewingStaff.staffId} • {viewingStaff.gender}
                    </p>
                  </div>
                </div>

                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    viewingStaff.status === 'Active'
                      ? 'bg-[#EBF5EE] text-[#146330] border border-[#1B813E]/30'
                      : viewingStaff.status === 'On Leave'
                      ? 'bg-amber-50 text-amber-800 border border-amber-200'
                      : 'bg-slate-100 text-slate-600 border border-slate-200'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      viewingStaff.status === 'Active'
                        ? 'bg-[#1B813E]'
                        : viewingStaff.status === 'On Leave'
                        ? 'bg-amber-500'
                        : 'bg-slate-400'
                    }`}
                  />
                  {viewingStaff.status}
                </span>
              </div>

              {/* Academic & Department Details */}
              <div className="py-4 space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-3 p-3 rounded-lg bg-[#F3F8FC] border border-slate-200">
                  <div>
                    <span className="text-slate-500 block text-[11px]">Academic Rank</span>
                    <span className="font-bold text-[#063D69] text-xs sm:text-sm">
                      {viewingStaff.rank}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[11px]">Employment Type</span>
                    <span className="font-semibold text-slate-800 text-xs sm:text-sm">
                      {viewingStaff.employmentType}
                    </span>
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  <div className="flex justify-between py-1.5 border-b border-slate-100">
                    <span className="text-slate-500">Highest Degree:</span>
                    <span className="font-semibold text-slate-800">{viewingStaff.qualification}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-100">
                    <span className="text-slate-500">Specialization:</span>
                    <span className="font-semibold text-[#0064AC] text-right">{viewingStaff.specialization}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-100">
                    <span className="text-slate-500">University Email:</span>
                    <span className="font-mono text-slate-800">{viewingStaff.email}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-100">
                    <span className="text-slate-500">Phone:</span>
                    <span className="font-mono text-slate-800">{viewingStaff.phone || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-100">
                    <span className="text-slate-500">Office Room:</span>
                    <span className="font-semibold text-slate-800">{viewingStaff.office || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-slate-500">Department / College:</span>
                    <span className="font-semibold text-slate-800 text-right">{departmentName}</span>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    setIsDetailModalOpen(false);
                    handleOpenEdit(viewingStaff);
                  }}
                  className="px-3.5 py-1.5 rounded-md bg-[#0064AC] hover:bg-[#063D69] text-white text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Edit Profile</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsDetailModalOpen(false)}
                  className="px-4 py-1.5 rounded-md border border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default StaffManagementPage;
