import { Router } from 'express';
import {
  createModule,
  updateModule,
  deleteModule,
  getModulesByCourse,
  reorderModules
} from './module.controller';
import { authenticate, authorize, checkAccountStatus } from '../../../middleware/auth';
import { UserRole } from '@englishup/shared-types';

const router = Router();

// Apply auth, status check, and ADMIN role to all routes in this module
router.use(authenticate, checkAccountStatus, authorize(UserRole.ADMIN));

router.get('/', getModulesByCourse); // Expects ?courseId=xxx
router.post('/', createModule);
router.patch('/reorder', reorderModules);
router.patch('/:id', updateModule);
router.delete('/:id', deleteModule);

export default router;
