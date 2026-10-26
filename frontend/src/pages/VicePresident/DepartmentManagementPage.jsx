import React, { useState, useMemo } from 'react';
import { Edit2, Trash2, BookOpen, Plus } from 'lucide-react';
import DataTable from '../../components/DataTable';
import FormModal from '../../components/FormModal';
import ConfirmDeleteDialog from '../../components/ConfirmDeleteDialog';
import AlertNotification from '../../components/AlertNotification';
import { createDepartment, updateDepartment, deleteDepartment } from '../../services/api';

/**
 * DepartmentManagementPage Component
 * Manages academic departments across Semera University.
 * Dynamically connects to colleges/schools from the colleges table.
 */
export const DepartmentManagementPage = ({
  departments = [],
  setDepartments,
  colleges = [],
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [notification, setNotification] = useState(null);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingDepartment, setEditingDepartment] = useState(null);
  const [departmentToDelete, setDepartmentToDelete] = useState(null);

  // Form Fields
  const [name, setName] = useState('');
  const [collegeId, setCollegeId] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState({});

  // Filter departments by name, college, or description
  const filteredDepartments = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return departments;
    return departments.filter(
      (d) =>
        d.name?.toLowerCase().includes(q) ||
        (d.collegeName && d.collegeName.toLowerCase().includes(q)) ||
        (d.description && d.description.toLowerCase().includes(q))
    );
  }, [departments, searchQuery]);

  const handleOpenCreate = () => {
    setEditingDepartment(null);
    setName('');
    setCollegeId(colleges.length > 0 ? colleges[0].id : '');
    setDescription('');
    setErrors({});
    setIsFormModalOpen(true);
  };

  const handleOpenEdit = (dept) => {
    setEditingDepartment(dept);
    setName(dept.name || '');
    setCollegeId(dept.collegeId || (colleges.length > 0 ? colleges[0].id : ''));
    setDescription(dept.description || '');
    setErrors({});
    setIsFormModalOpen(true);
  };

  const handleOpenDelete = (dept) => {
    setDepartmentToDelete(dept);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (departmentToDelete) {
      const deptName = departmentToDelete.name;
      try {
        await deleteDepartment(departmentToDelete.id);
        setDepartments((prev) => prev.filter((d) => d.id !== departmentToDelete.id));
        setIsDeleteModalOpen(false);
        setDepartmentToDelete(null);
        setNotification({
          type: 'success',
          message: `Department "${deptName}" was deleted successfully.`,
        });
      } catch (err) {
        setNotification({
          type: 'error',
          message: err.data?.message || err.message || 'Failed to delete department.',
        });
        setIsDeleteModalOpen(false);
        setDepartmentToDelete(null);
      }
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedDesc = description.trim();

    const newErrors = {};
    if (!trimmedName) newErrors.name = 'Department Name is required.';
    if (!collegeId) newErrors.collegeId = 'College/School selection is required.';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (editingDepartment) {
      try {
        const res = await updateDepartment(editingDepartment.id, {
          name: trimmedName,
          collegeId,
          description: trimmedDesc,
        });
        if (res.success && res.data) {
          setDepartments((prev) =>
            prev.map((d) => (d.id === editingDepartment.id ? res.data : d))
          );
          setNotification({
            type: 'success',
            message: res.message || `Department "${trimmedName}" updated successfully.`,
          });
          setIsFormModalOpen(false);
        }
      } catch (err) {
        if (err.status === 409) {
          setErrors({ name: err.data?.message || 'Department name already exists in this college.' });
        } else {
          setNotification({
            type: 'error',
            message: err.data?.message || err.message || 'Failed to update department.',
          });
        }
      }
    } else {
      try {
        const res = await createDepartment({
          name: trimmedName,
          collegeId,
          description: trimmedDesc,
        });
        if (res.success && res.data) {
          setDepartments((prev) => [res.data, ...prev]);
          setNotification({
            type: 'success',
            message: res.message || `Department "${trimmedName}" created successfully.`,
          });
          setIsFormModalOpen(false);
        }
      } catch (err) {
        if (err.status === 409) {
          setErrors({ name: err.data?.message || 'Department name already exists in this college.' });
        } else {
          setNotification({
            type: 'error',
            message: err.data?.message || err.message || 'Failed to create department.',
          });
        }
      }
    }
  };

  const columns = [
    { header: 'Department Name' },
    { header: 'College / School' },
    { header: 'Description' },
    { header: 'Actions', align: 'right' },
  ];

  return (
    <div className="space-y-6">
      {/* Feedback Banner */}
      {notification && (
        <AlertNotification
          type={notification.type}
          message={notification.message}
          onClose={() => setNotification(null)}
        />
      )}

      {/* Table */}
      <DataTable
        title="Department Management"
        subtitle="Manage academic departments and link them directly to colleges."
        searchPlaceholder="Filter departments by name or college..."
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        onAddNew={handleOpenCreate}
        addNewLabel="Add Department"
        columns={columns}
        data={filteredDepartments}
        emptyMessage="No departments registered yet in local storage. Click 'Add Department' to create one."
        renderRow={(dept) => (
          <tr key={dept.id} className="hover:bg-slate-50/80 transition-colors">
            
            {/* Department Name */}
            <td className="py-3.5 px-4 sm:px-6">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-md bg-amber-50 text-amber-700 flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-4 h-4" />
                </div>
                <span className="font-bold text-[#063D69] text-sm">
                  {dept.name}
                </span>
              </div>
            </td>

            {/* College */}
            <td className="py-3.5 px-4 sm:px-6 text-xs font-semibold text-[#0064AC]">
              {dept.collegeName}
            </td>

            {/* Description */}
            <td className="py-3.5 px-4 sm:px-6 text-xs text-slate-600 max-w-md">
              {dept.description || <span className="text-slate-400 italic">No description provided</span>}
            </td>

            {/* Actions */}
            <td className="py-3.5 px-4 sm:px-6 text-right">
              <div className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleOpenEdit(dept)}
                  title="Edit Department"
                  className="p-1.5 rounded-md hover:bg-slate-100 text-slate-600 hover:text-[#0064AC] transition-colors cursor-pointer"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenDelete(dept)}
                  title="Delete Department"
                  className="p-1.5 rounded-md hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </td>

          </tr>
        )}
      />

      {/* Form Modal */}
      <FormModal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        title={editingDepartment ? 'Edit Department' : 'Add New Department'}
        subtitle="Configure department name and parent college assignment."
        onSubmit={handleFormSubmit}
        submitLabel={editingDepartment ? 'Update Department' : 'Add Department'}
      >
        <div>
          <label className="block text-xs font-semibold text-[#1C2B39] mb-1">
            Department Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Department of Computer Science"
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md text-[#1C2B39] focus:outline-hidden focus:border-[#0064AC] focus:ring-1 focus:ring-[#0064AC]"
          />
          {errors.name && (
            <p className="text-xs text-red-600 mt-1">{errors.name}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#1C2B39] mb-1">
            College / School <span className="text-red-500">*</span>
          </label>
          <select
            value={collegeId}
            onChange={(e) => setCollegeId(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md text-[#1C2B39] focus:outline-hidden focus:border-[#0064AC] focus:ring-1 focus:ring-[#0064AC]"
          >
            {colleges.length === 0 ? (
              <option value="">No Colleges available (create one on the College page first)</option>
            ) : (
              colleges.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))
            )}
          </select>
          {errors.collegeId && (
            <p className="text-xs text-red-600 mt-1">{errors.collegeId}</p>
          )}
          <p className="text-[11px] text-slate-400 mt-1">
            Connected dynamically with colleges in College/School Management.
          </p>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#1C2B39] mb-1">
            Description
          </label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g. Offers BSc in Computer Science, software engineering and AI electives..."
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md text-[#1C2B39] focus:outline-hidden focus:border-[#0064AC] focus:ring-1 focus:ring-[#0064AC]"
          />
        </div>
      </FormModal>

      {/* Delete Confirmation */}
      <ConfirmDeleteDialog
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Department"
        message="Are you sure you want to delete this department? Any linked courses or staff will be affected."
        itemName={departmentToDelete ? `${departmentToDelete.name} (${departmentToDelete.collegeName})` : ''}
      />

    </div>
  );
};

export default DepartmentManagementPage;
