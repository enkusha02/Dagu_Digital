/**
 * Dashboard Controller
 * Handles dashboard statistics endpoint.
 * Note: Database connection is disabled; client operates via browser localStorage.
 */
export async function getDashboardStats(req, res) {
  return res.status(200).json({
    success: true,
    message: 'Operational in client-side localStorage mode.',
    data: {
      totalUsers: 0,
      totalVicePresidents: 0,
      totalSystemAdmins: 0,
      totalAccounts: 0,
      totalColleges: 0,
      totalDepartments: 0,
      totalStaff: 0,
      rolesBreakdown: [],
      collegeSummary: [],
    },
  });
}
