import { Router } from 'express';
import {
  createLesson,
  updateLesson,
  deleteLesson,
  getLessonsByModule,
  getLessonById,
  reorderLessons
} from './lesson.controller';
import { authenticate, authorize, checkAccountStatus } from '../../../middleware/auth';
import { UserRole } from '@englishup/shared-types';

const router = Router();

// Apply auth, status check, and ADMIN role to all routes in this module
router.use(authenticate, checkAccountStatus, authorize(UserRole.ADMIN));

router.get('/', getLessonsByModule); // Expects ?moduleId=xxx
router.post('/', createLesson);
router.patch('/reorder', reorderLessons);
router.get('/:id', getLessonById);
router.patch('/:id', updateLesson);
router.delete('/:id', deleteLesson);

export default router;
