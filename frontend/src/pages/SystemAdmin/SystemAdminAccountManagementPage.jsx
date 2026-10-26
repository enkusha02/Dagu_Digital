import React, { useState, useMemo } from 'react';
import { Edit2, Trash2, UserPlus, ShieldCheck, Award, AlertCircle, CheckCircle } from 'lucide-react';
import DataTable from '../../components/DataTable';
import FormModal from '../../components/FormModal';
import ConfirmDeleteDialog from '../../components/ConfirmDeleteDialog';
import AlertNotification from '../../components/AlertNotification';
import { createAccount, updateAccount, deleteAccount, getAuthUser } from '../../services/api';

/**
 * SystemAdminAccountManagementPage Component
 * Full CRUD management specifically for:
 * - Academic Vice President
 * - Other System Administrators
 * (As requested: allows system administrator to create, search, edit, and delete user account
 *  for Academic Vice President, and other System Administrator)
 */
export const SystemAdminAccountManagementPage = ({
  accounts = [],
  setAccounts,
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
  const [role, setRole] = useState('Academic Vice President');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const currentUser = getAuthUser();

  const ALLOWED_ADMIN_ROLES = [
    'Academic Vice President',
    'System Administrator',
  ];

  // Filter accounts by search query
  const filteredAccounts = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return accounts;
    return accounts.filter((acc) => {
      const nameMatch = acc.fullName?.toLowerCase().includes(q);
      const userMatch = acc.username?.toLowerCase().includes(q);
      const roleMatch = acc.role?.toLowerCase().includes(q);
      return nameMatch || userMatch || roleMatch;
    });
  }, [accounts, searchQuery]);

  // Open Create Form
  const handleOpenCreate = (defaultRole = 'Academic Vice President') => {
    setEditingAccount(null);
    setFullName('');
    setUsername('');
    setRole(defaultRole);
    setPassword('DemoPassword2026!');
    setErrors({});
    setIsFormModalOpen(true);
  };

  // Open Edit Form
  const handleOpenEdit = (acc) => {
    setEditingAccount(acc);
    setFullName(acc.fullName || '');
    setUsername(acc.username || '');
    setRole(acc.role || 'Academic Vice President');
    setPassword('');
    setErrors({});
    setIsFormModalOpen(true);
  };

  // Open Delete Confirmation
  const handleOpenDelete = (acc) => {
    if (currentUser && acc.id === currentUser.id) {
      setNotification({
        type: 'error',
        message: 'Security safeguard: You cannot delete your own active administrator account.',
      });
      return;
    }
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
          message: `User account "${deletedName}" was deleted successfully.`,
        });
      } catch (err) {
        setNotification({
          type: 'error',
          message: err.data?.message || err.message || 'Failed to delete user account.',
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
    if (!trimmedUsername) newErrors.username = 'Username / Email is required.';
    if (!editingAccount && !password) newErrors.password = 'Initial password is required.';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const payload = {
      fullName: trimmedFullName,
      username: trimmedUsername,
      role,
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
    { header: 'Username / Email' },
    { header: 'Administrative Role' },
    { header: 'Created Date' },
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

      {/* Overview Context Banner */}
      <div className="p-4 rounded-xl bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-sky-50 text-[#0064AC] border border-[#0064AC]/20 flex items-center justify-center flex-shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#063D69]">
              Administrative Accounts Directory
            </h3>
            <p className="text-xs text-slate-500">
              Provision and manage accounts for <b>Academic Vice President</b> and <b>System Administrator</b>.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handleOpenCreate('Academic Vice President')}
            className="px-3 py-2 rounded-lg bg-[#0064AC] hover:bg-[#063D69] text-white text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <Award className="w-3.5 h-3.5" />
            <span>+ Add Vice President</span>
          </button>
          <button
            onClick={() => handleOpenCreate('System Administrator')}
            className="px-3 py-2 rounded-lg bg-[#1B813E] hover:bg-[#146330] text-white text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>+ Add Administrator</span>
          </button>
        </div>
      </div>

      {/* Data Table */}
      <DataTable
        title="Administrative Account Management"
        subtitle="Manage credentials, search directory, and provision high-privilege access."
        searchPlaceholder="Search by name, email, or role..."
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        onAddNew={() => handleOpenCreate('Academic Vice President')}
        addNewLabel="Provision Account"
        columns={columns}
        data={filteredAccounts}
        emptyMessage="No administrative user accounts registered yet in local storage. Click 'Provision Account' to create one."
        renderRow={(account) => {
          const isCurrentSessionUser = currentUser && account.id === currentUser.id;
          const isAVP = account.role === 'Academic Vice President';

          return (
            <tr key={account.id} className="hover:bg-slate-50/80 transition-colors">
              
              {/* Full Name */}
              <td className="py-3.5 px-4 sm:px-6">
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border ${
                      isAVP
                        ? 'bg-sky-50 text-[#0064AC] border-[#0064AC]/20'
                        : 'bg-emerald-50 text-[#1B813E] border-[#1B813E]/20'
                    }`}
                  >
                    {isAVP ? <Award className="w-3.5 h-3.5" /> : <ShieldCheck className="w-3.5 h-3.5" />}
                  </div>
                  <div>
                    <span className="font-bold text-[#063D69] block leading-tight">
                      {account.fullName}
                    </span>
                    {isCurrentSessionUser && (
                      <span className="inline-block text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200 mt-0.5">
                        Active Logged In Session
                      </span>
                    )}
                  </div>
                </div>
              </td>

              {/* Username / Email */}
              <td className="py-3.5 px-4 sm:px-6 font-mono text-xs text-slate-600">
                {account.username}
              </td>

              {/* Role Badge */}
              <td className="py-3.5 px-4 sm:px-6">
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                    isAVP
                      ? 'bg-sky-50 text-[#0064AC] border-[#0064AC]/30'
                      : 'bg-emerald-50 text-[#1B813E] border-[#1B813E]/30'
                  }`}
                >
                  {isAVP ? <Award className="w-3 h-3" /> : <ShieldCheck className="w-3 h-3" />}
                  <span>{account.role}</span>
                </span>
              </td>

              {/* Created Date */}
              <td className="py-3.5 px-4 sm:px-6 text-xs text-slate-500">
                {account.createdAt ? new Date(account.createdAt).toLocaleDateString() : 'System Seeded'}
              </td>

              {/* Actions */}
              <td className="py-3.5 px-4 sm:px-6 text-right">
                <div className="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleOpenEdit(account)}
                    title="Edit Administrative Account"
                    className="p-1.5 rounded-md hover:bg-slate-100 text-slate-600 hover:text-[#0064AC] transition-colors cursor-pointer"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenDelete(account)}
                    disabled={isCurrentSessionUser}
                    title={
                      isCurrentSessionUser
                        ? 'Cannot delete your own active administrator account'
                        : 'Delete Account'
                    }
                    className={`p-1.5 rounded-md transition-colors ${
                      isCurrentSessionUser
                        ? 'text-slate-300 cursor-not-allowed opacity-50'
                        : 'hover:bg-red-50 text-slate-400 hover:text-red-600 cursor-pointer'
                    }`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </td>

            </tr>
          );
        }}
      />

      {/* Create / Edit Account Modal */}
      <FormModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        title={editingAccount ? 'Edit Administrative Account' : 'Provision Administrative Account'}
        subtitle="Manage credentials and administrative permissions."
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
            placeholder="e.g. Dr. Mohammed Usman or IT Administrator"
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
            placeholder="e.g. avp@su.edu.et or admin@su.edu.et"
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md text-[#1C2B39] focus:outline-hidden focus:border-[#0064AC] focus:ring-1 focus:ring-[#0064AC]"
          />
          {errors.username && (
            <p className="text-xs text-red-600 mt-1">{errors.username}</p>
          )}
        </div>

        {/* Role Dropdown */}
        <div>
          <label className="block text-xs font-semibold text-[#1C2B39] mb-1">
            Administrative Role <span className="text-red-500">*</span>
          </label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md text-[#1C2B39] focus:outline-hidden focus:border-[#0064AC] focus:ring-1 focus:ring-[#0064AC]"
          >
            {ALLOWED_ADMIN_ROLES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
          <p className="text-[11px] text-slate-400 mt-1">
            Permitted roles for System Administrator: Academic Vice President & System Administrator.
          </p>
        </div>

        {/* Password */}
        <div>
          <label className="block text-xs font-semibold text-[#1C2B39] mb-1">
            {editingAccount ? 'Reset Password (optional)' : 'Initial Password *'}
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={editingAccount ? 'Leave blank to retain current password' : 'Enter secure password'}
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
        title="Delete Administrative Account"
        message="Are you sure you want to delete this administrative account? The user will immediately lose access to the system."
        itemName={accountToDelete ? `${accountToDelete.fullName} (${accountToDelete.username} - ${accountToDelete.role})` : ''}
      />

    </div>
  );
};

export default SystemAdminAccountManagementPage;
