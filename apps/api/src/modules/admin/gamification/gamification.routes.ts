import { Router } from 'express';
import { authenticate, authorize } from '../../../middleware/auth';
import { UserRole } from '@englishup/shared-types';
import * as gamificationController from './gamification.controller';

const router = Router();

// Protect all routes - Admin only
router.use(authenticate);
router.use(authorize(UserRole.ADMIN));

// Settings
router.route('/settings')
  .get(gamificationController.getSettings)
  .put(gamificationController.updateSettings);

// Store Items
router.route('/store-items')
  .get(gamificationController.getStoreItems)
  .post(gamificationController.createStoreItem);
router.route('/store-items/:id')
  .put(gamificationController.updateStoreItem)
  .delete(gamificationController.deleteStoreItem);

// Quest Templates
router.route('/quest-templates')
  .get(gamificationController.getQuestTemplates)
  .post(gamificationController.createQuestTemplate);
router.route('/quest-templates/:id')
  .put(gamificationController.updateQuestTemplate)
  .delete(gamificationController.deleteQuestTemplate);

export { router as adminGamificationRoutes };
