import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const ProgressSchema = new mongoose.Schema({}, { strict: false });
const Progress = mongoose.model('Progress', ProgressSchema, 'progresses');

const CourseSchema = new mongoose.Schema({}, { strict: false });
const CourseModel = mongoose.model('Course', CourseSchema, 'courses');

const ModuleSchema = new mongoose.Schema({}, { strict: false });
const ModuleModel = mongoose.model('Module', ModuleSchema, 'modules');

const LessonSchema = new mongoose.Schema({}, { strict: false });
const LessonModel = mongoose.model('Lesson', LessonSchema, 'lessons');

async function test() {
  await mongoose.connect(process.env.MONGODB_URI || '');
  console.log('Connected DB');

  const p = await Progress.findOne({ lessonId: { $exists: false } }).lean();
  if(!p) { console.log('no enrollment'); process.exit(0); }

  const userId = p.userId;
  console.log('Testing userId', userId);

  // Fake a call to CourseDetail:
  const courses = await CourseModel.find({}).lean();
  console.log('--- DB Data ---');
  for (const c of courses) {
    const modules = await ModuleModel.find({ courseId: c._id, status: 'PUBLISHED' }).lean();
    let totalC = 0;
    for (const m of modules) {
      const lessons = await LessonModel.find({ moduleId: m._id, status: 'PUBLISHED' }).lean();
      totalC += lessons.length;
      console.log(`Course ${c._id} Module ${m._id} lessons length: ${lessons.length}`);
    }
    console.log(`Course ${c._id} Total Course Landing Lessons: ${totalC}`);
  }

  // Dashboard Logic:
  const enrollments = await Progress.find({ userId, lessonId: { $exists: false } }).lean();
  const courseIds = enrollments.map(e => e.courseId);

  const publishedModules = await ModuleModel.find({ courseId: { $in: courseIds }, status: 'PUBLISHED' }).lean();
  const publishedModuleIds = publishedModules.map(m => m._id);

  const allLessons = await LessonModel.find({ 
    courseId: { $in: courseIds }, 
    moduleId: { $in: publishedModuleIds },
    status: 'PUBLISHED' 
  }).lean();

  console.log('\n--- Dashboard Data ---');
  for (const e of enrollments) {
      const courseModules = publishedModules.filter(m => m.courseId.toString() === e.courseId.toString());
      const courseLessons = courseModules.flatMap(m => 
        allLessons.filter(l => l.moduleId.toString() === m._id.toString())
      );
      
      console.log(`Course ${e.courseId} Total Dashboard Lessons: ${courseLessons.length}`);
      
      const allLessonProgresses = await Progress.find({
        userId, courseId: e.courseId, lessonId: { $exists: true }
      }).lean();
      const completed = allLessonProgresses.filter(p => p.status === 'COMPLETED').length;
      console.log(`Course ${e.courseId} Completed: ${completed}`);
  }

  process.exit(0);
}

test().catch(console.error);
