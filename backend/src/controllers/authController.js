import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const DEMO_USERS = [
  {
    id: 'demo_avp',
    fullName: 'Academic Vice President',
    username: 'avp@semera.edu.et',
    password: 'DemoPassword2026!',
    role: 'Academic Vice President',
  },
  {
    id: 'demo_sysadmin',
    fullName: 'System Administrator',
    username: 'admin@semera.edu.et',
    password: 'DemoPassword2026!',
    role: 'System Administrator',
  },
  {
    id: 'demo_dean',
    fullName: 'College/School Dean',
    username: 'dean@semera.edu.et',
    password: 'DemoPassword2026!',
    role: 'College/School Dean',
  },
  {
    id: 'demo_depthead',
    fullName: 'Department Head',
    username: 'depthead@semera.edu.et',
    password: 'DemoPassword2026!',
    role: 'Department Head',
  },
];

/**
 * Auth Controller
 * Disconnected from MySQL; supports standalone authentication without database dependencies.
 */
export async function login(req, res) {
  try {
    const { identifier, username, password, role } = req.body;
    const loginUser = (username || identifier || '').trim().toLowerCase();

    if (!loginUser) {
      return res.status(400).json({ success: false, message: 'Username or email address is required.' });
    }
    if (!password) {
      return res.status(400).json({ success: false, message: 'Password is required.' });
    }

    const user = DEMO_USERS.find(
      (u) =>
        u.username.toLowerCase() === loginUser ||
        (u.role === 'System Administrator' && (loginUser === 'admin' || loginUser === 'sysadmin@semera.edu.et'))
    );

    if (!user || user.password !== password) {
      return res.status(401).json({ success: false, message: 'Invalid credentials. User account not found.' });
    }

    if (role && user.role !== role) {
      return res.status(403).json({
        success: false,
        message: `Role mismatch: This account has the role "${user.role}", not "${role}".`,
      });
    }

    const secret = process.env.JWT_SECRET || 'semera_university_digital_dagu_secret_2026';
    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      secret,
      { expiresIn: '24h' }
    );

    return res.status(200).json({
      success: true,
      message: `Welcome, ${user.fullName}! Login successful.`,
      token,
      user: {
        id: user.id,
        fullName: user.fullName,
        username: user.username,
        role: user.role,
        collegeId: null,
        collegeName: null,
        departmentId: null,
        departmentName: null,
      },
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function getProfile(req, res) {
  return res.status(200).json({
    success: true,
    user: req.user || null,
  });
}
