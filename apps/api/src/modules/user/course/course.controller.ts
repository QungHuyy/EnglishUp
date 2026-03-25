import { Request, Response, NextFunction } from 'express';
import { userCourseService } from './course.service';
import { sendSuccess } from '../../../utils/apiResponse';
import { z } from 'zod';
import { startCourseSchema } from './course.validation';

export class UserCourseController {
  async getCourses(req: Request, res: Response, next: NextFunction) {
    try {
      const courses = await userCourseService.getPublishedCourses();
      sendSuccess(res, courses, 'Courses fetched successfully');
    } catch (error) {
      next(error);
    }
  }

  async getCourseBySlug(req: Request, res: Response, next: NextFunction) {
    try {
      // req.user might be populated by optionalAuth middleware
      const userId = req.user ? req.user.userId : undefined;
      const data = await userCourseService.getCourseBySlug(req.params.slug as string, userId);
      sendSuccess(res, data, 'Course details fetched successfully');
    } catch (error) {
      next(error);
    }
  }

  async startCourse(req: Request, res: Response, next: NextFunction) {
    try {
      const { courseId } = startCourseSchema.shape.params.parse(req.params);
      
      // req.user is guaranteed by authenticate middleware
      const userId = req.user!.userId;
      
      const progress = await userCourseService.startCourse(courseId, userId.toString());
      sendSuccess(res, progress, 'Course started successfully');
    } catch (error) {
      next(error);
    }
  }
  async getMyEnrollments(req: Request, res: Response, next: NextFunction) {
    try {
      const userId = req.user!.userId;
      const enrollments = await userCourseService.getEnrollments(userId.toString());
      sendSuccess(res, enrollments, 'Enrollments fetched successfully');
    } catch (error) {
      next(error);
    }
  }
}

export const userCourseController = new UserCourseController();
