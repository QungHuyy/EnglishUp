import { Router } from 'express';
import { UserSpeakingController } from './speaking.controller';
import { authenticate } from '../../../middleware/auth';

const router = Router();

router.use(authenticate);

router.post('/pronounce', UserSpeakingController.pronounce);
router.post('/roleplay/start', UserSpeakingController.startRoleplay);
router.post('/roleplay/turn', UserSpeakingController.turnRoleplay);
router.post('/roleplay/evaluate', UserSpeakingController.evaluateRoleplay);

export const userSpeakingRoutes = router;
