import { Router } from 'express';
import {
  createCourse,
  updateCourse,
  deleteCourse,
  getCourseById,
  getCourses,
} from './course.controller';
import { authenticate, authorize, checkAccountStatus } from '../../../middleware/auth';
import { UserRole } from '@englishup/shared-types';

const router = Router();

// Apply auth, status check, and ADMIN role to all routes in this module
router.use(authenticate, checkAccountStatus, authorize(UserRole.ADMIN));

router.get('/', getCourses);
router.post('/', createCourse);
router.get('/:id', getCourseById);
router.patch('/:id', updateCourse);
router.delete('/:id', deleteCourse);

export default router;
