import { LessonModel, ILesson } from '../../../models/Lesson';
import { ModuleModel } from '../../../models/Module';
import { CourseModel } from '../../../models/Course';
import { AppError } from '../../../utils/appError';
import { ErrorCode } from '@englishup/shared-types';

export const createLesson = async (lessonData: Partial<ILesson>) => {
  // Validate module exists
  const module = await ModuleModel.findById(lessonData.moduleId);
  if (!module) {
    throw new AppError(404, 'Module not found', ErrorCode.NOT_FOUND);
  }

  // Auto-assign orderIndex if not provided
  if (lessonData.orderIndex === undefined) {
    const highestLesson = await LessonModel.findOne({ moduleId: lessonData.moduleId })
      .sort({ orderIndex: -1 })
      .select('orderIndex');
    
    lessonData.orderIndex = highestLesson ? highestLesson.orderIndex + 1 : 0;
  }

  // Ensure default blocks array if undefined
  if (!lessonData.blocks) {
    lessonData.blocks = [];
  }

  const lesson = new LessonModel(lessonData);
  await lesson.save();

  // Update course lesson count cache
  await CourseModel.findByIdAndUpdate(lessonData.courseId, { $inc: { lessonCountCache: 1 } });

  return lesson;
};

export const updateLesson = async (lessonId: string, updateData: Partial<ILesson>) => {
  const lesson = await LessonModel.findByIdAndUpdate(lessonId, updateData, { new: true });
  if (!lesson) {
    throw new AppError(404, 'Lesson not found', ErrorCode.NOT_FOUND);
  }
  return lesson;
};

export const deleteLesson = async (lessonId: string) => {
  const lesson = await LessonModel.findByIdAndDelete(lessonId);
  if (!lesson) {
    throw new AppError(404, 'Lesson not found', ErrorCode.NOT_FOUND);
  }

  // Update course lesson count cache
  await CourseModel.findByIdAndUpdate(lesson.courseId, { $inc: { lessonCountCache: -1 } });
  
  return lesson;
};

export const getLessonsByModule = async (moduleId: string) => {
  const lessons = await LessonModel.find({ moduleId }).sort({ orderIndex: 1 });
  return lessons;
};

export const getLessonById = async (lessonId: string) => {
  const lesson = await LessonModel.findById(lessonId);
  if (!lesson) {
    throw new AppError(404, 'Lesson not found', ErrorCode.NOT_FOUND);
  }
  return lesson;
};

export const reorderLessons = async (moduleId: string, orderedIds: string[]) => {
  // Bulk write to update order indices efficiently
  const bulkOps = orderedIds.map((id, index) => ({
    updateOne: {
      filter: { _id: id, moduleId },
      update: { $set: { orderIndex: index } }
    }
  }));

  if (bulkOps.length > 0) {
    await LessonModel.bulkWrite(bulkOps);
  }
  
  return await getLessonsByModule(moduleId);
};
