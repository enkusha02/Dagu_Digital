/**
 * storageService.js
 * Browser localStorage Data Management Service for Semera University Digital Dagu AIMS.
 * 
 * Strict Zero-Mock Policy:
 * - NO pre-seeded mock colleges, departments, accounts, or staff.
 * - All table data, dashboard counters, and records come EXCLUSIVELY from what is saved in browser localStorage.
 * - Demo login credentials for the 4 core roles are hardcoded strictly for authentication so users can access the system.
 */

const STORAGE_KEYS = {
  ACCOUNTS: 'dagu_aims_accounts_v6',
  COLLEGES: 'dagu_aims_colleges_v6',
  DEPARTMENTS: 'dagu_aims_departments_v6',
  STAFF: 'dagu_aims_staff_v6',
  AUTH_USER: 'dagu_aims_auth_user_v6',
};

// -------------------------------------------------------------
// Hardcoded Generic Demo Credentials for Role Login
// (Used strictly for authenticating portal access; not treated as mock records)
// -------------------------------------------------------------
export const DEMO_CREDENTIALS = [
  {
    role: 'Academic Vice President',
    fullName: 'Academic Vice President',
    email: 'avp@semera.edu.et',
    password: 'DemoPassword2026!',
    collegeId: null,
    departmentId: null,
  },
  {
    role: 'System Administrator',
    fullName: 'System Administrator',
    email: 'admin@semera.edu.et',
    password: 'DemoPassword2026!',
    collegeId: null,
    departmentId: null,
  },
  {
    role: 'College/School Dean',
    fullName: 'College/School Dean',
    email: 'dean@semera.edu.et',
    password: 'DemoPassword2026!',
    collegeId: null,
    departmentId: null,
  },
  {
    role: 'Department Head',
    fullName: 'Department Head',
    email: 'depthead@semera.edu.et',
    password: 'DemoPassword2026!',
    collegeId: null,
    departmentId: null,
  },
];

// -------------------------------------------------------------
// All initial datasets start EMPTY (Zero mock data)
// -------------------------------------------------------------
const INITIAL_COLLEGES = [];
const INITIAL_DEPARTMENTS = [];
const INITIAL_ACCOUNTS = [];
const INITIAL_STAFF = [];

// Helper to safely read JSON from localStorage
function readStorage(key, defaultValue = []) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return defaultValue;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : (parsed || defaultValue);
  } catch (err) {
    console.warn(`[StorageService] Error reading key "${key}":`, err);
    return defaultValue;
  }
}

// Helper to write JSON to localStorage
function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error(`[StorageService] Error writing key "${key}":`, err);
  }
}

/**
 * Initialize storage and purge any legacy mock data keys
 */
export function initializeStorage() {
  if (typeof window === 'undefined' || !window.localStorage) return;

  // Purge older mock-data storage keys so no previous mock data lingers in browser
  const legacyKeys = [
    'dagu_accounts', 'dagu_colleges', 'dagu_departments', 'dagu_staff', 'dagu_session',
    'dagu_aims_accounts_v2', 'dagu_aims_colleges_v2', 'dagu_aims_departments_v2', 'dagu_aims_staff_v2', 'dagu_aims_auth_user_v2',
    'dagu_aims_accounts_v3', 'dagu_aims_colleges_v3', 'dagu_aims_departments_v3', 'dagu_aims_staff_v3', 'dagu_aims_auth_user_v3',
    'dagu_aims_accounts_v4', 'dagu_aims_colleges_v4', 'dagu_aims_departments_v4', 'dagu_aims_staff_v4', 'dagu_aims_auth_user_v4',
    'dagu_aims_accounts_v5', 'dagu_aims_colleges_v5', 'dagu_aims_departments_v5', 'dagu_aims_staff_v5', 'dagu_aims_auth_user_v5',
  ];

  for (const k of legacyKeys) {
    if (localStorage.getItem(k) !== null) {
      localStorage.removeItem(k);
    }
  }

  // Ensure current storage keys are initialized as clean empty arrays
  if (localStorage.getItem(STORAGE_KEYS.COLLEGES) === null) {
    writeStorage(STORAGE_KEYS.COLLEGES, INITIAL_COLLEGES);
  }
  if (localStorage.getItem(STORAGE_KEYS.DEPARTMENTS) === null) {
    writeStorage(STORAGE_KEYS.DEPARTMENTS, INITIAL_DEPARTMENTS);
  }
  if (localStorage.getItem(STORAGE_KEYS.ACCOUNTS) === null) {
    writeStorage(STORAGE_KEYS.ACCOUNTS, INITIAL_ACCOUNTS);
  }
  if (localStorage.getItem(STORAGE_KEYS.STAFF) === null) {
    writeStorage(STORAGE_KEYS.STAFF, INITIAL_STAFF);
  }
}

