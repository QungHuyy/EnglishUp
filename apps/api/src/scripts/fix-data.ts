import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const ModuleSchema = new mongoose.Schema({}, { strict: false });
const Module = mongoose.model('Module', ModuleSchema, 'modules');

const LessonSchema = new mongoose.Schema({}, { strict: false });
const Lesson = mongoose.model('Lesson', LessonSchema, 'lessons');

const ProgressSchema = new mongoose.Schema({}, { strict: false });
const Progress = mongoose.model('Progress', ProgressSchema, 'progresses');

async function check() {
  await mongoose.connect(process.env.MONGODB_URI || '');
  console.log('Connected to DB');

  // Fix Lessons
  const badLessons = await Lesson.find({ courseId: new mongoose.Types.ObjectId("650000000000000000000000") }).lean();
  console.log(`Found ${badLessons.length} bad lessons`);
  for (const lesson of badLessons) {
    const mod = await Module.findById(lesson.moduleId).lean();
    if (mod) {
      await Lesson.updateOne({ _id: lesson._id }, { $set: { courseId: mod.courseId } });
      console.log(`Fixed lesson ${lesson.title} courseId to ${mod.courseId}`);
    }
  }

  // Fix Progress
  const badProgresses = await Progress.find({ courseId: new mongoose.Types.ObjectId("650000000000000000000000") }).lean();
  console.log(`Found ${badProgresses.length} bad progresses`);
  for (const prog of badProgresses) {
    if (prog.moduleId) {
      const mod = await Module.findById(prog.moduleId).lean();
      if (mod) {
        await Progress.updateOne({ _id: prog._id }, { $set: { courseId: mod.courseId } });
        console.log(`Fixed progress courseId to ${mod.courseId}`);
      }
    } else if (prog.lessonId) {
      const lesson = await Lesson.findById(prog.lessonId).lean();
      if (lesson) {
        await Progress.updateOne({ _id: prog._id }, { $set: { courseId: lesson.courseId } });
        console.log(`Fixed progress courseId to ${lesson.courseId}`);
      }
    }
  }

  console.log('Done!');
  process.exit(0);
}

check().catch(console.error);
