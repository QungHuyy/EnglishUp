
import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

const ProgressSchema = new mongoose.Schema({}, { strict: false });
const Progress = mongoose.model('Progress', ProgressSchema, 'progresses');

const UserSchema = new mongoose.Schema({}, { strict: false });
const User = mongoose.model('User', UserSchema, 'users');

async function test() {
  await mongoose.connect(process.env.MONGODB_URI || '');
  
  const anyProg = await Progress.findOne({ lessonId: { $exists: false } }).lean();
  if(!anyProg) return console.log('No prog');
  const user = await User.findById(anyProg.userId).lean();

  const res = await fetch('http://localhost:3000/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: user.email,
      password: 'password123'
    })
  });
  const data = await res.json();
  const token = data.data.token;
  
  const progressRes = await fetch('http://localhost:3000/api/user/courses/enrollments/my-progress', {
    headers: { Authorization: `Bearer ${token}` }
  });
  const progData = await progressRes.json();
  console.log(JSON.stringify(progData, null, 2));

  process.exit(0);
}

test().catch(console.error);
