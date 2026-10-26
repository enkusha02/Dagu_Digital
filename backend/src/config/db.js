/**
 * db.js
 * Database Configuration Placeholder for Semera University Digital Dagu AIMS.
 * 
 * Note: Database connection is currently disabled as requested.
 * All application operations currently run via browser localStorage.
 * 
 * When ready to integrate XAMPP MySQL later:
 * 1. Install mysql2: `npm install mysql2`
 * 2. Configure connection settings in .env
 * 3. Initialize schema using src/config/schema.sql
 */

export const pool = null;

export async function query(sql, params = []) {
  console.warn('[DB Disabled] Database query called in standalone localStorage mode:', sql);
  return [];
}

export async function testConnection() {
  return false;
}

export default { pool, query, testConnection };
