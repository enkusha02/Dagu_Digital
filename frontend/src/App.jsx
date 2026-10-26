import React, { useState, useEffect, useCallback } from 'react';
import Home from './pages/Home';
import Login from './pages/Login';
import RolePlaceholderPage from './pages/RolePlaceholderPage';
import VicePresidentLayout from './pages/VicePresident/VicePresidentLayout';
import SystemAdminLayout from './pages/SystemAdmin/SystemAdminLayout';
import DepartmentHeadLayout from './pages/DepartmentHead/DepartmentHeadLayout';
import ProgramOfficerLayout from './pages/ProgramOfficer/ProgramOfficerLayout';
import DeanLayout from './pages/Dean/DeanLayout';
import {
  login as apiLogin,
  getProfile as apiGetProfile,
  getAccounts as apiGetAccounts,
  getColleges as apiGetColleges,
  getDepartments as apiGetDepartments,
  getStaff as apiGetStaff,
  getAuthToken,
  getAuthUser,
  clearAuthSession,
} from './services/api';
import { initializeStorage, setStoredStaff } from './services/storageService';

/**
 * Main Application Component
 * Coordinates the Digital Dagu Academic Information Management System:
 * - University Home Page with institutional branding
 * - Secure Role-enabled Login Page with Public Test Credentials Display
 * - 4 Dedicated Active Portals:
 *   1. Academic Vice President (Full administrative accounts, colleges, departments CRUD)
 *   2. Academic Program Officer (Programs, curriculum standards, colleges/departments catalog)
 *   3. College/School Dean (Faculty leadership, college departments, faculty directory)
 *   4. Department Head (Department administration, faculty & staff management CRUD)
 * 
 * Operates 100% on browser localStorage.
 */
