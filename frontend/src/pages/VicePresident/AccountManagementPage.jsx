import React, { useState, useMemo } from 'react';
import { Edit2, Trash2, UserPlus, Shield, UserCheck } from 'lucide-react';
import DataTable from '../../components/DataTable';
import FormModal from '../../components/FormModal';
import ConfirmDeleteDialog from '../../components/ConfirmDeleteDialog';
import AlertNotification from '../../components/AlertNotification';
import { createAccount, updateAccount, deleteAccount } from '../../services/api';

/**
 * AccountManagementPage Component
 * Full CRUD management for authorized academic roles:
 * - Academic Program Officer
 * - College/School Dean
 * - Department Head
 * (AVP accounts cannot be created or deleted here per specification)
 */
export const AccountManagementPage = ({
  accounts = [],
  setAccounts,
  colleges = [],
  departments = [],
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [notification, setNotification] = useState(null);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingAccount, setEditingAccount] = useState(null);
  const [accountToDelete, setAccountToDelete] = useState(null);

  // Form Fields State
  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [role, setRole] = useState('System Administrator');
  const [collegeId, setCollegeId] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const ALLOWED_ROLES = [
    'System Administrator',
    'College/School Dean',
    'Department Head',
  ];

  // Filter accounts by search query (Managing the other three roles)
  const filteredAccounts = useMemo(() => {
    const manageableAccounts = accounts.filter(
      (acc) => acc.role !== 'Academic Vice President'
    );
    const q = searchQuery.toLowerCase().trim();
    if (!q) return manageableAccounts;
    return manageableAccounts.filter((acc) => {
      const nameMatch = acc.fullName?.toLowerCase().includes(q);
      const userMatch = acc.username?.toLowerCase().includes(q);
      const roleMatch = acc.role?.toLowerCase().includes(q);
      const assignmentMatch = (acc.collegeName || acc.departmentName || '')
        .toLowerCase()
        .includes(q);
      return nameMatch || userMatch || roleMatch || assignmentMatch;
    });
  }, [accounts, searchQuery]);

  // Available departments for currently selected college (if applicable)
  const availableDepartments = useMemo(() => {
    if (!collegeId) return departments;
    return departments.filter((d) => String(d.collegeId) === String(collegeId));
  }, [departments, collegeId]);

  // Open Create Form
  const handleOpenCreate = () => {
    setEditingAccount(null);
    setFullName('');
    setUsername('');
    setRole('System Administrator');
    setCollegeId(colleges.length > 0 ? colleges[0].id : '');
    setDepartmentId(departments.length > 0 ? departments[0].id : '');
    setPassword('');
    setErrors({});
    setIsFormModalOpen(true);
  };

  // Open Edit Form
  const handleOpenEdit = (acc) => {
    setEditingAccount(acc);
    setFullName(acc.fullName || '');
    setUsername(acc.username || '');
    setRole(acc.role || 'System Administrator');
    setCollegeId(acc.collegeId || (colleges.length > 0 ? colleges[0].id : ''));
    setDepartmentId(acc.departmentId || (departments.length > 0 ? departments[0].id : ''));
    setPassword('');
    setErrors({});
    setIsFormModalOpen(true);
  };

  // Open Delete Confirmation
  const handleOpenDelete = (acc) => {
    setAccountToDelete(acc);
    setIsDeleteModalOpen(true);
  };

  // Confirm Delete
  const handleConfirmDelete = async () => {
    if (accountToDelete) {
      const deletedName = accountToDelete.fullName;
      try {
        await deleteAccount(accountToDelete.id);
        setAccounts((prev) => prev.filter((a) => a.id !== accountToDelete.id));
        setIsDeleteModalOpen(false);
        setAccountToDelete(null);
        setNotification({
          type: 'success',
          message: `Account "${deletedName}" was deleted successfully.`,
        });
      } catch (err) {
        setNotification({
          type: 'error',
          message: err.data?.message || err.message || 'Failed to delete account.',
        });
      }
    }
  };

  // Form Submit (Create or Edit)
  const handleFormSubmit = async (e) => {
    e.preventDefault();

    const trimmedFullName = fullName.trim();
    const trimmedUsername = username.trim();

    const newErrors = {};
    if (!trimmedFullName) newErrors.fullName = 'Full Name is required.';
    if (!trimmedUsername) newErrors.username = 'Username is required.';
    if (!editingAccount && !password) newErrors.password = 'Password is required.';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const payload = {
      fullName: trimmedFullName,
      username: trimmedUsername,
      role,
      collegeId: (role === 'College/School Dean' || role === 'Department Head') ? collegeId : null,
      departmentId: role === 'Department Head' ? departmentId : null,
      password: password ? password.trim() : undefined,
    };

    if (editingAccount) {
      try {
        const res = await updateAccount(editingAccount.id, payload);
        if (res.success && res.data) {
          setAccounts((prev) =>
            prev.map((acc) => (acc.id === editingAccount.id ? res.data : acc))
          );
          setNotification({
            type: 'success',
            message: res.message || `Account "${trimmedFullName}" was updated successfully.`,
          });
          setIsFormModalOpen(false);
        }
      } catch (err) {
        if (err.status === 409) {
          setErrors({ username: err.data?.message || 'Username already taken.' });
        } else {
          setNotification({
            type: 'error',
            message: err.data?.message || err.message || 'Failed to update account.',
          });
        }
      }
    } else {
      try {
        const res = await createAccount(payload);
        if (res.success && res.data) {
          setAccounts((prev) => [res.data, ...prev]);
          setNotification({
            type: 'success',
            message: res.message || `Account "${trimmedFullName}" created successfully.`,
          });
          setIsFormModalOpen(false);
        }
      } catch (err) {
        if (err.status === 409) {
          setErrors({ username: err.data?.message || 'Username already taken.' });
        } else {
          setNotification({
            type: 'error',
            message: err.data?.message || err.message || 'Failed to create account.',
          });
        }
      }
    }
  };

  const columns = [
    { header: 'Full Name' },
    { header: 'Username' },
    { header: 'Role' },
    { header: 'College / Department Assignment' },
    { header: 'Actions', align: 'right' },
  ];

  return (
    <div className="space-y-6">
      {/* Action Feedback Banner */}
      {notification && (
        <AlertNotification
          type={notification.type}
          message={notification.message}
          onClose={() => setNotification(null)}
        />
      )}

      {/* Table Section */}
      <DataTable
        title="User Account Management"
        subtitle="Manage accounts for System Administrators, Deans, and Department Heads."
        searchPlaceholder="Filter by name, username, or role..."
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        onAddNew={handleOpenCreate}
        addNewLabel="Create New Account"
        columns={columns}
        data={filteredAccounts}
        emptyMessage="No user accounts registered yet in local storage. Click 'Create New Account' to create one."
        renderRow={(account) => (
          <tr key={account.id} className="hover:bg-slate-50/80 transition-colors">
            
            {/* Full Name */}
            <td className="py-3 px-4 sm:px-6">
              <span className="font-bold text-[#063D69]">{account.fullName}</span>
            </td>

            {/* Username */}
            <td className="py-3 px-4 sm:px-6 font-mono text-xs text-slate-600">
              {account.username}
            </td>

            {/* Role Badge */}
            <td className="py-3 px-4 sm:px-6">
              <span
                className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                  account.role === 'College/School Dean'
                    ? 'bg-[#EBF5EE] text-[#146330] border-[#1B813E]/30'
                    : account.role === 'Department Head'
                    ? 'bg-amber-50 text-amber-800 border-amber-200'
                    : 'bg-[#F3F8FC] text-[#0064AC] border-[#0064AC]/20'
                }`}
              >
                {account.role}
              </span>
            </td>

            {/* Assignment */}
            <td className="py-3 px-4 sm:px-6 text-xs text-slate-700">
              {account.departmentName ? (
                <div>
                  <span className="font-semibold text-[#063D69]">{account.departmentName}</span>
                  <p className="text-[11px] text-slate-400">{account.collegeName}</p>
                </div>
              ) : account.collegeName ? (
                <span className="font-medium text-slate-800">{account.collegeName}</span>
              ) : (
                <span className="text-slate-400 italic">Institutional</span>
              )}
            </td>

            {/* Actions */}
            <td className="py-3 px-4 sm:px-6 text-right">
              <div className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleOpenEdit(account)}
                  title="Edit Account"
                  className="p-1.5 rounded-md hover:bg-slate-100 text-slate-600 hover:text-[#0064AC] transition-colors cursor-pointer"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenDelete(account)}
                  title="Delete Account"
                  className="p-1.5 rounded-md hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </td>

          </tr>
        )}
      />

      {/* Create / Edit Account Modal */}
      <FormModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        title={editingAccount ? 'Edit User Account' : 'Create New User Account'}
        subtitle="Configure credentials and institutional assignment."
        onSubmit={handleFormSubmit}
        submitLabel={editingAccount ? 'Update Account' : 'Create Account'}
      >
        {/* Full Name */}
        <div>
          <label className="block text-xs font-semibold text-[#1C2B39] mb-1">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g. Dr. Ahmed Ali"
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md text-[#1C2B39] focus:outline-hidden focus:border-[#0064AC] focus:ring-1 focus:ring-[#0064AC]"
          />
          {errors.fullName && (
            <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>
          )}
        </div>

        {/* Username */}
        <div>
          <label className="block text-xs font-semibold text-[#1C2B39] mb-1">
            Username / Institutional Email <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="e.g. ahmed.ali@su.edu.et"
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md text-[#1C2B39] focus:outline-hidden focus:border-[#0064AC] focus:ring-1 focus:ring-[#0064AC]"
          />
          {errors.username && (
            <p className="text-xs text-red-600 mt-1">{errors.username}</p>
          )}
        </div>

        {/* Role Dropdown */}
        <div>
          <label className="block text-xs font-semibold text-[#1C2B39] mb-1">
            Account Role <span className="text-red-500">*</span>
          </label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md text-[#1C2B39] focus:outline-hidden focus:border-[#0064AC] focus:ring-1 focus:ring-[#0064AC]"
          >
            {ALLOWED_ROLES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
          <p className="text-[11px] text-slate-400 mt-1">
            Note: Academic Vice President accounts cannot be provisioned through this interface.
          </p>
        </div>

        {/* College Assignment (for Dean or Department Head) */}
        {(role === 'College/School Dean' || role === 'Department Head') && (
          <div>
            <label className="block text-xs font-semibold text-[#1C2B39] mb-1">
              College / School Assignment <span className="text-red-500">*</span>
            </label>
            <select
              value={collegeId}
              onChange={(e) => {
                setCollegeId(e.target.value);
                setDepartmentId('');
              }}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md text-[#1C2B39] focus:outline-hidden focus:border-[#0064AC] focus:ring-1 focus:ring-[#0064AC]"
            >
              {colleges.length === 0 ? (
                <option value="">No Colleges available (create one first)</option>
              ) : (
                colleges.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))
              )}
            </select>
          </div>
        )}

        {/* Department Assignment (for Department Head) */}
        {role === 'Department Head' && (
          <div>
            <label className="block text-xs font-semibold text-[#1C2B39] mb-1">
              Department Assignment <span className="text-red-500">*</span>
            </label>
            <select
              value={departmentId}
              onChange={(e) => setDepartmentId(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md text-[#1C2B39] focus:outline-hidden focus:border-[#0064AC] focus:ring-1 focus:ring-[#0064AC]"
            >
              {availableDepartments.length === 0 ? (
                <option value="">No departments available under this college</option>
              ) : (
                availableDepartments.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))
              )}
            </select>
          </div>
        )}

        {/* Password */}
        <div>
          <label className="block text-xs font-semibold text-[#1C2B39] mb-1">
            {editingAccount ? 'Reset Password (optional)' : 'Initial Password *'}
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={editingAccount ? 'Leave blank to retain current password' : 'Enter initial password'}
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md text-[#1C2B39] focus:outline-hidden focus:border-[#0064AC] focus:ring-1 focus:ring-[#0064AC]"
          />
          {errors.password && (
            <p className="text-xs text-red-600 mt-1">{errors.password}</p>
          )}
        </div>
      </FormModal>

      {/* Delete Confirmation Dialog */}
      <ConfirmDeleteDialog
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete User Account"
        message="Are you sure you want to delete this user account? The user will lose access to the academic portal immediately."
        itemName={accountToDelete ? `${accountToDelete.fullName} (${accountToDelete.username})` : ''}
      />

    </div>
  );
};

export default AccountManagementPage;
