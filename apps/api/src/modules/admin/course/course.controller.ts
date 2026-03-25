import { Request, Response, NextFunction } from 'express';
import * as courseService from './course.service';
import { createCourseSchema, updateCourseSchema, courseIdSchema } from './course.validation';
import { sendSuccess } from '../../../utils/apiResponse';

export const createCourse = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validatedData = createCourseSchema.parse(req).body;
    
    // Attach createdBy from auth middleware (req.user)
    const adminId = req.user!.userId;
    
    const course = await courseService.createCourse(validatedData, adminId as string);
    sendSuccess(res, course, 'Course created successfully', 201);
  } catch (error) {
    next(error);
  }
};

export const updateCourse = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validated = updateCourseSchema.parse(req);
    const course = await courseService.updateCourse(validated.params.id, validated.body);
    sendSuccess(res, course, 'Course updated successfully');
  } catch (error) {
    next(error);
  }
};

export const deleteCourse = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validated = courseIdSchema.parse(req);
    await courseService.deleteCourse(validated.params.id);
    sendSuccess(res, null, 'Course deleted successfully');
  } catch (error) {
    next(error);
  }
};

export const getCourseById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validated = courseIdSchema.parse(req);
    const course = await courseService.getCourseById(validated.params.id);
    sendSuccess(res, course, 'Course retrieved successfully');
  } catch (error) {
    next(error);
  }
};

export const getCourses = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = req.query.search as string;

    const result = await courseService.getCourses(page, limit, search);
    
    res.status(200).json({
      success: true,
      data: result.courses,
      meta: {
        requestId: req.requestId,
        timestamp: new Date().toISOString(),
        ...result.meta
      }
    });
  } catch (error) {
    next(error);
  }
};