// Auto-run cleanup and initialization immediately
initializeStorage();

// -------------------------------------------------------------
// Authentication & Session
// -------------------------------------------------------------

export function getStoredAuthUser() {
  return readStorage(STORAGE_KEYS.AUTH_USER, null);
}

export function setStoredAuthUser(user) {
  if (user) {
    writeStorage(STORAGE_KEYS.AUTH_USER, user);
  } else {
    localStorage.removeItem(STORAGE_KEYS.AUTH_USER);
  }
}

export function clearStoredAuthSession() {
  localStorage.removeItem(STORAGE_KEYS.AUTH_USER);
}

/**
 * Authenticates user credentials against localStorage accounts OR hardcoded demo credentials
 */
export function authenticateDemoUser({ role, identifier, username, password }) {
  const loginIdentifier = (identifier || username || '').trim().toLowerCase();
  const accounts = getStoredAccounts();

  // 1. Check if user created an account in localStorage that matches
  let matched = accounts.find((acc) => acc.username.toLowerCase() === loginIdentifier);

  // 2. If not found in stored accounts, check the hardcoded generic demo credentials
  if (!matched) {
    matched = DEMO_CREDENTIALS.find(
      (demo) =>
        demo.email.toLowerCase() === loginIdentifier ||
        (demo.role === 'System Administrator' &&
          (loginIdentifier === 'admin' ||
            loginIdentifier === 'sysadmin@semera.edu.et' ||
            loginIdentifier === 'admin@semera.edu.et'))
    );
  }

  if (!matched) {
    return {
      success: false,
      message: 'Account not found. Please verify your username or institutional email.',
    };
  }

  // Verify password
  if (matched.password !== password) {
    return {
      success: false,
      message: 'Invalid password. Please check your credentials.',
    };
  }

  // Verify role
  if (role && matched.role !== role) {
    return {
      success: false,
      message: `Role mismatch: This account has the role "${matched.role}". Please select "${matched.role}" in the dropdown.`,
    };
  }

  const userSession = {
    id: matched.id || `demo_${matched.role.toLowerCase().replace(/[^a-z0-9]/g, '_')}`,
    fullName: matched.fullName,
    username: matched.username || matched.email,
    role: matched.role,
    collegeId: matched.collegeId || null,
    collegeName: matched.collegeName || null,
    departmentId: matched.departmentId || null,
    departmentName: matched.departmentName || null,
  };

  setStoredAuthUser(userSession);

  return {
    success: true,
    message: `Welcome, ${matched.fullName}! Login successful.`,
    user: userSession,
  };
}

// -------------------------------------------------------------
// Accounts Operations (Academic Vice President CRUD)
// -------------------------------------------------------------

export function getStoredAccounts(search = '') {
  initializeStorage();
  const accounts = readStorage(STORAGE_KEYS.ACCOUNTS, INITIAL_ACCOUNTS);
  const q = search.trim().toLowerCase();
  if (!q) return accounts;

  return accounts.filter((a) => {
    return (
      a.fullName?.toLowerCase().includes(q) ||
      a.username?.toLowerCase().includes(q) ||
      a.role?.toLowerCase().includes(q) ||
      (a.collegeName && a.collegeName.toLowerCase().includes(q)) ||
      (a.departmentName && a.departmentName.toLowerCase().includes(q))
    );
  });
}

