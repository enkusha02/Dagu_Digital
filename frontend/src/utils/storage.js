/**
 * storage.js
 * Browser localStorage utility for Semera University's Digital Dagu AIMS.
 * Synchronized with storageService.js.
 * All records strictly use generic academic designations (no real person names).
 */

export {
  STORAGE_KEYS,
  DEMO_CREDENTIALS,
  getStoredAuthUser as getStoredSession,
  setStoredAuthUser as saveStoredSession,
  clearStoredAuthSession as clearStoredSession,
  getStoredAccounts,
  getStoredColleges,
  getStoredDepartments,
  getStoredStaff,
  createStoredAccount,
  updateStoredAccount,
  deleteStoredAccount,
  createStoredCollege,
  updateStoredCollege,
  deleteStoredCollege,
  createStoredDepartment,
  updateStoredDepartment,
  deleteStoredDepartment,
  createStoredStaff,
  updateStoredStaff,
  deleteStoredStaff,
  getStoredDashboardStats,
  initializeStorage as initializeStorageDefaults,
} from '../services/storageService';
