import mongoose from 'mongoose';
import { env } from '../config/env';
import { connectDatabase } from '../config/database';
import { CourseModel } from '../models/Course';
import { ModuleModel } from '../models/Module';
import { LessonModel } from '../models/Lesson';
import { 
  TargetLevel, 
  LearningPolicy, 
  CourseStatus, 
  SkillTag,
  LessonType,
  LessonStatus,
  BlockType,
  CompletionConditionType
} from '@englishup/shared-types';
import { v4 as uuidv4 } from 'uuid';

async function seed() {
  await connectDatabase();
  console.log('🌱 Comprehensive Seed for Workbook Chapter 1 starting...');

  // 1. Find or Create Course
  let course = await CourseModel.findOne({ slug: 'english-upgrade-workbook-v7' });
  if (!course) {
    course = await CourseModel.create({
      title: 'English Upgrade Workbook v7',
      slug: 'english-upgrade-workbook-v7',
      shortDescription: 'General edition for everyday English and workplace communication.',
      description: 'Suitable for learners around upper-beginner to lower-intermediate level. Focuses on Vocabulary, Grammar, Natural Use, Pronunciation, and Output.',
      level: TargetLevel.ELEMENTARY,
      skillTags: [SkillTag.VOCABULARY, SkillTag.GRAMMAR, SkillTag.SPEAKING, SkillTag.WRITING],
      learningObjectives: [
        'Communicate effectively in daily life situations',
        'Use natural collocations and expressions',
        'Master core grammar for work and life',
        'Improve pronunciation and linking'
      ],
      thumbnailUrl: 'https://images.unsplash.com/photo-1503676891311-576015f66ef3?q=80&w=2080&auto=format&fit=crop',
      estimatedHours: 40,
      learningPolicy: LearningPolicy.SEQUENTIAL,
      status: CourseStatus.PUBLISHED,
      createdBy: new mongoose.Types.ObjectId(), // Placeholder admin
      publishedAt: new Date(),
    });
    console.log('✅ Course created');
  }

  // 2. Create Module for Chapter 1
  const chapter1Title = 'Chapter 1. Time, Days, Routine and Schedule';
  let module1 = await ModuleModel.findOne({ courseId: course._id, title: chapter1Title });
  if (module1) {
    console.log('🗑️ Clearing old Chapter 1 data...');
    await LessonModel.deleteMany({ moduleId: module1._id });
    await ModuleModel.deleteOne({ _id: module1._id });
  }

  module1 = await ModuleModel.create({
    courseId: course._id,
    title: chapter1Title,
    description: 'Learn to talk about time, schedules, routines and deadlines naturally.',
    orderIndex: 0,
    status: CourseStatus.PUBLISHED,
  });
  console.log('✅ Module created');

  // -------------------------------------------------------------------------
  // LESSON 1.1: Welcome & Mission
  // -------------------------------------------------------------------------
  await LessonModel.create({
    moduleId: module1._id, courseId: course._id,
    title: '1.1 Adventure Begins & Scenarios',
    type: LessonType.TEXT, orderIndex: 0, status: LessonStatus.PUBLISHED,
    blocks: [
      {
        blockId: uuidv4(), type: BlockType.RICH_TEXT, orderIndex: 0, title: 'Chapter Mission',
        data: { text: '<div class="bg-primary/5 p-6 rounded-2xl border border-primary/20"><p class="text-gray-200">Chương mở máy. Bạn không cần nói hay ngay. Chỉ cần nói được lịch, thói quen, mốc thời gian và việc đang diễn ra là đã bớt bí rất nhiều trong cả đời sống lẫn công việc.</p></div>' }
      },
      {
        blockId: uuidv4(), type: BlockType.RICH_TEXT, orderIndex: 1, title: 'Life & Work Lanes',
        data: { text: `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="p-5 rounded-xl bg-white/5 border border-white/10">
              <h4 class="font-bold text-accent mb-3 flex items-center gap-2"><span>🏠</span> Life Lane</h4>
              <ul class="space-y-2 text-sm text-gray-400">
                <li>• Hẹn café, đi ăn, đi học, đi khám</li>
                <li>• Kể lịch sáng – chiều – tối</li>
                <li>• Nói khi nào mình rảnh hoặc bận</li>
              </ul>
            </div>
            <div class="p-5 rounded-xl bg-white/5 border border-white/10">
              <h4 class="font-bold text-primary mb-3 flex items-center gap-2"><span>💼</span> Work Lane</h4>
              <ul class="space-y-2 text-sm text-gray-400">
                <li>• Báo lịch họp, check-in, deadline</li>
                <li>• Đổi mốc giờ hoặc cập nhật kế hoạch</li>
                <li>• Xác nhận availability trước khi chốt lịch</li>
              </ul>
            </div>
          </div>
        ` }
      },
      {
        blockId: uuidv4(), type: BlockType.RICH_TEXT, orderIndex: 2, title: 'Mini Dialogue (Life)',
        data: { text: `
          <div class="bg-gray-900/80 p-6 rounded-2xl border border-white/5 italic space-y-3">
            <p><strong>Linh:</strong> Are you free on Thursday evening?</p>
            <p><strong>Nam:</strong> I’m tied up until 7, but I’m available after that.</p>
            <p><strong>Linh:</strong> Great. Let’s meet at 7:30 then.</p>
            <p><strong>Nam:</strong> Sounds good. Please text me in advance if the plan changes.</p>
          </div>
        ` }
      },
      {
        blockId: uuidv4(), type: BlockType.RICH_TEXT, orderIndex: 3, title: 'Short Text (Work)',
        data: { text: `
          <div class="p-6 rounded-2xl bg-white/5 border-l-4 border-primary">
            <p class="text-gray-200">"Hi team, I’m currently finishing the report, so I need to move our check-in to 3 p.m. today. The deadline is still Friday, and I’ll send the updated schedule right after lunch."</p>
          </div>
        ` }
      }
    ]
  });

  // -------------------------------------------------------------------------
  // LESSON 1.2: Core Vocabulary Master
  // -------------------------------------------------------------------------
  const vocabTable = `
    <div class="overflow-x-auto rounded-xl border border-white/10 bg-black/20">
      <table class="min-w-full divide-y divide-white/10 text-xs">
        <thead class="bg-white/5 uppercase font-bold text-gray-500">
          <tr><th class="px-4 py-3 text-left">Priority</th><th class="px-4 py-3 text-left">Word / chunk</th><th class="px-4 py-3 text-left">Meaning</th><th class="px-4 py-3 text-left">Example</th></tr>
        </thead>
        <tbody class="divide-y divide-white/10 text-gray-300">
          <tr><td class="px-4 py-3 text-primary">Must Know</td><td class="px-4 py-3 font-bold">weekday</td><td class="px-4 py-3">ngày trong tuần</td><td class="px-4 py-3 italic">"I usually study English on <b>weekdays</b>..."</td></tr>
          <tr><td class="px-4 py-3 text-primary">Must Know</td><td class="px-4 py-3 font-bold">weekend</td><td class="px-4 py-3">cuối tuần</td><td class="px-4 py-3 italic">"At the <b>weekend</b>, I review old lessons."</td></tr>
          <tr><td class="px-4 py-3 text-primary">Must Know</td><td class="px-4 py-3 font-bold">routine</td><td class="px-4 py-3">thói quen / nếp sinh hoạt</td><td class="px-4 py-3 italic">"My morning <b>routine</b> is simple..."</td></tr>
          <tr><td class="px-4 py-3 text-primary">Must Know</td><td class="px-4 py-3 font-bold">schedule</td><td class="px-4 py-3">lịch / thời khóa biểu</td><td class="px-4 py-3 italic">"My <b>schedule</b> is quite full this month."</td></tr>
          <tr><td class="px-4 py-3 text-primary">Must Know</td><td class="px-4 py-3 font-bold">currently</td><td class="px-4 py-3">hiện tại / lúc này</td><td class="px-4 py-3 italic">"I am <b>currently</b> focusing on speaking."</td></tr>
          <tr><td class="px-4 py-3 text-primary">Must Know</td><td class="px-4 py-3 font-bold">available</td><td class="px-4 py-3">rảnh / sẵn có</td><td class="px-4 py-3 italic">"Are you <b>available</b> on Thursday afternoon?"</td></tr>
          <tr><td class="px-4 py-3 text-accent">Useful</td><td class="px-4 py-3 font-bold">appointment</td><td class="px-4 py-3">cuộc hẹn</td><td class="px-4 py-3 italic">"I have a dentist <b>appointment</b> at 9 a.m."</td></tr>
          <tr><td class="px-4 py-3 text-accent">Useful</td><td class="px-4 py-3 font-bold">deadline</td><td class="px-4 py-3">hạn chót</td><td class="px-4 py-3 italic">"The <b>deadline</b> is next Friday."</td></tr>
          <tr><td class="px-4 py-3 text-accent">Useful</td><td class="px-4 py-3 font-bold">in advance</td><td class="px-4 py-3">trước / trước đó</td><td class="px-4 py-3 italic">"Please let me know <b>in advance</b>..."</td></tr>
          <tr><td class="px-4 py-3 text-accent">Useful</td><td class="px-4 py-3 font-bold">usually</td><td class="px-4 py-3">thường xuyên</td><td class="px-4 py-3 italic">"I <b>usually</b> do vocabulary review..."</td></tr>
        </tbody>
      </table>
    </div>
  `;

  await LessonModel.create({
    moduleId: module1._id, courseId: course._id,
    title: '1.2 Core Vocabulary Master',
    type: LessonType.TEXT, orderIndex: 1, status: LessonStatus.PUBLISHED,
    blocks: [
      {
        blockId: uuidv4(), type: BlockType.RICH_TEXT, orderIndex: 0, title: 'Vocabulary Summary Table',
        data: { text: vocabTable }
      },
      {
        blockId: uuidv4(), type: BlockType.RICH_TEXT, orderIndex: 1, title: 'Priority Focus',
        data: { text: '<p class="text-sm text-gray-400">Priority tags help learners focus: <strong>Must know first</strong>, then <strong>Useful</strong>. The example sentence keeps the target word or chunk in bold.</p>' }
      }
    ]
  });

  // -------------------------------------------------------------------------
  // LESSON 1.3: Expanded Time Bank
  // -------------------------------------------------------------------------
  await LessonModel.create({
    moduleId: module1._id, courseId: course._id,
    title: '1.3 Expanded Time Bank',
    type: LessonType.TEXT, orderIndex: 2, status: LessonStatus.PUBLISHED,
    blocks: [
      {
        blockId: uuidv4(), type: BlockType.RICH_TEXT, orderIndex: 0, title: 'Days & Months',
        data: { text: `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="bg-panel p-5 rounded-2xl border border-white/5">
              <h5 class="text-primary font-bold mb-3 uppercase tracking-wider text-xs">Days of the week</h5>
              <p class="text-gray-300 text-sm">Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.</p>
              <p class="text-xs text-gray-500 mt-2 italic">* Use "on Monday"</p>
            </div>
            <div class="bg-panel p-5 rounded-2xl border border-white/5">
              <h5 class="text-accent font-bold mb-3 uppercase tracking-wider text-xs">Months of the year</h5>
              <p class="text-gray-300 text-sm">January, February, March, April, May, June, July, August, September, October, November, December.</p>
              <p class="text-xs text-gray-500 mt-2 italic">* Use "in January"</p>
            </div>
          </div>
        ` }
      },
      {
        blockId: uuidv4(), type: BlockType.RICH_TEXT, orderIndex: 1, title: 'Expressions and Time Phrases',
        data: { text: `
          <div class="space-y-3">
            <div class="p-3 bg-white/5 rounded-lg border border-white/5 flex justify-between"><span class="font-bold">Three times a day</span><span>Ba lần mỗi ngày</span></div>
            <div class="p-3 bg-white/5 rounded-lg border border-white/5 flex justify-between"><span class="font-bold">Fortnight</span><span>Hai tuần</span></div>
            <div class="p-3 bg-white/5 rounded-lg border border-white/5 flex justify-between"><span class="font-bold">Midday / Midnight</span><span>Giữa trưa / Nửa đêm</span></div>
            <div class="p-3 bg-white/5 rounded-lg border border-white/5 flex justify-between"><span class="font-bold">Decade / Century / Millennium</span><span>Thập kỷ / Thế kỷ / Thiên niên kỷ</span></div>
          </div>
        ` }
      }
    ]
  });

  // -------------------------------------------------------------------------
  // LESSON 1.4: Grammar & Natural Use
  // -------------------------------------------------------------------------
  await LessonModel.create({
    moduleId: module1._id, courseId: course._id,
    title: '1.4 Grammar & Natural Use',
    type: LessonType.TEXT, orderIndex: 3, status: LessonStatus.PUBLISHED,
    blocks: [
      {
        blockId: uuidv4(), type: BlockType.GRAMMAR_NOTE, orderIndex: 0, title: 'Present Simple vs Present Continuous',
        data: { text: `
          <div class="space-y-4">
            <p><strong>Present Simple:</strong> Cho routine (thói quen). Signal: usually, every day.</p>
            <p><strong>Present Continuous:</strong> Cho việc đang diễn ra hoặc kế hoạch gần. Signal: currently, right now.</p>
            <div class="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl text-yellow-200 text-sm">
              Note: Hay trộn "I am usually..." cho routine và dùng sai on / in / at.
            </div>
          </div>
        ` }
      },
      {
        blockId: uuidv4(), type: BlockType.RICH_TEXT, orderIndex: 1, title: 'Natural English + Collocation Box',
        data: { text: `
          <div class="space-y-3 italic text-gray-300">
            <p>• "Let’s lock in a time for tomorrow."</p>
            <p>• "I’m a bit tied up this morning."</p>
            <p>• "Can we move this to tomorrow afternoon?"</p>
          </div>
        ` }
      }
    ]
  });

  // -------------------------------------------------------------------------
  // LESSON 1.5: Pronunciation & Linking
  // -------------------------------------------------------------------------
  await LessonModel.create({
    moduleId: module1._id, courseId: course._id,
    title: '1.5 Pronunciation & Linking',
    type: LessonType.TEXT, orderIndex: 4, status: LessonStatus.PUBLISHED,
    blocks: [
      {
        blockId: uuidv4(), type: BlockType.RICH_TEXT, orderIndex: 0, title: 'High-value practice',
        data: { text: `
          <div class="space-y-6">
            <div class="p-4 bg-white/5 rounded-xl">
              <h5 class="text-xs text-gray-500 uppercase mb-2">Word stress</h5>
              <p class="text-lg"><strong>SCHE</strong>-dule, a-<strong>VAI</strong>-la-ble, ap-<strong>POINT</strong>-ment, <strong>CUR</strong>-rent-ly</p>
            </div>
            <div class="p-4 bg-white/5 rounded-xl">
              <h5 class="text-xs text-gray-500 uppercase mb-2">Linking & Contrast</h5>
              <p class="italic">"Are you available_on Thursday_afternoon?"</p>
              <p class="mt-2">Easy contrast: <strong>live / leave</strong></p>
            </div>
          </div>
        ` }
      }
    ]
  });

  // -------------------------------------------------------------------------
  // LESSON 1.6: Practice Arena (Part 1)
  // -------------------------------------------------------------------------
  await LessonModel.create({
    moduleId: module1._id, courseId: course._id,
    title: '1.6 Practice Arena (Recognition)',
    type: LessonType.QUIZ, orderIndex: 5, status: LessonStatus.PUBLISHED,
    blocks: [
      {
        blockId: uuidv4(), type: BlockType.FILL_BLANK, orderIndex: 0, title: 'Fill the gap (A)',
        data: { text: `Nam: I’m tied up until 7, but I’m [blank:available] after that.` }
      },
      {
        blockId: uuidv4(), type: BlockType.FILL_BLANK, orderIndex: 1, title: 'Fill the gap (B)',
        data: { text: `Please text me in [blank:advance] if the plan changes.` }
      },
      {
        blockId: uuidv4(), type: BlockType.QUIZ, orderIndex: 2, title: 'Common Mistakes',
        data: {
          question: 'I usually wake up at 6:30 ___ weekdays.',
          options: [{id:'a', text:'in', isCorrect:false}, {id:'b', text:'on', isCorrect:true}, {id:'c', text:'at', isCorrect:false}],
          explanation: 'Dùng "on" cho các ngày trong tuần.'
        }
      }
    ]
  });

  // -------------------------------------------------------------------------
  // LESSON 1.7: Practice Arena (Advanced)
  // -------------------------------------------------------------------------
  await LessonModel.create({
    moduleId: module1._id, courseId: course._id,
    title: '1.7 Practice Arena (Interactive)',
    type: LessonType.QUIZ, orderIndex: 6, status: LessonStatus.PUBLISHED,
    blocks: [
      {
        blockId: uuidv4(), type: BlockType.MATCHING_PAIRS, orderIndex: 0, title: 'Match nhanh (Booster 1)',
        data: {
          pairs: [
            { id: uuidv4(), left: 'deadline', right: 'hạn chót' },
            { id: uuidv4(), left: 'routine', right: 'thói quen' },
            { id: uuidv4(), left: 'available', right: 'rảnh rỗi' },
            { id: uuidv4(), left: 'appointment', right: 'cuộc hẹn' }
          ]
        }
      },
      {
        blockId: uuidv4(), type: BlockType.SENTENCE_ORDERING, orderIndex: 1, title: 'Sentence Ordering (Grammar)',
        data: { correctSentence: 'I usually study English on Sunday evenings .' }
      },
      {
        blockId: uuidv4(), type: BlockType.CATEGORIZATION, orderIndex: 2, title: 'Prepositions Buckets',
        data: {
          categories: [{id:'on', name:'On'}, {id:'in', name:'In'}, {id:'at', name:'At'}],
          items: [
            {id:uuidv4(), text:'Monday', categoryId:'on'},
            {id:uuidv4(), text:'July', categoryId:'in'},
            {id:uuidv4(), text:'7:30 p.m.', categoryId:'at'},
            {id:uuidv4(), text:'Night', categoryId:'at'}
          ]
        }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 3, title: 'Audio Dictation (Full context)',
        data: { correctText: 'My schedule is quite full this month , so I need to plan in advance .' }
      },
      {
        blockId: uuidv4(), type: BlockType.ERROR_IDENTIFICATION, orderIndex: 4, title: 'Spot the Guru Error',
        data: {
          parts: [
            {id:uuidv4(), text:'I', isInteractive:false},
            {id:uuidv4(), text:'am', isInteractive:true, isError:true, correction:''},
            {id:uuidv4(), text:'usually', isInteractive:true},
            {id:uuidv4(), text:'study', isInteractive:true},
            {id:uuidv4(), text:'English', isInteractive:true},
            {id:uuidv4(), text:'at', isInteractive:true, isError:true, correction:'on'},
            {id:uuidv4(), text:'weekdays.', isInteractive:false}
          ]
        }
      }
    ]
  });

  // -------------------------------------------------------------------------
  // LESSON 1.8: Final Mission: Output
  // -------------------------------------------------------------------------
  await LessonModel.create({
    moduleId: module1._id, courseId: course._id,
    title: '1.8 Final Mission: Output',
    type: LessonType.QUIZ, orderIndex: 7, status: LessonStatus.PUBLISHED,
    blocks: [
      {
        blockId: uuidv4(), type: BlockType.SPEAKING_PRONUNCIATION, orderIndex: 0, title: 'Speaking Mission',
        data: { 
          text: 'My morning routine is simple: coffee, a short walk, then work.',
          prompt: 'Nói 1 phút về weekday routine của bạn.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.WRITING_PROMPT, orderIndex: 1, title: 'Writing Mission',
        data: { 
          text: 'Tình huống: Bạn cần báo đồng nghiệp rằng bạn đang trễ 20 phút và muốn dời lịch check-in sang 3 p.m. Hãy viết 3–4 câu. Bắt buộc dùng: currently, delayed, schedule, in advance.'
        }
      }
    ],
    aiConfig: {
      chatbotEnabled: true,
      systemPrompt: "You are an English Tutor. Help the user with their Chapter 1 final output task about schedule and routine."
    }
  });

  console.log('✨ Seed complete! 8 detailed lessons injected for Chapter 1.');
  process.exit(0);
}

seed().catch(err => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
