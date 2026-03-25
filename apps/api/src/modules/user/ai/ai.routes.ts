import { Router } from 'express';
import { UserAiController } from './ai.controller';
import { authenticate } from '../../../middleware/auth';

const router = Router();

router.use(authenticate);

// GET /user/ai/:lessonId — get or create chat session
router.get('/:lessonId', UserAiController.getSession);

// POST /user/ai/:lessonId/message — send message with block context
router.post('/:lessonId/message', UserAiController.sendMessage);

export { router as userAiRoutes };
