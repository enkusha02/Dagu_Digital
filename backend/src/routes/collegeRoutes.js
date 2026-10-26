import { Router } from 'express';
import {
  getColleges,
  createCollege,
  updateCollege,
  deleteCollege,
} from '../controllers/collegeController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';
import { requireRoles } from '../middleware/roleMiddleware.js';

const router = Router();

router.use(authenticateToken);

// All authenticated roles can view colleges (needed for dropdowns)
router.get('/', getColleges);

// Modification reserved for Academic Vice President
router.post('/', requireRoles('Academic Vice President'), createCollege);
router.put('/:id', requireRoles('Academic Vice President'), updateCollege);
router.delete('/:id', requireRoles('Academic Vice President'), deleteCollege);

export default router;
