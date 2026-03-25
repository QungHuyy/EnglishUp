import { Router } from 'express';
import { authenticate } from '../../../middleware/auth';
import * as questController from './quest.controller';

const router = Router();

router.use(authenticate);

router.get('/', questController.getDailyQuests);
router.post('/:questId/claim', questController.claimQuestReward);
router.post('/mystery-box/claim', questController.claimMysteryBox);

export { router as userQuestRoutes };
