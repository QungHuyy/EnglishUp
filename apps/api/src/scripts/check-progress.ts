import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const ProgressSchema = new mongoose.Schema({}, { strict: false });
const Progress = mongoose.model('Progress', ProgressSchema, 'progresses');

const LessonSchema = new mongoose.Schema({}, { strict: false });
const Lesson = mongoose.model('Lesson', LessonSchema, 'lessons');

async function check() {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/englishup');
  
  const pg = await Progress.find({}).lean();
  console.log('--- ALL PROGRESS ---');
  console.log(JSON.stringify(pg, null, 2));

  const ls = await Lesson.find({}).lean();
  console.log('\n--- ALL LESSONS ---');
  console.log(JSON.stringify(ls, null, 2));
  
  process.exit(0);
}

check().catch(console.error);
