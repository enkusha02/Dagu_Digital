import { Router } from 'express';
import {
  getDepartments,
  createDepartment,
  updateDepartment,
  deleteDepartment,
} from '../controllers/departmentController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';
import { requireRoles } from '../middleware/roleMiddleware.js';

const router = Router();

router.use(authenticateToken);

// Authenticated roles can view departments
router.get('/', getDepartments);

// Modification reserved for Academic Vice President
router.post('/', requireRoles('Academic Vice President'), createDepartment);
router.put('/:id', requireRoles('Academic Vice President'), updateDepartment);
router.delete('/:id', requireRoles('Academic Vice President'), deleteDepartment);

export default router;
