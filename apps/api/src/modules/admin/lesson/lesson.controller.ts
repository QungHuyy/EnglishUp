import { Request, Response, NextFunction } from 'express';
import * as lessonService from './lesson.service';
import { createLessonSchema, updateLessonSchema, lessonIdSchema, reorderLessonsSchema } from './lesson.validation';
import { sendSuccess } from '../../../utils/apiResponse';

export const createLesson = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validatedData = createLessonSchema.parse(req).body;
    const lesson = await lessonService.createLesson(validatedData);
    sendSuccess(res, lesson, 'Lesson created successfully', 201);
  } catch (error) {
    next(error);
  }
};

export const updateLesson = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validated = updateLessonSchema.parse(req);
    const lesson = await lessonService.updateLesson(validated.params.id, validated.body);
    sendSuccess(res, lesson, 'Lesson updated successfully');
  } catch (error) {
    next(error);
  }
};

export const deleteLesson = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validated = lessonIdSchema.parse(req);
    await lessonService.deleteLesson(validated.params.id);
    sendSuccess(res, null, 'Lesson deleted successfully');
  } catch (error) {
    next(error);
  }
};

export const getLessonsByModule = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const moduleId = req.query.moduleId as string;
    if (!moduleId) {
      return res.status(400).json({ success: false, message: 'moduleId query parameter is required' });
    }
    const lessons = await lessonService.getLessonsByModule(moduleId);
    sendSuccess(res, lessons, 'Lessons retrieved successfully');
  } catch (error) {
    next(error);
  }
};

export const getLessonById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validated = lessonIdSchema.parse(req);
    const lesson = await lessonService.getLessonById(validated.params.id);
    sendSuccess(res, lesson, 'Lesson retrieved successfully');
  } catch (error) {
    next(error);
  }
};

export const reorderLessons = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validated = reorderLessonsSchema.parse(req).body;
    const lessons = await lessonService.reorderLessons(validated.moduleId, validated.orderedIds);
    sendSuccess(res, lessons, 'Lessons reordered successfully');
  } catch (error) {
    next(error);
  }
};