function App() {
  const [currentView, setCurrentView] = useState('home');
  const [activeRole, setActiveRole] = useState('Academic Vice President');
  const [currentUser, setCurrentUser] = useState(() => getAuthUser());
  const [loginError, setLoginError] = useState('');
  const [isAuthLoading, setIsAuthLoading] = useState(false);

  // Application Data States (Synced with browser localStorage)
  const [colleges, setColleges] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [staffList, setStaffList] = useState([]);

  // Fetch all stored data from localStorage
  const loadStoredData = useCallback(async () => {
    try {
      initializeStorage();
      const [collegesRes, deptsRes, accountsRes, staffRes] = await Promise.all([
        apiGetColleges().catch(() => ({ data: [] })),
        apiGetDepartments().catch(() => ({ data: [] })),
        apiGetAccounts().catch(() => ({ data: [] })),
        apiGetStaff().catch(() => ({ data: [] })),
      ]);

      if (collegesRes.data) setColleges(collegesRes.data);
      if (deptsRes.data) setDepartments(deptsRes.data);
      if (accountsRes.data) setAccounts(accountsRes.data);
      if (staffRes.data) setStaffList(staffRes.data);
    } catch (err) {
      console.warn('[App] LocalStorage data loading note:', err.message);
    }
  }, []);

  // Sync staffList updates to localStorage
  const handleUpdateStaffList = (updater) => {
    setStaffList((prev) => {
      const nextList = typeof updater === 'function' ? updater(prev) : updater;
      setStoredStaff(nextList);
      return nextList;
    });
  };

  // Determine dashboard view based on user role
  const getViewForRole = (role) => {
    switch (role) {
      case 'Academic Vice President':
        return 'avp_dashboard';
      case 'System Administrator':
      case 'Academic Program Officer':
        return 'sysadmin_dashboard';
      case 'College/School Dean':
        return 'dean_dashboard';
      case 'Department Head':
        return 'dept_head_dashboard';
      default:
        return 'avp_dashboard';
    }
  };

  // Restore authenticated session on initial mount
  useEffect(() => {
    async function restoreSession() {
      initializeStorage();
      const token = getAuthToken();
      const user = getAuthUser();

      if (token && user) {
        try {
          const profileRes = await apiGetProfile();
          if (profileRes.success && profileRes.user) {
            setCurrentUser(profileRes.user);
            setActiveRole(profileRes.user.role);
            setCurrentView(getViewForRole(profileRes.user.role));
          }
        } catch {
          clearAuthSession();
          setCurrentUser(null);
        }
      }

      await loadStoredData();
    }

    restoreSession();
  }, [loadStoredData]);

  // Handle Login Submission via localStorage authentication
  const handleLoginSuccess = async ({ role, identifier, username, password }) => {
    setIsAuthLoading(true);
    setLoginError('');

    try {
      const res = await apiLogin({
        identifier: identifier || username,
        username: username || identifier,
        password,
        role,
      });

      if (res.success && res.user) {
        setCurrentUser(res.user);
        setActiveRole(res.user.role);

        // Refresh all state from localStorage
        await loadStoredData();

        setCurrentView(getViewForRole(res.user.role));
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch (error) {
      const errorMsg = error.data?.message || error.message || 'Login failed. Please check your demo credentials.';
      setLoginError(errorMsg);
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleLogout = () => {
    clearAuthSession();
    setCurrentUser(null);
    setLoginError('');
    setCurrentView('login');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToLogin = () => {
    setLoginError('');
    setCurrentView('login');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = () => {
    setLoginError('');
    setCurrentView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 1. Academic Vice President Portal
  if (currentView === 'avp_dashboard') {
    return (
      <VicePresidentLayout
        onLogout={handleLogout}
        accounts={accounts}
        setAccounts={setAccounts}
        colleges={colleges}
        setColleges={setColleges}
        departments={departments}
        setDepartments={setDepartments}
      />
    );
  }

  // 2. System Administrator Portal
  if (currentView === 'sysadmin_dashboard') {
    return (
      <SystemAdminLayout
        onLogout={handleLogout}
        accounts={accounts}
        setAccounts={setAccounts}
      />
    );
  }

  // Fallback Academic Program Officer Portal
  if (currentView === 'apo_dashboard') {
    return (
      <ProgramOfficerLayout
        onLogout={handleLogout}
        colleges={colleges}
        departments={departments}
        accounts={accounts}
      />
    );
  }

  // 3. College/School Dean Portal
  if (currentView === 'dean_dashboard') {
    return (
      <DeanLayout
        onLogout={handleLogout}
        currentUser={currentUser}
        colleges={colleges}
        departments={departments}
        accounts={accounts}
        staffList={staffList}
      />
    );
  }

  // 4. Department Head Portal
  if (currentView === 'dept_head_dashboard') {
    return (
      <DepartmentHeadLayout
        onLogout={handleLogout}
        currentUser={currentUser}
        staffList={staffList}
        setStaffList={handleUpdateStaffList}
        currentDepartment={currentUser?.departmentName || ''}
        currentCollege={currentUser?.collegeName || ''}
      />
    );
  }

  // Fallback Role Placeholder Page (if needed)
  if (currentView === 'role_placeholder') {
    return (
      <RolePlaceholderPage
        role={activeRole}
        onSwitchToAVP={() => {
          setActiveRole('Academic Vice President');
          setCurrentView('avp_dashboard');
        }}
        onSwitchToDeptHead={() => {
          setActiveRole('Department Head');
          setCurrentView('dept_head_dashboard');
        }}
        onSwitchToDean={() => {
          setActiveRole('College/School Dean');
          setCurrentView('dean_dashboard');
        }}
        onSwitchToAPO={() => {
          setActiveRole('Academic Program Officer');
          setCurrentView('apo_dashboard');
        }}
        onReturnToLogin={() => setCurrentView('login')}
      />
    );
  }

  // Login Page
  if (currentView === 'login') {
    return (
      <Login
        onLoginSuccess={handleLoginSuccess}
        onNavigateHome={navigateToHome}
        loginError={loginError}
        isLoading={isAuthLoading}
      />
    );
  }

  // Default Home Page
  return <Home onNavigateLogin={navigateToLogin} />;
}

export default App;
