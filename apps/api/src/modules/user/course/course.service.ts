import { CourseModel } from '../../../models/Course';
import { ModuleModel } from '../../../models/Module';
import { LessonModel } from '../../../models/Lesson';
import { Progress } from '../../../models/Progress';
import { AppError } from '../../../utils/appError';
import { ErrorCode, ProgressStatus } from '@englishup/shared-types';

export class UserCourseService {
  async getPublishedCourses() {
    return await CourseModel.find({ status: 'PUBLISHED' })
      .select('-__v -creatorId')
      .sort({ createdAt: -1 });
  }

  async getCourseBySlug(slug: string, userId?: string): Promise<any> {
    const course = await CourseModel.findOne({ slug, status: 'PUBLISHED' }).lean();
    if (!course) {
      throw new AppError('Course not found', 404, ErrorCode.NOT_FOUND);
    }

    const modules = await ModuleModel.find({ courseId: course._id, status: 'PUBLISHED' })
      .sort({ orderIndex: 1 })
      .lean();
    
    // Populate lessons for each module (only basic info, not full content)
    const modulePromises = modules.map(async (mod: any) => {
      const lessons = await LessonModel.find({ moduleId: mod._id, status: 'PUBLISHED' })
        .sort({ orderIndex: 1 })
        .select('_id title type orderIndex completionPolicy')
        .lean();
      return { ...mod, lessons };
    });

    const modulesWithLessons = await Promise.all(modulePromises);
    const allLessons = modulesWithLessons.flatMap(m => m.lessons);

    // If logged in, fetch enrollment progress
    let enrollment = null;
    if (userId) {
      const courseProgress = await Progress.findOne({ 
        userId, 
        courseId: course._id, 
        lessonId: { $exists: false } 
      }).lean();

      if (courseProgress) {
        const allLessonProgresses = await Progress.find({
          userId,
          courseId: course._id,
          lessonId: { $exists: true }
        }).lean();
        
        // Map status to each lesson
        modulesWithLessons.forEach((mod: any) => {
          mod.lessons.forEach((lesson: any) => {
            const prog = allLessonProgresses.find(p => p.lessonId?.toString() === lesson._id.toString());
            lesson.status = prog ? prog.status : ProgressStatus.NOT_STARTED;
          });
        });

        const totalLessons = allLessons.length || 1;
        const completedLessons = allLessonProgresses.filter(p => p.status === ProgressStatus.COMPLETED).length;
        const completionPercent = Math.round((completedLessons / totalLessons) * 100);

        let targetLessonId = null;
        
        const inProgress = allLessonProgresses.filter(p => p.status === ProgressStatus.IN_PROGRESS);
        if (inProgress.length > 0) {
          targetLessonId = inProgress.sort((a, b) => new Date(b.lastAccessedAt || (b as any).updatedAt).getTime() - new Date(a.lastAccessedAt || (a as any).updatedAt).getTime())[0].lessonId;
        } else {
          const completedIds = allLessonProgresses.filter(p => p.status === ProgressStatus.COMPLETED).map(p => p.lessonId?.toString());
          const firstUncompleted = allLessons.find((l: any) => !completedIds.includes(l._id.toString()));
          targetLessonId = firstUncompleted ? firstUncompleted._id : (allLessons[allLessons.length - 1]?._id || null);
        }

        enrollment = {
          ...courseProgress,
          completionPercent,
          lastLessonId: targetLessonId
        };
      }
    }

    return { course, modules: modulesWithLessons, enrollment };
  }

  async startCourse(courseId: string, userId: string) {
    const course = await CourseModel.findById(courseId);
    if (!course || course.status !== 'PUBLISHED') {
      throw new AppError('Course not found', 404, ErrorCode.NOT_FOUND);
    }

    // Check if already enrolled
    const existingProgress = await Progress.findOne({ 
      userId, 
      courseId, 
      lessonId: { $exists: false } // Overall course progress document
    });

    if (existingProgress) {
      return existingProgress;
    }

    // Create overall course progress
    const progress = await Progress.create({
      userId,
      courseId,
      status: ProgressStatus.IN_PROGRESS,
      startedAt: new Date(),
    });

    return progress;
  }
  async getEnrollments(userId: string): Promise<any[]> {
    const enrollments = await Progress.find({
      userId,
      lessonId: { $exists: false }
    }).sort({ updatedAt: -1 }).lean();

    const courseIds = enrollments.map(e => e.courseId);
    const courses = await CourseModel.find({ _id: { $in: courseIds } })
      .select('title slug thumbnailUrl level learningPolicy')
      .lean();

    const publishedModules = await ModuleModel.find({ courseId: { $in: courseIds }, status: 'PUBLISHED' })
      .sort({ orderIndex: 1 })
      .lean();
    const publishedModuleIds = publishedModules.map(m => m._id);

    const allLessonProgresses = await Progress.find({
      userId,
      courseId: { $in: courseIds },
      lessonId: { $exists: true }
    }).lean();

    const allLessons = await LessonModel.find({ 
      moduleId: { $in: publishedModuleIds },
      status: 'PUBLISHED' 
    }).sort({ orderIndex: 1 }).select('_id courseId moduleId').lean();

    return enrollments.map(enrollment => {
      const course = courses.find(c => c._id.toString() === enrollment.courseId.toString());
      if (!course) return null;
      
      const courseModules = publishedModules.filter(m => m.courseId.toString() === enrollment.courseId.toString());
      const courseLessons = courseModules.flatMap(m => 
        allLessons.filter(l => l.moduleId.toString() === m._id.toString())
      );
      
      const totalLessons = courseLessons.length || 1;
      
      const courseProgresses = allLessonProgresses.filter(p => p.courseId.toString() === enrollment.courseId.toString());
      const completedLessons = courseProgresses.filter(p => p.status === ProgressStatus.COMPLETED).length;
      
      const completionPercent = Math.round((completedLessons / totalLessons) * 100);

      let targetLessonId = null;
      const inProgress = courseProgresses.filter(p => p.status === ProgressStatus.IN_PROGRESS);
      
      if (inProgress.length > 0) {
        targetLessonId = inProgress.sort((a, b) => new Date(b.lastAccessedAt || (b as any).updatedAt).getTime() - new Date(a.lastAccessedAt || (a as any).updatedAt).getTime())[0].lessonId;
      } else {
        const completedIds = courseProgresses.filter(p => p.status === ProgressStatus.COMPLETED).map(p => p.lessonId?.toString());
        const firstUncompleted = courseLessons.find((l: any) => !completedIds.includes(l._id.toString()));
        targetLessonId = firstUncompleted ? firstUncompleted._id : (courseLessons[courseLessons.length - 1]?._id || null);
      }

      return {
        ...enrollment,
        course,
        completionPercent,
        lastLessonId: targetLessonId
      };
    }).filter(e => e != null);
  }
}

export const userCourseService = new UserCourseService();