export function createStoredAccount(data) {
  initializeStorage();
  const accounts = readStorage(STORAGE_KEYS.ACCOUNTS, INITIAL_ACCOUNTS);

  // Check unique username
  const existing = accounts.find(
    (a) => a.username?.toLowerCase() === data.username.trim().toLowerCase()
  );
  if (existing) {
    throw new Error(`An account with username/email "${data.username.trim()}" already exists.`);
  }

  const colleges = getStoredColleges();
  const departments = getStoredDepartments();

  const collegeObj = colleges.find((c) => c.id === data.collegeId);
  const deptObj = departments.find((d) => d.id === data.departmentId);

  const newAccount = {
    id: `acc_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
    fullName: data.fullName.trim(),
    username: data.username.trim().toLowerCase(),
    password: data.password ? data.password.trim() : 'DemoPassword2026!',
    role: data.role,
    collegeId: data.collegeId || null,
    collegeName: collegeObj ? collegeObj.name : null,
    departmentId: data.departmentId || null,
    departmentName: deptObj ? deptObj.name : null,
    createdAt: new Date().toISOString(),
  };

  const updated = [newAccount, ...accounts];
  writeStorage(STORAGE_KEYS.ACCOUNTS, updated);
  return newAccount;
}

export function updateStoredAccount(id, data) {
  initializeStorage();
  const accounts = readStorage(STORAGE_KEYS.ACCOUNTS, INITIAL_ACCOUNTS);
  const index = accounts.findIndex((a) => a.id === id);

  if (index === -1) {
    throw new Error('Account record not found.');
  }

  // Check username uniqueness if changed
  if (data.username) {
    const conflict = accounts.find(
      (a) => a.id !== id && a.username?.toLowerCase() === data.username.trim().toLowerCase()
    );
    if (conflict) {
      throw new Error(`Username/email "${data.username.trim()}" is already assigned to another account.`);
    }
  }

  const colleges = getStoredColleges();
  const departments = getStoredDepartments();

  const collegeObj = data.collegeId ? colleges.find((c) => c.id === data.collegeId) : null;
  const deptObj = data.departmentId ? departments.find((d) => d.id === data.departmentId) : null;

  const current = accounts[index];
  const updatedAccount = {
    ...current,
    fullName: data.fullName !== undefined ? data.fullName.trim() : current.fullName,
    username: data.username !== undefined ? data.username.trim().toLowerCase() : current.username,
    role: data.role !== undefined ? data.role : current.role,
    collegeId: data.collegeId !== undefined ? (data.collegeId || null) : current.collegeId,
    collegeName: collegeObj ? collegeObj.name : (data.collegeId === null ? null : current.collegeName),
    departmentId: data.departmentId !== undefined ? (data.departmentId || null) : current.departmentId,
    departmentName: deptObj ? deptObj.name : (data.departmentId === null ? null : current.departmentName),
    password: data.password ? data.password.trim() : current.password,
    updatedAt: new Date().toISOString(),
  };

  accounts[index] = updatedAccount;
  writeStorage(STORAGE_KEYS.ACCOUNTS, accounts);
  return updatedAccount;
}

export function deleteStoredAccount(id) {
  initializeStorage();
  const accounts = readStorage(STORAGE_KEYS.ACCOUNTS, INITIAL_ACCOUNTS);
  const target = accounts.find((a) => a.id === id);

  if (!target) {
    throw new Error('Account record not found.');
  }

  if (target.role === 'Academic Vice President') {
    throw new Error('The primary Academic Vice President account cannot be deleted.');
  }

  const filtered = accounts.filter((a) => a.id !== id);
  writeStorage(STORAGE_KEYS.ACCOUNTS, filtered);
  return true;
}

// -------------------------------------------------------------
// Colleges Operations (Only data saved in localStorage)
// -------------------------------------------------------------

export function getStoredColleges(search = '') {
  initializeStorage();
  const colleges = readStorage(STORAGE_KEYS.COLLEGES, INITIAL_COLLEGES);
  const q = search.trim().toLowerCase();
  if (!q) return colleges;

  return colleges.filter((c) => {
    return (
      c.name?.toLowerCase().includes(q) ||
      (c.description && c.description.toLowerCase().includes(q))
    );
  });
}

export function createStoredCollege(data) {
  initializeStorage();
  const colleges = readStorage(STORAGE_KEYS.COLLEGES, INITIAL_COLLEGES);

  const existing = colleges.find(
    (c) => c.name?.toLowerCase() === data.name.trim().toLowerCase()
  );
  if (existing) {
    throw new Error(`A college or school named "${data.name.trim()}" already exists.`);
  }

  const newCollege = {
    id: `col_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
    name: data.name.trim(),
    description: data.description ? data.description.trim() : '',
    establishedYear: data.establishedYear || new Date().getFullYear().toString(),
    createdAt: new Date().toISOString(),
  };

  const updated = [newCollege, ...colleges];
  writeStorage(STORAGE_KEYS.COLLEGES, updated);
  return newCollege;
}

