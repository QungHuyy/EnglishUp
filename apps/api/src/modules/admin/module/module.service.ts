import { ModuleModel, IModule } from '../../../models/Module';
import { CourseModel } from '../../../models/Course';
import { AppError } from '../../../utils/appError';
import { ErrorCode } from '@englishup/shared-types';

export const createModule = async (moduleData: Partial<IModule>) => {
  // Validate course exists
  const course = await CourseModel.findById(moduleData.courseId);
  if (!course) {
    throw new AppError(404, 'Course not found', ErrorCode.COURSE_NOT_FOUND);
  }

  // Auto-assign orderIndex if not provided
  if (moduleData.orderIndex === undefined) {
    const highestModule = await ModuleModel.findOne({ courseId: moduleData.courseId })
      .sort({ orderIndex: -1 })
      .select('orderIndex');
    
    moduleData.orderIndex = highestModule ? highestModule.orderIndex + 1 : 0;
  }

  const module = new ModuleModel(moduleData);
  await module.save();

  // Update course module count cache
  await CourseModel.findByIdAndUpdate(course._id, { $inc: { moduleCountCache: 1 } });

  return module;
};

export const updateModule = async (moduleId: string, updateData: Partial<IModule>) => {
  const module = await ModuleModel.findByIdAndUpdate(moduleId, updateData, { new: true });
  if (!module) {
    throw new AppError(404, 'Module not found', ErrorCode.NOT_FOUND);
  }
  return module;
};

export const deleteModule = async (moduleId: string) => {
  const module = await ModuleModel.findByIdAndDelete(moduleId);
  if (!module) {
    throw new AppError(404, 'Module not found', ErrorCode.NOT_FOUND);
  }

  // Update course module count cache
  await CourseModel.findByIdAndUpdate(module.courseId, { $inc: { moduleCountCache: -1 } });
  
  // Later: we should also cascade delete lessons depending on this module

  return module;
};

export const getModulesByCourse = async (courseId: string) => {
  const modules = await ModuleModel.find({ courseId }).sort({ orderIndex: 1 });
  return modules;
};

export const reorderModules = async (courseId: string, orderedIds: string[]) => {
  // Bulk write to update order indices efficiently
  const bulkOps = orderedIds.map((id, index) => ({
    updateOne: {
      filter: { _id: id, courseId },
      update: { $set: { orderIndex: index } }
    }
  }));

  if (bulkOps.length > 0) {
    await ModuleModel.bulkWrite(bulkOps);
  }
  
  return await getModulesByCourse(courseId);
};
