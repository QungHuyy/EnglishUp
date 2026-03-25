import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
import path from 'path';
import { userCourseService } from './modules/user/course/course.service';

dotenv.config({ path: path.join(__dirname, '../.env') });

async function check() {
  await mongoose.connect(process.env.MONGODB_URI || '');
  console.log('Connected to DB');

  // Find a user ID
  const Progress = mongoose.model('Progress', new mongoose.Schema({}, { strict: false }), 'progresses');
  const anyProg = await Progress.findOne({}).lean();
  if (!anyProg) {
    console.log('No progress found');
    process.exit(0);
  }

  const userId = anyProg.userId.toString();
  console.log('Testing for user:', userId);

  const enrollments = await userCourseService.getEnrollments(userId);
  
  console.log(JSON.stringify(enrollments.map(e => ({
    courseId: e.courseId,
    title: e.course.title,
    calculatedPercent: e.completionPercent,
    status: e.status
  })), null, 2));

  process.exit(0);
}

check().catch(console.error);
