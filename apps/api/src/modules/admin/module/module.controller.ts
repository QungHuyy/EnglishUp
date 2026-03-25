import { Request, Response, NextFunction } from 'express';
import * as moduleService from './module.service';
import { createModuleSchema, updateModuleSchema, moduleIdSchema, reorderModulesSchema } from './module.validation';
import { sendSuccess } from '../../../utils/apiResponse';

export const createModule = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validatedData = createModuleSchema.parse(req).body;
    const module = await moduleService.createModule(validatedData);
    sendSuccess(res, module, 'Module created successfully', 201);
  } catch (error) {
    next(error);
  }
};

export const updateModule = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validated = updateModuleSchema.parse(req);
    const module = await moduleService.updateModule(validated.params.id, validated.body);
    sendSuccess(res, module, 'Module updated successfully');
  } catch (error) {
    next(error);
  }
};

export const deleteModule = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validated = moduleIdSchema.parse(req);
    await moduleService.deleteModule(validated.params.id);
    sendSuccess(res, null, 'Module deleted successfully');
  } catch (error) {
    next(error);
  }
};

export const getModulesByCourse = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const courseId = req.query.courseId as string;
    if (!courseId) {
      return res.status(400).json({ success: false, message: 'courseId query parameter is required' });
    }
    const modules = await moduleService.getModulesByCourse(courseId);
    sendSuccess(res, modules, 'Modules retrieved successfully');
  } catch (error) {
    next(error);
  }
};

export const reorderModules = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const validated = reorderModulesSchema.parse(req).body;
    const modules = await moduleService.reorderModules(validated.courseId, validated.orderedIds);
    sendSuccess(res, modules, 'Modules reordered successfully');
  } catch (error) {
    next(error);
  }
};
