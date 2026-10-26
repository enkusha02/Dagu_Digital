/**
 * api.js
 * Frontend Service adapter for Digital Dagu Academic Information Management System.
 * Delegates all authentication, accounts, colleges, departments, staff, and dashboard
 * operations to browser localStorage (storageService.js).
 * 
 * Works 100% offline and in-browser with zero backend or database dependency.
 */

import {
  authenticateDemoUser,
  getStoredAuthUser,
  setStoredAuthUser,
  clearStoredAuthSession,
  getStoredAccounts,
  createStoredAccount,
  updateStoredAccount,
  deleteStoredAccount,
  getStoredColleges,
  createStoredCollege,
  updateStoredCollege,
  deleteStoredCollege,
  getStoredDepartments,
  createStoredDepartment,
  updateStoredDepartment,
  deleteStoredDepartment,
  getStoredStaff,
  createStoredStaff,
  updateStoredStaff,
  deleteStoredStaff,
  getStoredDashboardStats,
  DEMO_CREDENTIALS,
  initializeStorage,
} from './storageService';

// Ensure storage is seeded on startup
initializeStorage();

// Token & Session Storage Helpers
export function getAuthToken() {
  const user = getStoredAuthUser();
  return user ? 'demo_local_storage_token' : null;
}

export function setAuthToken() {
  // Maintained for backwards compatibility
}

export function getAuthUser() {
  return getStoredAuthUser();
}

export function setAuthUser(user) {
  setStoredAuthUser(user);
}

export function clearAuthSession() {
  clearStoredAuthSession();
}

// -------------------------------------------------------------
// Authentication
// -------------------------------------------------------------

export async function login({ identifier, username, password, role }) {
  const result = authenticateDemoUser({ identifier, username, password, role });
  if (!result.success) {
    const error = new Error(result.message);
    error.status = 401;
    error.data = { message: result.message };
    throw error;
  }
  return {
    success: true,
    message: result.message,
    token: 'demo_local_storage_token',
    user: result.user,
  };
}

export async function getProfile() {
  const user = getStoredAuthUser();
  if (!user) {
    throw new Error('No active session.');
  }
  return {
    success: true,
    user,
  };
}

// -------------------------------------------------------------
// Dashboard Statistics
// -------------------------------------------------------------

export async function getDashboardStats() {
  const stats = getStoredDashboardStats();
  return {
    success: true,
    data: stats,
  };
}

// -------------------------------------------------------------
// Accounts Operations (Academic Vice President)
// -------------------------------------------------------------

export async function getAccounts(search = '') {
  const data = getStoredAccounts(search);
  return {
    success: true,
    data,
  };
}

export async function createAccount(data) {
  try {
    const newAccount = createStoredAccount(data);
    return {
      success: true,
      message: `Account "${newAccount.fullName}" created successfully.`,
      data: newAccount,
    };
  } catch (err) {
    const error = new Error(err.message);
    error.status = 409;
    error.data = { message: err.message };
    throw error;
  }
}

export async function updateAccount(id, data) {
  try {
    const updated = updateStoredAccount(id, data);
    return {
      success: true,
      message: `Account "${updated.fullName}" updated successfully.`,
      data: updated,
    };
  } catch (err) {
    const error = new Error(err.message);
    error.status = 409;
    error.data = { message: err.message };
    throw error;
  }
}

export async function deleteAccount(id) {
  try {
    deleteStoredAccount(id);
    return {
      success: true,
      message: 'Account deleted successfully.',
    };
  } catch (err) {
    const error = new Error(err.message);
    error.status = 400;
    error.data = { message: err.message };
    throw error;
  }
}

// -------------------------------------------------------------
// Colleges Operations
// -------------------------------------------------------------

export async function getColleges(search = '') {
  const data = getStoredColleges(search);
  return {
    success: true,
    data,
  };
}

export async function createCollege(data) {
  try {
    const newCollege = createStoredCollege(data);
    return {
      success: true,
      message: `College/School "${newCollege.name}" created successfully.`,
      data: newCollege,
    };
  } catch (err) {
    const error = new Error(err.message);
    error.status = 409;
    error.data = { message: err.message };
    throw error;
  }
}

export async function updateCollege(id, data) {
  try {
    const updated = updateStoredCollege(id, data);
    return {
      success: true,
      message: `College/School "${updated.name}" updated successfully.`,
      data: updated,
    };
  } catch (err) {
    const error = new Error(err.message);
    error.status = 409;
    error.data = { message: err.message };
    throw error;
  }
}

export async function deleteCollege(id) {
  try {
    deleteStoredCollege(id);
    return {
      success: true,
      message: 'College deleted successfully.',
    };
  } catch (err) {
    const error = new Error(err.message);
    error.status = 400;
    error.data = { message: err.message };
    throw error;
  }
}

// -------------------------------------------------------------
// Departments Operations
// -------------------------------------------------------------

export async function getDepartments(search = '', collegeId = '') {
  const data = getStoredDepartments(search, collegeId);
  return {
    success: true,
    data,
  };
}

export async function createDepartment(data) {
  try {
    const newDept = createStoredDepartment(data);
    return {
      success: true,
      message: `Department "${newDept.name}" created successfully.`,
      data: newDept,
    };
  } catch (err) {
    const error = new Error(err.message);
    error.status = 409;
    error.data = { message: err.message };
    throw error;
  }
}

export async function updateDepartment(id, data) {
  try {
    const updated = updateStoredDepartment(id, data);
    return {
      success: true,
      message: `Department "${updated.name}" updated successfully.`,
      data: updated,
    };
  } catch (err) {
    const error = new Error(err.message);
    error.status = 409;
    error.data = { message: err.message };
    throw error;
  }
}

export async function deleteDepartment(id) {
  try {
    deleteStoredDepartment(id);
    return {
      success: true,
      message: 'Department deleted successfully.',
    };
  } catch (err) {
    const error = new Error(err.message);
    error.status = 400;
    error.data = { message: err.message };
    throw error;
  }
}

// -------------------------------------------------------------
// Staff Operations (Department Head Portal)
// -------------------------------------------------------------

export async function getStaff(deptId = '') {
  const data = getStoredStaff(deptId);
  return {
    success: true,
    data,
  };
}

export async function createStaff(data) {
  const newStaff = createStoredStaff(data);
  return {
    success: true,
    message: `Staff member "${newStaff.fullName}" enrolled successfully.`,
    data: newStaff,
  };
}

export async function updateStaff(id, data) {
  const updated = updateStoredStaff(id, data);
  return {
    success: true,
    message: `Staff member "${updated.fullName}" updated successfully.`,
    data: updated,
  };
}

export async function deleteStaff(id) {
  deleteStoredStaff(id);
  return {
    success: true,
    message: 'Staff member record deleted.',
  };
}

export { DEMO_CREDENTIALS };