export function updateStoredCollege(id, data) {
  initializeStorage();
  const colleges = readStorage(STORAGE_KEYS.COLLEGES, INITIAL_COLLEGES);
  const index = colleges.findIndex((c) => c.id === id);

  if (index === -1) {
    throw new Error('College record not found.');
  }

  if (data.name) {
    const conflict = colleges.find(
      (c) => c.id !== id && c.name?.toLowerCase() === data.name.trim().toLowerCase()
    );
    if (conflict) {
      throw new Error(`A college or school named "${data.name.trim()}" already exists.`);
    }
  }

  const current = colleges[index];
  const updatedCollege = {
    ...current,
    name: data.name ? data.name.trim() : current.name,
    description: data.description !== undefined ? data.description.trim() : current.description,
    updatedAt: new Date().toISOString(),
  };

  colleges[index] = updatedCollege;
  writeStorage(STORAGE_KEYS.COLLEGES, colleges);

  // Synchronize collegeName across departments and accounts
  const departments = readStorage(STORAGE_KEYS.DEPARTMENTS, INITIAL_DEPARTMENTS);
  let deptChanged = false;
  const updatedDepartments = departments.map((d) => {
    if (d.collegeId === id) {
      deptChanged = true;
      return { ...d, collegeName: updatedCollege.name };
    }
    return d;
  });
  if (deptChanged) {
    writeStorage(STORAGE_KEYS.DEPARTMENTS, updatedDepartments);
  }

  const accounts = readStorage(STORAGE_KEYS.ACCOUNTS, INITIAL_ACCOUNTS);
  let accChanged = false;
  const updatedAccounts = accounts.map((a) => {
    if (a.collegeId === id) {
      accChanged = true;
      return { ...a, collegeName: updatedCollege.name };
    }
    return a;
  });
  if (accChanged) {
    writeStorage(STORAGE_KEYS.ACCOUNTS, updatedAccounts);
  }

  return updatedCollege;
}

export function deleteStoredCollege(id) {
  initializeStorage();
  const colleges = readStorage(STORAGE_KEYS.COLLEGES, INITIAL_COLLEGES);
  const departments = readStorage(STORAGE_KEYS.DEPARTMENTS, INITIAL_DEPARTMENTS);

  // Check if active departments belong to this college
  const assignedDepts = departments.filter((d) => d.collegeId === id);
  if (assignedDepts.length > 0) {
    throw new Error(
      `Cannot delete college: ${assignedDepts.length} department(s) are actively linked to it. Please reassign or delete those departments first.`
    );
  }

  const filtered = colleges.filter((c) => c.id !== id);
  writeStorage(STORAGE_KEYS.COLLEGES, filtered);
  return true;
}

// -------------------------------------------------------------
// Departments Operations (Only data saved in localStorage)
// -------------------------------------------------------------

