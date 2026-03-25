import { Router } from 'express';
import { authenticate } from '../../../middleware/auth';
import * as profileController from './profile.controller';

const router = Router();

router.use(authenticate);

// GET /api/v1/user/profile/leaderboard
router.get('/leaderboard', profileController.getLeaderboard);

export { router as userProfileRoutes };
