/**
 * collegeController.js
 * College & School Management Controller
 * 
 * Note: Database connection is currently disabled as requested.
 * All application operations currently execute through browser localStorage.
 * 
 * When integrating XAMPP MySQL later:
 * Re-connect query() calls to 'colleges' table.
 */

export async function getColleges(req, res) {
  return res.status(200).json({
    success: true,
    count: 0,
    data: [],
    message: 'Colleges are managed via browser localStorage in standalone mode.',
  });
}

export async function createCollege(req, res) {
  const { name, description } = req.body;
  const newCollege = {
    id: `col_${Date.now().toString(36)}`,
    name: (name || '').trim(),
    description: (description || '').trim(),
    createdAt: new Date().toISOString(),
  };

  return res.status(201).json({
    success: true,
    message: `College "${newCollege.name}" created successfully.`,
    data: newCollege,
  });
}

export async function updateCollege(req, res) {
  const { id } = req.params;
  const { name, description } = req.body;
  const updatedCollege = {
    id,
    name: (name || '').trim(),
    description: (description || '').trim(),
    updatedAt: new Date().toISOString(),
  };

  return res.status(200).json({
    success: true,
    message: `College "${updatedCollege.name}" updated successfully.`,
    data: updatedCollege,
  });
}

export async function deleteCollege(req, res) {
  const { id } = req.params;
  return res.status(200).json({
    success: true,
    message: `College ${id} deleted successfully.`,
  });
}
