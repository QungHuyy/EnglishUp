import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const ProgressSchema = new mongoose.Schema({}, { strict: false });
const Progress = mongoose.model('Progress', ProgressSchema, 'progresses');

const CourseSchema = new mongoose.Schema({}, { strict: false });
const CourseModel = mongoose.model('Course', CourseSchema, 'courses');

const LessonSchema = new mongoose.Schema({}, { strict: false });
const LessonModel = mongoose.model('Lesson', LessonSchema, 'lessons');

async function test() {
  await mongoose.connect(process.env.MONGODB_URI || '');

  const p = await Progress.findOne({ lessonId: { $exists: false } }).lean();
  const userId = p.userId;

  const enrollments = await Progress.find({ userId, lessonId: { $exists: false } }).lean();
  const courseIds = enrollments.map(e => e.courseId);

  const allLessonProgresses = await Progress.find({
    userId,
    courseId: { $in: courseIds },
    lessonId: { $exists: true }
  }).lean();
  
  const allLessons = await LessonModel.find({ courseId: { $in: courseIds }, status: 'PUBLISHED' }).select('_id courseId').lean();

  for (const enrollment of enrollments) {
      const courseLessons = allLessons.filter(l => l.courseId.toString() === enrollment.courseId.toString());
      const totalLessons = courseLessons.length || 1;
      
      const completedLessons = allLessonProgresses.filter(p => 
        p.courseId.toString() === enrollment.courseId.toString() && 
        p.status === 'COMPLETED'
      ).length;
      
      const completionPercent = Math.round((completedLessons / totalLessons) * 100);

      const lastLessonProgress = allLessonProgresses
        .filter(p => p.courseId.toString() === enrollment.courseId.toString())
        .sort((a, b) => new Date(b.lastAccessedAt || (b as any).updatedAt).getTime() - new Date(a.lastAccessedAt || (a as any).updatedAt).getTime())[0];

      console.log(`Course ${enrollment.courseId}: completed=${completedLessons}, total=${totalLessons}, percent=${completionPercent}`);
      console.log(`Last lesson:`, lastLessonProgress ? lastLessonProgress.lessonId : 'none');
  }

  process.exit(0);
}

test().catch(console.error);
