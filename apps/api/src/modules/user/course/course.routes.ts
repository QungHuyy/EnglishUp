import { Router } from 'express';
import { userCourseController } from './course.controller';
import { authenticate, optionalAuth } from '../../../middleware/auth';

const router = Router();

// Publicly available
router.get('/', userCourseController.getCourses);

// Public but varies by auth state (shows enrollment if logged in)
router.get('/:slug', optionalAuth, userCourseController.getCourseBySlug);

// Requires authentication
router.get('/enrollments/my-progress', authenticate, userCourseController.getMyEnrollments);
router.post('/:courseId/start', authenticate, userCourseController.startCourse);

export { router as userCourseRoutes };
