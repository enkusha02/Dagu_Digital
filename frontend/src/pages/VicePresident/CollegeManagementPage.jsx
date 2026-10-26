import React, { useState, useMemo } from 'react';
import { Edit2, Trash2, School, Plus, AlertCircle } from 'lucide-react';
import DataTable from '../../components/DataTable';
import FormModal from '../../components/FormModal';
import ConfirmDeleteDialog from '../../components/ConfirmDeleteDialog';
import AlertNotification from '../../components/AlertNotification';
import { createCollege, updateCollege, deleteCollege } from '../../services/api';

/**
 * CollegeManagementPage Component
 * Manages colleges and schools of Semera University.
 * Prevents duplicate names and protects against deleting colleges with active departments.
 */
export const CollegeManagementPage = ({
  colleges = [],
  setColleges,
  departments = [],
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [notification, setNotification] = useState(null);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingCollege, setEditingCollege] = useState(null);
  const [collegeToDelete, setCollegeToDelete] = useState(null);

  // Form Fields
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState({});

  // Filter colleges by name or description
  const filteredColleges = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return colleges;
    return colleges.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        (c.description && c.description.toLowerCase().includes(q))
    );
  }, [colleges, searchQuery]);

  const handleOpenCreate = () => {
    setEditingCollege(null);
    setName('');
    setDescription('');
    setErrors({});
    setIsFormModalOpen(true);
  };

  const handleOpenEdit = (college) => {
    setEditingCollege(college);
    setName(college.name);
    setDescription(college.description || '');
    setErrors({});
    setIsFormModalOpen(true);
  };

  const handleOpenDelete = (college) => {
    // Check if any departments are assigned to this college/school
    const assignedDepts = departments.filter(
      (d) => String(d.collegeId) === String(college.id)
    );

    if (assignedDepts.length > 0) {
      const deptListStr = assignedDepts.map((d) => d.name).slice(0, 3).join(', ');
      const moreCount = assignedDepts.length > 3 ? ` and ${assignedDepts.length - 3} more` : '';
      setNotification({
        type: 'warning',
        message: `Cannot delete "${college.name}" because ${assignedDepts.length} department(s) are assigned to it (${deptListStr}${moreCount}). Please reassign or delete those departments first.`,
      });
      return;
    }

    setCollegeToDelete(college);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (collegeToDelete) {
      const deletedName = collegeToDelete.name;
      try {
        await deleteCollege(collegeToDelete.id);
        setColleges((prev) => prev.filter((c) => c.id !== collegeToDelete.id));
        setIsDeleteModalOpen(false);
        setCollegeToDelete(null);
        setNotification({
          type: 'success',
          message: `College/School "${deletedName}" was deleted successfully.`,
        });
      } catch (err) {
        setNotification({
          type: 'error',
          message: err.data?.message || err.message || 'Failed to delete college.',
        });
        setIsDeleteModalOpen(false);
        setCollegeToDelete(null);
      }
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedDesc = description.trim();

    const newErrors = {};
    if (!trimmedName) newErrors.name = 'College/School Name is required.';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (editingCollege) {
      try {
        const res = await updateCollege(editingCollege.id, {
          name: trimmedName,
          description: trimmedDesc,
        });
        if (res.success && res.data) {
          setColleges((prev) =>
            prev.map((c) => (c.id === editingCollege.id ? res.data : c))
          );
          setNotification({
            type: 'success',
            message: res.message || `College/School "${trimmedName}" updated successfully.`,
          });
          setIsFormModalOpen(false);
        }
      } catch (err) {
        if (err.status === 409) {
          setErrors({ name: err.data?.message || 'College/School name already exists.' });
        } else {
          setNotification({
            type: 'error',
            message: err.data?.message || err.message || 'Failed to update college.',
          });
        }
      }
    } else {
      try {
        const res = await createCollege({
          name: trimmedName,
          description: trimmedDesc,
        });
        if (res.success && res.data) {
          setColleges((prev) => [res.data, ...prev]);
          setNotification({
            type: 'success',
            message: res.message || `College/School "${trimmedName}" created successfully.`,
          });
          setIsFormModalOpen(false);
        }
      } catch (err) {
        if (err.status === 409) {
          setErrors({ name: err.data?.message || 'College/School name already exists.' });
        } else {
          setNotification({
            type: 'error',
            message: err.data?.message || err.message || 'Failed to create college.',
          });
        }
      }
    }
  };

  const columns = [
    { header: 'College / School Name' },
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
        title="College & School Management"
        subtitle="Manage faculties, colleges, and academic schools across Semera University."
        searchPlaceholder="Search colleges by name or keywords..."
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        onAddNew={handleOpenCreate}
        addNewLabel="Add College/School"
        columns={columns}
        data={filteredColleges}
        emptyMessage="No colleges or schools registered yet in local storage. Click 'Add College/School' to create one."
        renderRow={(college) => (
          <tr key={college.id} className="hover:bg-slate-50/80 transition-colors">

            {/* College Name */}
            <td className="py-3.5 px-4 sm:px-6">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-md bg-[#EBF5EE] text-[#1B813E] flex items-center justify-center flex-shrink-0">
                  <School className="w-4 h-4" />
                </div>
                <span className="font-bold text-[#063D69] text-sm">
                  {college.name}
                </span>
              </div>
            </td>

            {/* Description */}
            <td className="py-3.5 px-4 sm:px-6 text-xs text-slate-600 max-w-md">
              {college.description || <span className="text-slate-400 italic">No description provided</span>}
            </td>

            {/* Actions */}
            <td className="py-3.5 px-4 sm:px-6 text-right">
              <div className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleOpenEdit(college)}
                  title="Edit College"
                  className="p-1.5 rounded-md hover:bg-slate-100 text-slate-600 hover:text-[#0064AC] transition-colors cursor-pointer"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenDelete(college)}
                  title="Delete College"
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
        title={editingCollege ? 'Edit College / School' : 'Add New College / School'}
        subtitle="Specify institutional college name and administrative description."
        onSubmit={handleFormSubmit}
        submitLabel={editingCollege ? 'Update College' : 'Add College'}
      >
        <div>
          <label className="block text-xs font-semibold text-[#1C2B39] mb-1">
            College / School Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. College of Engineering and Technology"
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md text-[#1C2B39] focus:outline-hidden focus:border-[#0064AC] focus:ring-1 focus:ring-[#0064AC]"
          />
          {errors.name && (
            <p className="text-xs text-red-600 mt-1">{errors.name}</p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#1C2B39] mb-1">
            Description
          </label>
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g. Houses computer science, civil, electrical, and mechanical disciplines..."
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-md text-[#1C2B39] focus:outline-hidden focus:border-[#0064AC] focus:ring-1 focus:ring-[#0064AC]"
          />
        </div>
      </FormModal>

      {/* Delete Confirmation */}
      <ConfirmDeleteDialog
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete College / School"
        message="Are you sure you want to delete this college? Associated departments and assigned faculty should be updated accordingly."
        itemName={collegeToDelete ? collegeToDelete.name : ''}
      />

    </div>
  );
};

export default CollegeManagementPage;
