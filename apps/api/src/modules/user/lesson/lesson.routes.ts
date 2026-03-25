import { Router } from 'express';
import { userLessonController } from './lesson.controller';
import { authenticate } from '../../../middleware/auth';

const router = Router();

// All user lesson routes require the user to be logged in
router.use(authenticate);

router.get('/:lessonId', userLessonController.getLesson);
router.post('/:lessonId/events', userLessonController.processEvent);

export { router as userLessonRoutes };
