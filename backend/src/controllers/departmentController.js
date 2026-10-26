/**
 * departmentController.js
 * Department Management Controller
 * 
 * Note: Database connection is currently disabled as requested.
 * All application operations currently execute through browser localStorage.
 * 
 * When integrating XAMPP MySQL later:
 * Re-connect query() calls to 'departments' table.
 */

export async function getDepartments(req, res) {
  return res.status(200).json({
    success: true,
    count: 0,
    data: [],
    message: 'Departments are managed via browser localStorage in standalone mode.',
  });
}

export async function createDepartment(req, res) {
  const { name, collegeId, description } = req.body;
  const newDept = {
    id: `dept_${Date.now().toString(36)}`,
    name: (name || '').trim(),
    collegeId,
    description: (description || '').trim(),
    createdAt: new Date().toISOString(),
  };

  return res.status(201).json({
    success: true,
    message: `Department "${newDept.name}" created successfully.`,
    data: newDept,
  });
}

export async function updateDepartment(req, res) {
  const { id } = req.params;
  const { name, collegeId, description } = req.body;
  const updatedDept = {
    id,
    name: (name || '').trim(),
    collegeId,
    description: (description || '').trim(),
    updatedAt: new Date().toISOString(),
  };

  return res.status(200).json({
    success: true,
    message: `Department "${updatedDept.name}" updated successfully.`,
    data: updatedDept,
  });
}

export async function deleteDepartment(req, res) {
  const { id } = req.params;
  return res.status(200).json({
    success: true,
    message: `Department ${id} deleted successfully.`,
  });
}
