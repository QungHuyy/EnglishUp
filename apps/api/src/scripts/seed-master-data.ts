import mongoose from 'mongoose';
import { env } from '../config/env';
import { connectDatabase } from '../config/database';
import { UserModel } from '../models/User';
import { CourseModel } from '../models/Course';
import { ModuleModel } from '../models/Module';
import { LessonModel } from '../models/Lesson';
import { 
  UserRole, 
  UserStatus, 
  TargetLevel, 
  LearningPolicy, 
  CourseStatus, 
  SkillTag,
  LessonType,
  LessonStatus,
  BlockType,
  CompletionConditionType
} from '@englishup/shared-types';
import bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';

async function seed() {
  await connectDatabase();
  console.log('🌱 Starting Seed Master Data...');

  // 1. Create Users
  const salt = await bcrypt.genSalt(10);
  const hashedAdminPassword = await bcrypt.hash('admin123', salt);
  const hashedUserPassword = await bcrypt.hash('user123', salt);

  await UserModel.deleteMany({});
  
  const admin = await UserModel.create({
    fullName: 'EnglishUp Admin',
    email: 'admin@englishup.com',
    passwordHash: hashedAdminPassword,
    role: UserRole.ADMIN,
    status: UserStatus.ACTIVE,
  });

  const user = await UserModel.create({
    fullName: 'Test Student',
    email: 'user@englishup.com',
    passwordHash: hashedUserPassword,
    role: UserRole.USER,
    status: UserStatus.ACTIVE,
    targetLevel: TargetLevel.BEGINNER,
  });

  console.log('✅ Users created: admin@englishup.com, user@englishup.com');

  // 2. Create Course
  await CourseModel.deleteMany({});
  await ModuleModel.deleteMany({});
  await LessonModel.deleteMany({});

  const course = await CourseModel.create({
    title: 'Master English: From Zero to Hero',
    slug: 'master-english-zero-to-hero',
    shortDescription: 'The ultimate guide for beginners to start their English journey.',
    description: 'This comprehensive course covers everything from basic greetings to everyday conversations. Perfect for absolute beginners.',
    level: TargetLevel.BEGINNER,
    skillTags: [SkillTag.VOCABULARY, SkillTag.READING, SkillTag.GRAMMAR],
    learningObjectives: ['Introduce yourself', 'Order food in English', 'Ask for directions'],
    prerequisites: ['None'],
    thumbnailUrl: 'https://images.unsplash.com/photo-1543167606-93b5e679bb1c?q=80&w=2070&auto=format&fit=crop',
    estimatedHours: 10,
    learningPolicy: LearningPolicy.FREE,
    status: CourseStatus.PUBLISHED,
    createdBy: admin._id,
    publishedAt: new Date(),
  });

  console.log('✅ Course created: Master English');

  // 3. Create Modules
  const module1 = await ModuleModel.create({
    courseId: course._id,
    title: 'Module 1: Getting Started',
    description: 'Basic introductions and greetings.',
    orderIndex: 0,
    status: CourseStatus.PUBLISHED,
  });

  const module2 = await ModuleModel.create({
    courseId: course._id,
    title: 'Module 2: Daily Life',
    description: 'Talking about your day and habits.',
    orderIndex: 1,
    status: CourseStatus.PUBLISHED,
  });

  console.log('✅ Modules created');

  // 4. Create Lessons for Module 1
  
  // Lesson 1: Introduction (TEXT)
  await LessonModel.create({
    moduleId: module1._id,
    courseId: course._id,
    title: '1.1 Welcome to EnglishUp',
    type: LessonType.TEXT,
    orderIndex: 0,
    status: LessonStatus.PUBLISHED,
    blocks: [
      {
        blockId: uuidv4(),
        type: BlockType.RICH_TEXT,
        orderIndex: 0,
        required: true,
        data: {
          text: 'Welcome to the course! English is a bridge to the world. In this lesson, we will explore the platform and set our goals.'
        }
      },
      {
        blockId: uuidv4(),
        type: BlockType.TIP_BOX,
        orderIndex: 1,
        required: false,
        data: {
          text: 'Tip: Try to practice speaking out loud even when reading text!'
        }
      }
    ],
    completionPolicy: {
      mode: 'ALL_REQUIRED',
      conditions: [{ type: CompletionConditionType.REQUIRED_BLOCKS_COMPLETED }]
    },
    aiConfig: {
      chatbotEnabled: true,
      suggestedPrompts: ['How do I start?', 'Why should I learn English?']
    }
  });

  // Lesson 2: Greetings Quiz (QUIZ)
  await LessonModel.create({
    moduleId: module1._id,
    courseId: course._id,
    title: '1.2 Greetings Quiz',
    type: LessonType.QUIZ,
    orderIndex: 1,
    status: LessonStatus.PUBLISHED,
    blocks: [
      {
        blockId: uuidv4(),
        type: BlockType.QUIZ,
        orderIndex: 0,
        required: true,
        data: {
          question: 'What is the most common way to say "Hello" in the morning?',
          options: [
            { id: '1', text: 'Good Night', isCorrect: false },
            { id: '2', text: 'Good Morning', isCorrect: true },
            { id: '3', text: 'Good Evening', isCorrect: false }
          ],
          explanation: '"Good Morning" is used from sunrise until noon.'
        }
      }
    ],
    completionPolicy: {
      mode: 'ALL_REQUIRED',
      conditions: [{ type: CompletionConditionType.QUIZ_PASSED }]
    },
    aiConfig: {
      chatbotEnabled: true
    }
  });

  // Lesson 3: Interactive Practice (FLASHCARD & FILL BLANK)
  await LessonModel.create({
    moduleId: module1._id,
    courseId: course._id,
    title: '1.3 Vocabulary & Practice',
    type: LessonType.TEXT,
    orderIndex: 2,
    status: LessonStatus.PUBLISHED,
    blocks: [
      {
        blockId: uuidv4(),
        type: BlockType.FLASHCARD,
        orderIndex: 0,
        required: true,
        data: {
          cards: [
            { id: 'c1', term: 'Hello', meaning: 'Xin chào', pronunciation: '/həˈləʊ/', example: 'Hello, how are you?' },
            { id: 'c2', term: 'Teacher', meaning: 'Giáo viên', pronunciation: '/ˈtiːtʃə(r)/', example: 'Our teacher is very kind.' }
          ]
        }
      },
      {
        blockId: uuidv4(),
        type: BlockType.FILL_BLANK,
        orderIndex: 1,
        required: true,
        data: {
          text: 'I [blank:am] a student. Nice to [blank:meet] you.'
        }
      }
    ],
    completionPolicy: {
      mode: 'ALL_REQUIRED',
      conditions: [{ type: CompletionConditionType.REQUIRED_BLOCKS_COMPLETED }]
    },
    aiConfig: {
      chatbotEnabled: true
    }
  });

  console.log('✅ Lessons created');
  console.log('✨ Seed complete! You can now login with user@englishup.com / user123');
  
  process.exit(0);
}

seed().catch(err => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