export function getStoredDepartments(search = '', collegeId = '') {
  initializeStorage();
  const departments = readStorage(STORAGE_KEYS.DEPARTMENTS, INITIAL_DEPARTMENTS);
  const q = search.trim().toLowerCase();

  return departments.filter((d) => {
    const matchesCollege = !collegeId || String(d.collegeId) === String(collegeId);
    const matchesSearch =
      !q ||
      d.name?.toLowerCase().includes(q) ||
      (d.collegeName && d.collegeName.toLowerCase().includes(q)) ||
      (d.description && d.description.toLowerCase().includes(q));

    return matchesCollege && matchesSearch;
  });
}

export function createStoredDepartment(data) {
  initializeStorage();
  const departments = readStorage(STORAGE_KEYS.DEPARTMENTS, INITIAL_DEPARTMENTS);
  const colleges = getStoredColleges();

  const collegeObj = colleges.find((c) => c.id === data.collegeId);
  if (!collegeObj) {
    throw new Error('Please select a valid parent college for this department.');
  }

  // Check unique department name in college
  const duplicate = departments.find(
    (d) =>
      d.collegeId === data.collegeId &&
      d.name?.toLowerCase() === data.name.trim().toLowerCase()
  );
  if (duplicate) {
    throw new Error(`A department named "${data.name.trim()}" already exists in ${collegeObj.name}.`);
  }

  const newDept = {
    id: `dept_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
    name: data.name.trim(),
    collegeId: data.collegeId,
    collegeName: collegeObj.name,
    description: data.description ? data.description.trim() : '',
    createdAt: new Date().toISOString(),
  };

  const updated = [newDept, ...departments];
  writeStorage(STORAGE_KEYS.DEPARTMENTS, updated);
  return newDept;
}

export function updateStoredDepartment(id, data) {
  initializeStorage();
  const departments = readStorage(STORAGE_KEYS.DEPARTMENTS, INITIAL_DEPARTMENTS);
  const index = departments.findIndex((d) => d.id === id);

  if (index === -1) {
    throw new Error('Department record not found.');
  }

  const colleges = getStoredColleges();
  const collegeObj = data.collegeId
    ? colleges.find((c) => c.id === data.collegeId)
    : colleges.find((c) => c.id === departments[index].collegeId);

  // Check uniqueness
  if (data.name) {
    const conflict = departments.find(
      (d) =>
        d.id !== id &&
        d.collegeId === (data.collegeId || departments[index].collegeId) &&
        d.name?.toLowerCase() === data.name.trim().toLowerCase()
    );
    if (conflict) {
      throw new Error(`Department "${data.name.trim()}" already exists under this college.`);
    }
  }

  const current = departments[index];
  const updatedDept = {
    ...current,
    name: data.name ? data.name.trim() : current.name,
    collegeId: data.collegeId || current.collegeId,
    collegeName: collegeObj ? collegeObj.name : current.collegeName,
    description: data.description !== undefined ? data.description.trim() : current.description,
    updatedAt: new Date().toISOString(),
  };

  departments[index] = updatedDept;
  writeStorage(STORAGE_KEYS.DEPARTMENTS, departments);

  // Synchronize departmentName across accounts
  const accounts = readStorage(STORAGE_KEYS.ACCOUNTS, INITIAL_ACCOUNTS);
  let accChanged = false;
  const updatedAccounts = accounts.map((a) => {
    if (a.departmentId === id) {
      accChanged = true;
      return {
        ...a,
        departmentName: updatedDept.name,
        collegeId: updatedDept.collegeId,
        collegeName: updatedDept.collegeName,
      };
    }
    return a;
  });
  if (accChanged) {
    writeStorage(STORAGE_KEYS.ACCOUNTS, updatedAccounts);
  }

  return updatedDept;
}

export function deleteStoredDepartment(id) {
  initializeStorage();
  const departments = readStorage(STORAGE_KEYS.DEPARTMENTS, INITIAL_DEPARTMENTS);
  const filtered = departments.filter((d) => d.id !== id);
  writeStorage(STORAGE_KEYS.DEPARTMENTS, filtered);
  return true;
}

// -------------------------------------------------------------
// Staff Operations (Only data saved in localStorage)
// -------------------------------------------------------------

export function getStoredStaff(departmentId = '') {
  initializeStorage();
  const staff = readStorage(STORAGE_KEYS.STAFF, INITIAL_STAFF);
  if (!departmentId) return staff;
  return staff.filter((s) => s.departmentId === departmentId);
}

export function setStoredStaff(staffList) {
  writeStorage(STORAGE_KEYS.STAFF, staffList);
}

export function createStoredStaff(data) {
  initializeStorage();
  const staff = readStorage(STORAGE_KEYS.STAFF, INITIAL_STAFF);

  const newStaff = {
    id: `st_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
    staffId: data.staffId.trim(),
    fullName: data.fullName.trim(),
    gender: data.gender || 'Male',
    rank: data.rank || 'Lecturer',
    qualification: data.qualification || 'BSc Degree',
    specialization: data.specialization.trim(),
    email: data.email.trim().toLowerCase(),
    phone: data.phone ? data.phone.trim() : '',
    office: data.office ? data.office.trim() : 'Department Office',
    employmentType: data.employmentType || 'Full-time',
    status: data.status || 'Active',
    joinYear: data.joinYear || new Date().getFullYear().toString(),
    departmentId: data.departmentId || '',
  };

  const updated = [newStaff, ...staff];
  writeStorage(STORAGE_KEYS.STAFF, updated);
  return newStaff;
}

