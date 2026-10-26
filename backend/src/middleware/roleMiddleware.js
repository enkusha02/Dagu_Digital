/**
 * Role-based Authorization Middleware
 * Ensures the authenticated user possesses an authorized academic role.
 *
 * @param  {...string} allowedRoles - Academic roles permitted to access the endpoint
 */
export function requireRoles(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !req.user.role) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required before accessing this resource.',
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Forbidden: Your role (${req.user.role}) is not authorized for this operation. Required: ${allowedRoles.join(', ')}`,
      });
    }

    next();
  };
}

export default requireRoles;
