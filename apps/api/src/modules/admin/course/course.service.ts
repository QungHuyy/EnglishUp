import { CourseModel, ICourse } from '../../../models/Course';
import { AppError } from '../../../utils/appError';
import { ErrorCode, PaginationMeta } from '@englishup/shared-types';

// Simple slug generator for courses
const generateSlug = (title: string): string => {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '') + '-' + Date.now().toString(36);
};

export const createCourse = async (courseData: Partial<ICourse>, adminId: string) => {
  const existing = await CourseModel.findOne({ title: courseData.title });
  if (existing) {
    throw new AppError(400, 'A course with this title already exists', ErrorCode.VALIDATION_ERROR);
  }

  const slug = generateSlug(courseData.title!);
  
  const course = new CourseModel({
    ...courseData,
    slug,
    createdBy: adminId,
  });

  await course.save();
  return course;
};

export const updateCourse = async (courseId: string, updateData: Partial<ICourse>) => {
  const course = await CourseModel.findByIdAndUpdate(courseId, updateData, { new: true });
  if (!course) {
    throw new AppError(404, 'Course not found', ErrorCode.COURSE_NOT_FOUND);
  }
  return course;
};

export const deleteCourse = async (courseId: string) => {
  const course = await CourseModel.findByIdAndDelete(courseId);
  if (!course) {
    throw new AppError(404, 'Course not found', ErrorCode.COURSE_NOT_FOUND);
  }
  return course;
};

export const getCourseById = async (courseId: string) => {
  const course = await CourseModel.findById(courseId);
  if (!course) {
    throw new AppError(404, 'Course not found', ErrorCode.COURSE_NOT_FOUND);
  }
  return course;
};

export const getCourses = async (page: number = 1, limit: number = 10, search?: string) => {
  const query: any = {};
  if (search) {
    query.title = { $regex: search, $options: 'i' };
  }

  const skip = (page - 1) * limit;

  const [courses, total] = await Promise.all([
    CourseModel.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate('createdBy', 'fullName -_id'), // Only fetch name
    CourseModel.countDocuments(query),
  ]);

  const totalPages = Math.ceil(total / limit);
  const meta: PaginationMeta = { page, limit, total, totalPages };

  return { courses, meta };
};
