# Digital Dagu Academic Information Management System (AIMS)
### Semera University (ሰመራ ዩኒቨርሲቲ)

Digital Dagu is a full-stack Academic Information Management System built specifically for **Semera University**, Afar Regional State, Ethiopia. It provides dedicated portals for the **System Administrator**, **Academic Vice President**, **College Deans**, **Academic Program Officers**, and **Department Heads**.

---

## 🏛️ System Architecture

- **Frontend (`/frontend`)**: React 19, Vite, Tailwind CSS v4, Lucide Icons
- **Backend (`/backend`)**: Node.js, Express.js (REST API, ES Modules)
- **Database**: MySQL 8.0 (Relational schema with InnoDB foreign keys & cascade rules)
- **Security**: `bcryptjs` password hashing, `jsonwebtoken` (JWT) authorization, role-based access control (RBAC) middleware

---

## 📁 Clean Decoupled Project Structure

```
c:\su\
├── frontend/                     # React + Vite Client
│   ├── src/
│   │   ├── components/           # Reusable UI (DataTable, FormModal, Header, etc.)
│   │   ├── pages/
│   │   │   ├── SystemAdmin/      # System Administrator Portal (Dashboard, Accounts)
│   │   │   ├── VicePresident/    # Academic Vice President Portal (Colleges, Depts, Accounts)
│   │   │   ├── DepartmentHead/   # Department Head Portal (Dashboard, Staff)
│   │   │   ├── Home.jsx          # Institutional Landing Page
│   │   │   └── Login.jsx         # Role-Enabled Portal Sign In
│   │   ├── services/api.js       # JWT & Axios/Fetch Service layer
│   │   ├── App.jsx               # Role-based Routing & Session Restore
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js            # Proxy to http://localhost:5000/api
│
├── backend/                      # Node.js + Express + MySQL Server
│   ├── src/
│   │   ├── config/               # db.js (MySQL Pool), schema.sql
│   │   ├── controllers/          # auth, account, college, department, dashboard
│   │   ├── middleware/           # authMiddleware (JWT), roleMiddleware (RBAC)
│   │   ├── routes/               # Modular Express API endpoints
│   │   ├── scripts/initDb.js     # Schema DDL & Data Seeder
│   │   └── server.js             # Express app entrypoint
│   ├── mysql-data/               # Local standalone MySQL 8.0 datadir
│   ├── .env                      # Database & JWT environment variables
│   └── package.json
│
├── package.json                  # Root monorepo workspace scripts
└── README.md                     # Comprehensive documentation
```

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- **Node.js**: v18+ (tested on Node v24.x)
- **MySQL**: 8.0+

### 2. Database Setup & Initialization
The database schema and sample data are automatically initialized on server startup, or you can run the initialization script directly from the root workspace:

```bash
# Initialize MySQL tables and seed default university data
npm run db:init
```

### 3. Running the Application

From the root workspace directory `c:\su`:

**Option A — Running both servers using root scripts:**
```bash
# Terminal 1: Run Backend API Server (Port 5000)
npm run dev:backend

# Terminal 2: Run Frontend Client (Port 5173)
npm run dev:frontend
```

**Option B — Running from respective folders:**
```bash
# Backend:
cd backend
npm start

# Frontend:
cd frontend
npm run dev
```

---

## 🔑 Default Seeded Demo Accounts

All default test accounts share the password: `Semera2026!`

| Role | Username / Email | Password | Access Level |
| :--- | :--- | :--- | :--- |
| **System Administrator** | `admin@su.edu.et` | `Semera2026!` | **System Admin Portal**: Dashboard, System Health Diagnostics, Account Management (Create, Search, Edit, Delete Academic Vice President & System Admin accounts) |
| **Academic Vice President** | `avp@su.edu.et` | `Semera2026!` | **AVP Portal**: Institutional Dashboard, User Accounts (Deans, Program Officers, Dept Heads), Colleges & Schools Management, Department Management |
| **Academic Program Officer** | `ahmed.ali@su.edu.et` | `Semera2026!` | Academic Program Oversight |
| **College/School Dean** | `fatuma.m@su.edu.et` | `Semera2026!` | Dean Portal (CNCS Faculty) |
| **Department Head** | `ibrahim.h@su.edu.et` | `Semera2026!` | **Department Head Portal**: Department Dashboard & Staff Management CRUD |

---

## 📡 API Reference Overview

### 1. Authentication (`/api/auth`)
- `POST /api/auth/login` — Authenticates credentials, validates role, returns JWT token and user profile.
- `GET /api/auth/profile` — Retrieves the authenticated user profile using the Bearer token.

### 2. Dashboard Statistics (`/api/dashboard`)
- `GET /api/dashboard/stats` — Queries MySQL for live counts of user accounts, total vice presidents, total system administrators, colleges, departments, and staff.

### 3. User Account Management (`/api/accounts`)
*Role-Segregated Access:*
- **System Administrator**: Can create, search, edit, and delete accounts for `Academic Vice President` and `System Administrator`. (Protected: self-deletion is prevented).
- **Academic Vice President**: Can create, search, edit, and delete accounts for `Academic Program Officer`, `College/School Dean`, and `Department Head`.
- `GET /api/accounts` — Returns list of accounts permitted for the authenticated caller's role (supports query search `?search=`).
- `POST /api/accounts` — Creates user account with hashed password and role validation.
- `PUT /api/accounts/:id` — Updates user information, role assignment, or password.
- `DELETE /api/accounts/:id` — Removes user account with safeguard against self-deletion.

### 4. College / School Management (`/api/colleges`)
- `GET /api/colleges` — Lists all colleges/schools (accessible to all authenticated users).
- `POST /api/colleges` — Registers a new college (rejects duplicate names).
- `PUT /api/colleges/:id` — Modifies college details.
- `DELETE /api/colleges/:id` — **Protected:** Rejects deletion if any departments are currently assigned to the college.

### 5. Department Management (`/api/departments`)
- `GET /api/departments` — Lists all academic departments with parent college data.
- `POST /api/departments` — Creates department (verifies parent college exists, prevents duplicate names within college).
- `PUT /api/departments/:id` — Updates department information and parent college link.
- `DELETE /api/departments/:id` — Deletes department.

---

## 🛡️ Security Features & Best Practices
1. **No Plaintext Passwords**: All passwords stored in MySQL are hashed using `bcryptjs` with salt work factor 10.
2. **Stateless JWT Authentication**: Authenticated requests require an HTTP Bearer header (`Authorization: Bearer <token>`).
3. **Role-Based Authorization & Segregation**: System Administrator manages executive Vice Presidents and fellow administrators; Academic Vice President manages operational academic officers and faculty heads.
4. **Self-Deletion Protection**: Prevents active administrators from locking themselves out of the system.
5. **Referential Integrity & Safeguards**: Colleges cannot be deleted while child departments exist, preventing orphaned database records.
6. **Duplicate Prevention**: Case-insensitive unique indexes on usernames, college names, and `(name, college_id)` department tuples.
