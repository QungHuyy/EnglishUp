import { Request, Response, NextFunction } from 'express';
import { userLessonService } from './lesson.service';
import { sendSuccess } from '../../../utils/apiResponse';
import { getLessonSchema, lessonEventSchema } from './lesson.validation';

export class UserLessonController {
  async getLesson(req: Request, res: Response, next: NextFunction) {
    try {
      const { lessonId } = getLessonSchema.shape.params.parse(req.params);
      const userId = req.user!.userId;
      
      const result = await userLessonService.getLesson(lessonId, userId);
      sendSuccess(res, result, 'Lesson fetched successfully');
    } catch (error) {
      next(error);
    }
  }

  async processEvent(req: Request, res: Response, next: NextFunction) {
    try {
      const { lessonId } = lessonEventSchema.shape.params.parse(req.params);
      const { eventType, data } = lessonEventSchema.shape.body.parse(req.body);
      const userId = req.user!.userId;

      const progress = await userLessonService.processEvent(lessonId, userId, eventType, data);
      sendSuccess(res, progress, 'Lesson event processed successfully');
    } catch (error) {
      next(error);
    }
  }
}

export const userLessonController = new UserLessonController();
