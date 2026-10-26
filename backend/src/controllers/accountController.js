/**
 * accountController.js
 * User Account Management Controller
 * 
 * Note: Database connection is currently disabled as requested.
 * All application operations currently execute through browser localStorage.
 * 
 * When integrating XAMPP MySQL later:
 * Re-connect query() calls to 'users' table.
 */

export async function getAccounts(req, res) {
  return res.status(200).json({
    success: true,
    count: 0,
    data: [],
    message: 'Accounts are managed via browser localStorage in standalone mode.',
  });
}

export async function createAccount(req, res) {
  const { fullName, username, role, collegeId, departmentId, password } = req.body;
  const newAccount = {
    id: `acc_${Date.now().toString(36)}`,
    fullName: (fullName || '').trim(),
    username: (username || '').trim().toLowerCase(),
    role,
    collegeId: collegeId || null,
    departmentId: departmentId || null,
    createdAt: new Date().toISOString(),
  };

  return res.status(201).json({
    success: true,
    message: `Account for "${newAccount.fullName}" created successfully.`,
    data: newAccount,
  });
}

export async function updateAccount(req, res) {
  const { id } = req.params;
  const { fullName, username, role, collegeId, departmentId } = req.body;
  const updatedAccount = {
    id,
    fullName: (fullName || '').trim(),
    username: (username || '').trim().toLowerCase(),
    role,
    collegeId: collegeId || null,
    departmentId: departmentId || null,
    updatedAt: new Date().toISOString(),
  };

  return res.status(200).json({
    success: true,
    message: `Account for "${updatedAccount.fullName}" updated successfully.`,
    data: updatedAccount,
  });
}

export async function deleteAccount(req, res) {
  const { id } = req.params;
  return res.status(200).json({
    success: true,
    message: `Account ${id} deleted successfully.`,
  });
}