export function updateStoredStaff(id, data) {
  initializeStorage();
  const staff = readStorage(STORAGE_KEYS.STAFF, INITIAL_STAFF);
  const index = staff.findIndex((s) => s.id === id);

  if (index === -1) {
    throw new Error('Staff record not found.');
  }

  const updatedStaff = {
    ...staff[index],
    ...data,
  };

  staff[index] = updatedStaff;
  writeStorage(STORAGE_KEYS.STAFF, staff);
  return updatedStaff;
}

export function deleteStoredStaff(id) {
  initializeStorage();
  const staff = readStorage(STORAGE_KEYS.STAFF, INITIAL_STAFF);
  const filtered = staff.filter((s) => s.id !== id);
  writeStorage(STORAGE_KEYS.STAFF, filtered);
  return true;
}

// -------------------------------------------------------------
// Dynamic Dashboard Stats (Calculated strictly from localStorage)
// -------------------------------------------------------------

export function getStoredDashboardStats() {
  initializeStorage();
  const accounts = readStorage(STORAGE_KEYS.ACCOUNTS, INITIAL_ACCOUNTS);
  const colleges = readStorage(STORAGE_KEYS.COLLEGES, INITIAL_COLLEGES);
  const departments = readStorage(STORAGE_KEYS.DEPARTMENTS, INITIAL_DEPARTMENTS);
  const staff = readStorage(STORAGE_KEYS.STAFF, INITIAL_STAFF);

  const totalVicePresidents = accounts.filter((a) => a.role === 'Academic Vice President').length;
  const totalSystemAdmins = accounts.filter((a) => a.role === 'System Administrator').length;
  const totalDeans = accounts.filter((a) => a.role === 'College/School Dean').length;
  const totalDeptHeads = accounts.filter((a) => a.role === 'Department Head').length;

  const rolesBreakdown = [
    { role: 'Academic Vice President', count: totalVicePresidents },
    { role: 'System Administrator', count: totalSystemAdmins },
    { role: 'College/School Dean', count: totalDeans },
    { role: 'Department Head', count: totalDeptHeads },
  ];

  return {
    totalUsers: accounts.length,
    totalVicePresidents,
    totalSystemAdmins,
    totalAccounts: accounts.length,
    totalColleges: colleges.length,
    totalDepartments: departments.length,
    totalStaff: staff.length,
    activeStaff: staff.filter((s) => s.status === 'Active').length,
    onLeaveStaff: staff.filter((s) => s.status === 'On Leave' || s.employmentType === 'On Study Leave').length,
    phdHolders: staff.filter((s) => s.qualification && s.qualification.toLowerCase().includes('phd')).length,
    rolesBreakdown,
  };
}
