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

async function fix() {
  await mongoose.connect(process.env.MONGODB_URI || '');
  console.log('Connected to DB');

  const lessons = await Lesson.find({}).lean();
  for (const lesson of lessons) {
    if (lesson.moduleId) {
       const mod = await Module.findById(lesson.moduleId).lean();
       if (mod && mod.courseId.toString() !== lesson.courseId.toString()) {
           await Lesson.updateOne({ _id: lesson._id }, { $set: { courseId: mod.courseId } });
           console.log(`Fixed courseId for lesson ${lesson.title}`);
       }
    }
  }

  const progresses = await Progress.find({ lessonId: { $exists: true } }).lean();
  for (const p of progresses) {
     const lesson = await Lesson.findById(p.lessonId).lean();
     if (lesson && lesson.courseId.toString() !== p.courseId.toString()) {
         await Progress.updateOne({ _id: p._id }, { $set: { courseId: lesson.courseId } });
         console.log(`Fixed courseId for progress of lesson ${lesson.title}`);
     }
  }
  
  process.exit(0);
}

fix().catch(console.error);
