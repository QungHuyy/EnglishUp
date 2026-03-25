import mongoose from 'mongoose';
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
  BlockType
} from '@englishup/shared-types';
import { v4 as uuidv4 } from 'uuid';

/**
 * PART 1 — Lessons 1–5 (33 blocks)
 * Creates Course + Module + Lessons 1-5
 */
async function seedPart1() {
  await connectDatabase();
  console.log('🌱 [Part 1/4] Seeding Everyday Foundation — Lessons 1–5...');

  // 1. Find or Create Course
  let course = await CourseModel.findOne({ slug: 'english-upgrade-workbook-v7' });
  if (!course) {
    course = await CourseModel.create({
      title: 'English Upgrade Workbook v7',
      slug: 'english-upgrade-workbook-v7',
      shortDescription: 'General edition for everyday English and workplace communication.',
      description: 'Suitable for learners around upper-beginner to lower-intermediate level.',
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
      createdBy: new mongoose.Types.ObjectId(),
      publishedAt: new Date(),
    });
    console.log('✅ Course created');
  }

  // 2. Create Module — Everyday Foundation
  const moduleTitle = 'Everyday Foundation';
  let efModule = await ModuleModel.findOne({ courseId: course._id, title: moduleTitle });
  if (efModule) {
    console.log('🗑️  Clearing old Everyday Foundation data...');
    await LessonModel.deleteMany({ moduleId: efModule._id });
    await ModuleModel.deleteOne({ _id: efModule._id });
  }

  efModule = await ModuleModel.create({
    courseId: course._id,
    title: moduleTitle,
    description: 'Nói giờ giấc, lịch hẹn, routine và deadline bằng câu ngắn nhưng tự nhiên. End goal: Nói 45–60 giây về routine · Viết 5–8 câu cập nhật lịch.',
    orderIndex: 1,
    status: CourseStatus.PUBLISHED,
  });
  console.log('✅ Module created:', efModule._id.toString());

  // =========================================================================
  // LESSON 1 — Chapter Mission & Module Overview (4 blocks)
  // =========================================================================
  await LessonModel.create({
    moduleId: efModule._id, courseId: course._id,
    title: 'Chapter Mission & Module Overview',
    type: LessonType.TEXT, orderIndex: 0, status: LessonStatus.PUBLISHED,
    blocks: [
      {
        blockId: uuidv4(), type: BlockType.RICH_TEXT, orderIndex: 0,
        title: 'Chapter Mission',
        data: {
          text: '<div class="bg-primary/5 p-6 rounded-2xl border border-primary/20 space-y-4"><div class="flex items-center gap-2 mb-1"><span class="text-xs font-bold uppercase tracking-widest text-primary/60">Phase 1</span></div><h2 class="text-xl font-bold text-white">Everyday Foundation</h2><p class="text-gray-300">Chương mở máy. Bạn không cần nói hay ngay. Chỉ cần nói được lịch, thói quen, mốc thời gian và việc đang diễn ra là đã bớt bí rất nhiều trong cả đời sống lẫn công việc.</p><div class="mt-3 p-3 bg-white/5 rounded-xl"><p class="text-sm text-gray-400">🎯 <strong class="text-white">End goal:</strong> Nói 45–60 giây về routine · Viết 5–8 câu cập nhật lịch</p></div></div>'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.RICH_TEXT, orderIndex: 1,
        title: 'What You\'ll Be Able to Do',
        data: {
          text: '<div class="grid grid-cols-1 md:grid-cols-2 gap-4"><div class="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-5"><p class="text-blue-300 font-bold mb-3">🌿 Life Lane</p><ul class="space-y-2 text-sm text-gray-300"><li>• Hẹn café, đi ăn, đi học, đi khám</li><li>• Kể lịch sáng – chiều – tối</li><li>• Nói khi nào mình rảnh hoặc bận</li></ul></div><div class="bg-orange-500/10 border border-orange-500/20 rounded-2xl p-5"><p class="text-orange-300 font-bold mb-3">💼 Work Lane</p><ul class="space-y-2 text-sm text-gray-300"><li>• Báo lịch họp, check-in, deadline</li><li>• Đổi mốc giờ hoặc cập nhật kế hoạch</li><li>• Xác nhận availability trước khi chốt lịch</li></ul></div></div>'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.RICH_TEXT, orderIndex: 2,
        title: 'Tình huống bạn sẽ dùng được',
        data: {
          text: '<div class="space-y-3"><p class="text-gray-400 text-sm">Sau module này bạn xử lý được 3 tình huống sau mà không phải dừng lại để dịch:</p><div class="flex flex-col gap-3"><div class="flex items-start gap-3 p-3 bg-white/5 rounded-xl"><span class="text-2xl">📱</span><div><p class="text-white font-semibold text-sm">Hẹn bạn bè</p><p class="text-gray-400 text-xs">"Are you free on Thursday? / I\'m tied up until 7."</p></div></div><div class="flex items-start gap-3 p-3 bg-white/5 rounded-xl"><span class="text-2xl">🗣️</span><div><p class="text-white font-semibold text-sm">Kể thói quen hằng ngày</p><p class="text-gray-400 text-xs">"My morning routine is simple. I usually wake up at 6:30."</p></div></div><div class="flex items-start gap-3 p-3 bg-white/5 rounded-xl"><span class="text-2xl">💼</span><div><p class="text-white font-semibold text-sm">Đổi lịch họp / check-in</p><p class="text-gray-400 text-xs">"I\'m currently finishing the report. Can we move the check-in to 3 p.m.?"</p></div></div></div></div>'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.RICH_TEXT, orderIndex: 3,
        title: 'Cách module này hoạt động',
        data: {
          text: '<div class="space-y-2"><p class="text-gray-400 text-sm mb-3">Module được thiết kế theo 4 giai đoạn liên tiếp:</p><div class="flex flex-col gap-2"><div class="flex items-center gap-3 p-3 bg-white/5 rounded-xl"><span class="w-7 h-7 rounded-full bg-blue-500 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">1</span><div><p class="text-white text-sm font-semibold">Input First</p><p class="text-gray-400 text-xs">Đọc & nghe câu thực tế trước khi học lý thuyết</p></div></div><div class="flex items-center gap-3 p-3 bg-white/5 rounded-xl"><span class="w-7 h-7 rounded-full bg-green-500 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">2</span><div><p class="text-white text-sm font-semibold">Vocabulary</p><p class="text-gray-400 text-xs">Học từ theo nhóm có ngữ cảnh, không học lẻ</p></div></div><div class="flex items-center gap-3 p-3 bg-white/5 rounded-xl"><span class="w-7 h-7 rounded-full bg-yellow-500 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">3</span><div><p class="text-white text-sm font-semibold">Grammar in Use</p><p class="text-gray-400 text-xs">Ngữ pháp gắn với ví dụ thực, luyện ngay</p></div></div><div class="flex items-center gap-3 p-3 bg-white/5 rounded-xl"><span class="w-7 h-7 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center flex-shrink-0">4</span><div><p class="text-white text-sm font-semibold">Output Tasks</p><p class="text-gray-400 text-xs">Nói & viết thật sự — không phải dịch từng chữ</p></div></div></div></div>'
        }
      }
    ]
  });
  console.log('  ✅ Lesson 1: Chapter Mission (4 blocks)');

  // =========================================================================
  // LESSON 2 — Input First: Life Lane (5 blocks)
  // =========================================================================
  await LessonModel.create({
    moduleId: efModule._id, courseId: course._id,
    title: 'Input First: Life Lane',
    type: LessonType.QUIZ, orderIndex: 1, status: LessonStatus.PUBLISHED,
    blocks: [
      {
        blockId: uuidv4(), type: BlockType.RICH_TEXT, orderIndex: 0,
        title: 'Input First — Mini Dialogue: Life Lane',
        data: {
          text: '<div class="space-y-3"><div class="flex items-center gap-2 mb-4"><span class="w-2 h-2 rounded-full bg-blue-400"></span><p class="text-blue-300 font-semibold text-sm uppercase tracking-wide">Life Lane — Hẹn gặp bạn bè</p></div><div class="flex flex-col gap-3"><div class="max-w-xs"><p class="text-xs text-blue-400 font-semibold mb-1 ml-1">Linh</p><div class="bg-blue-500/20 text-gray-200 rounded-2xl rounded-tl-sm px-4 py-3">Are you free on Thursday evening?</div></div><div class="max-w-xs self-end ml-auto"><p class="text-xs text-primary font-semibold mb-1 mr-1 text-right">Nam</p><div class="bg-primary/20 text-gray-200 rounded-2xl rounded-tr-sm px-4 py-3">I\'m tied up until 7, but I\'m <strong class="text-yellow-300">available</strong> after that.</div></div><div class="max-w-xs"><p class="text-xs text-blue-400 font-semibold mb-1 ml-1">Linh</p><div class="bg-blue-500/20 text-gray-200 rounded-2xl rounded-tl-sm px-4 py-3">Great. Let\'s meet at 7:30 then.</div></div><div class="max-w-xs self-end ml-auto"><p class="text-xs text-primary font-semibold mb-1 mr-1 text-right">Nam</p><div class="bg-primary/20 text-gray-200 rounded-2xl rounded-tr-sm px-4 py-3">Sounds good. Please text me <strong class="text-yellow-300">in advance</strong> if the plan changes.</div></div></div><div class="mt-4 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl text-yellow-200 text-xs">💡 Từ bôi vàng = từ khóa của chương. Đọc cả đoạn 2 lần to trước khi sang block tiếp.</div></div>'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 1,
        title: 'Nghe: Full Dialogue',
        data: {
          correctText: 'Are you free on Thursday evening ? I\'m tied up until 7 , but I\'m available after that . Great . Let\'s meet at 7:30 then . Sounds good . Please text me in advance if the plan changes .',
          ttsText: 'Are you free on Thursday evening? I\'m tied up until 7, but I\'m available after that. Great. Let\'s meet at 7:30 then. Sounds good. Please text me in advance if the plan changes.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 2,
        title: 'Nghe & Chép: Nam\'s first line',
        data: {
          correctText: 'I\'m tied up until 7 , but I\'m available after that .',
          ttsText: 'I\'m tied up until 7, but I\'m available after that.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 3,
        title: 'Nghe & Chép: Nam\'s second line',
        data: {
          correctText: 'Sounds good . Please text me in advance if the plan changes .',
          ttsText: 'Sounds good. Please text me in advance if the plan changes.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.FILL_BLANK, orderIndex: 4,
        title: 'Fill the Gap — Dialogue',
        data: {
          text: 'Linh: Are you free on Thursday evening?\nNam: I\'m tied up until 7, but I\'m [blank:available] after that.\nLinh: Great. Let\'s meet at 7:30 then.\nNam: Sounds good. Please text me in [blank:advance] if the plan changes.'
        }
      }
    ]
  });
  console.log('  ✅ Lesson 2: Input First — Life Lane (5 blocks)');

  // =========================================================================
  // LESSON 3 — Input First: Work Lane (6 blocks)
  // =========================================================================
  await LessonModel.create({
    moduleId: efModule._id, courseId: course._id,
    title: 'Input First: Work Lane',
    type: LessonType.QUIZ, orderIndex: 2, status: LessonStatus.PUBLISHED,
    blocks: [
      {
        blockId: uuidv4(), type: BlockType.RICH_TEXT, orderIndex: 0,
        title: 'Input First — Short Text: Work Lane',
        data: {
          text: '<div class="space-y-3"><div class="flex items-center gap-2 mb-4"><span class="w-2 h-2 rounded-full bg-orange-400"></span><p class="text-orange-300 font-semibold text-sm uppercase tracking-wide">Work Lane — Cập nhật lịch họp</p></div><div class="bg-white/5 border border-white/10 rounded-2xl p-5"><p class="text-gray-200 leading-relaxed">Hi team, I\'m <strong class="text-yellow-300">currently</strong> finishing the report, so I need to move our check-in to 3 p.m. today. The <strong class="text-yellow-300">deadline</strong> is still Friday, and I\'ll send the updated <strong class="text-yellow-300">schedule</strong> right after lunch.</p></div><div class="mt-3 p-3 bg-orange-500/10 border border-orange-500/20 rounded-xl text-orange-200 text-xs">📌 3 từ bôi vàng sẽ xuất hiện trong toàn bộ module. Nhớ cách chúng được dùng trong ngữ cảnh.</div></div>'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 1,
        title: 'Nghe & Chép: Full Work Text',
        data: {
          correctText: 'Hi team , I\'m currently finishing the report , so I need to move our check-in to 3 p.m. today . The deadline is still Friday , and I\'ll send the updated schedule right after lunch .',
          ttsText: 'Hi team, I\'m currently finishing the report, so I need to move our check-in to 3 p.m. today. The deadline is still Friday, and I\'ll send the updated schedule right after lunch.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 2,
        title: 'Nghe & Chép: currently pattern',
        data: {
          correctText: 'I\'m currently finishing the report , so I need to move our check-in to 3 p.m. today .',
          ttsText: 'I\'m currently finishing the report, so I need to move our check-in to 3 p.m. today.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 3,
        title: 'Nghe & Chép: deadline + schedule',
        data: {
          correctText: 'The deadline is still Friday , and I\'ll send the updated schedule right after lunch .',
          ttsText: 'The deadline is still Friday, and I\'ll send the updated schedule right after lunch.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.FILL_BLANK, orderIndex: 4,
        title: 'Fill the Gap — Work Text',
        data: {
          text: 'Hi team, I\'m [blank:currently] finishing the report, so I need to move our check-in to 3 p.m. today. The [blank:deadline] is still Friday, and I\'ll send the updated [blank:schedule] right after lunch.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.ERROR_IDENTIFICATION, orderIndex: 5,
        title: 'Spot the Error in Work Text',
        data: {
          parts: [
            { id: 'p1', text: 'I', isInteractive: false },
            { id: 'p2', text: 'current', isInteractive: true, isError: true, correction: 'am currently' },
            { id: 'p3', text: 'finish', isInteractive: true, isError: true, correction: 'finishing' },
            { id: 'p4', text: 'the', isInteractive: false },
            { id: 'p5', text: 'report', isInteractive: false },
            { id: 'p6', text: '.', isInteractive: false }
          ]
        }
      }
    ]
  });
  console.log('  ✅ Lesson 3: Input First — Work Lane (6 blocks)');

  // =========================================================================
  // LESSON 4 — Core Vocabulary: weekday · weekend · routine (9 blocks)
  // =========================================================================
  await LessonModel.create({
    moduleId: efModule._id, courseId: course._id,
    title: 'Core Vocabulary: weekday · weekend · routine',
    type: LessonType.QUIZ, orderIndex: 3, status: LessonStatus.PUBLISHED,
    blocks: [
      {
        blockId: uuidv4(), type: BlockType.RICH_TEXT, orderIndex: 0,
        title: 'Must Know: weekday · weekend · routine',
        data: {
          text: '<div class="space-y-4"><div class="p-4 bg-white/5 rounded-2xl border border-white/10"><div class="flex items-start justify-between"><div><p class="text-yellow-300 text-lg font-bold">weekday</p><p class="text-gray-400 text-xs mt-0.5">noun · Must Know</p></div><span class="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full">on weekdays</span></div><p class="text-gray-300 text-sm mt-2">ngày trong tuần — Thứ Hai đến Thứ Sáu</p><p class="text-gray-200 text-sm mt-2 italic">I usually study English on <strong class="text-yellow-300">weekdays</strong> after dinner.</p><p class="text-red-300 text-xs mt-2">⚠️ Giới từ: <strong>on</strong> weekdays — không dùng in/at</p></div><div class="p-4 bg-white/5 rounded-2xl border border-white/10"><div class="flex items-start justify-between"><div><p class="text-yellow-300 text-lg font-bold">weekend</p><p class="text-gray-400 text-xs mt-0.5">noun · Must Know</p></div><span class="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full">at the weekend</span></div><p class="text-gray-300 text-sm mt-2">cuối tuần — Thứ Bảy và Chủ Nhật</p><p class="text-gray-200 text-sm mt-2 italic">At the <strong class="text-yellow-300">weekend</strong>, I review old lessons instead of learning too much new stuff.</p><p class="text-red-300 text-xs mt-2">⚠️ BrE: <strong>at the</strong> weekend — không nói "in weekend"</p></div><div class="p-4 bg-white/5 rounded-2xl border border-white/10"><div class="flex items-start justify-between"><div><p class="text-yellow-300 text-lg font-bold">routine</p><p class="text-gray-400 text-xs mt-0.5">noun · Must Know</p></div><span class="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full">morning routine</span></div><p class="text-gray-300 text-sm mt-2">thói quen / nếp sinh hoạt — việc bạn lặp lại đều đặn</p><p class="text-gray-200 text-sm mt-2 italic">My morning <strong class="text-yellow-300">routine</strong> is simple: coffee, a short walk, then work.</p><p class="text-red-300 text-xs mt-2">⚠️ Đừng dịch word-by-word — "routine" không phải "thói quen thông thường" đơn giản</p></div></div>'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 1,
        title: 'Nghe & Chép: weekday example',
        data: {
          correctText: 'I usually study English on weekdays after dinner .',
          ttsText: 'I usually study English on weekdays after dinner.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 2,
        title: 'Nghe & Chép: weekend example',
        data: {
          correctText: 'At the weekend , I review old lessons instead of learning too much new stuff .',
          ttsText: 'At the weekend, I review old lessons instead of learning too much new stuff.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 3,
        title: 'Nghe & Chép: routine example',
        data: {
          correctText: 'My morning routine is simple : coffee , a short walk , then work .',
          ttsText: 'My morning routine is simple: coffee, a short walk, then work.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.FILL_BLANK, orderIndex: 4,
        title: 'Fill: weekday / weekend / routine',
        data: {
          text: '1. I usually wake up at 6:30 on [blank:weekdays].\n2. At the [blank:weekend], I spend more time with my family.\n3. My morning [blank:routine] starts with a cup of coffee.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.FILL_BLANK, orderIndex: 5,
        title: 'Fill: Preposition + weekday/weekend',
        data: {
          text: '1. I study English [blank:on] weekdays after dinner.\n2. [blank:At] the weekend, I try to relax and not open my laptop.\n3. She usually works [blank:on] weekdays from 9 to 6.\n4. [blank:At] the weekend, we have dinner together as a family.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.SENTENCE_ORDERING, orderIndex: 6,
        title: 'Sắp xếp câu: weekday',
        data: {
          correctSentence: 'I usually wake up at 6:30 on weekdays .',
          explanation: '\'Usually\' đứng sau subject (I), trước main verb (wake up). Giới từ \'on\' đi trước weekdays.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.SENTENCE_ORDERING, orderIndex: 7,
        title: 'Sắp xếp câu: morning routine',
        data: {
          correctSentence: 'My morning routine is simple : coffee , a short walk , then work .',
          explanation: 'Structure: My + [noun phrase] + is + [adjective] + colon + list. \'Morning routine\' là noun phrase — morning là adjective modifier.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.ERROR_IDENTIFICATION, orderIndex: 8,
        title: 'Spot: Sai giới từ với weekend',
        data: {
          parts: [
            { id: 'p1', text: 'In', isInteractive: true, isError: true, correction: 'At the' },
            { id: 'p2', text: 'weekend', isInteractive: false },
            { id: 'p3', text: ',', isInteractive: false },
            { id: 'p4', text: 'I', isInteractive: false },
            { id: 'p5', text: 'review', isInteractive: false },
            { id: 'p6', text: 'old', isInteractive: false },
            { id: 'p7', text: 'vocabulary', isInteractive: false },
            { id: 'p8', text: '.', isInteractive: false }
          ]
        }
      }
    ]
  });
  console.log('  ✅ Lesson 4: Vocab weekday/weekend/routine (9 blocks)');

  // =========================================================================
  // LESSON 5 — Core Vocabulary: schedule · currently · available (9 blocks)
  // =========================================================================
  await LessonModel.create({
    moduleId: efModule._id, courseId: course._id,
    title: 'Core Vocabulary: schedule · currently · available',
    type: LessonType.QUIZ, orderIndex: 4, status: LessonStatus.PUBLISHED,
    blocks: [
      {
        blockId: uuidv4(), type: BlockType.RICH_TEXT, orderIndex: 0,
        title: 'Must Know: schedule · currently · available',
        data: {
          text: '<div class="space-y-4"><div class="p-4 bg-white/5 rounded-2xl border border-white/10"><div class="flex items-start justify-between"><div><p class="text-yellow-300 text-lg font-bold">schedule</p><p class="text-gray-400 text-xs mt-0.5">noun · Must Know</p></div><span class="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full">full schedule</span></div><p class="text-gray-300 text-sm mt-2">lịch / thời khóa biểu — dùng khi mô tả kế hoạch thời gian</p><p class="text-gray-200 text-sm mt-2 italic">My <strong class="text-yellow-300">schedule</strong> is quite full this month, so I need to plan in advance.</p></div><div class="p-4 bg-white/5 rounded-2xl border border-white/10"><div class="flex items-start justify-between"><div><p class="text-yellow-300 text-lg font-bold">currently</p><p class="text-gray-400 text-xs mt-0.5">adverb · Must Know</p></div><span class="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full">currently + V-ing</span></div><p class="text-gray-300 text-sm mt-2">hiện tại / lúc này — LUÔN đi với am/is/are + V-ing</p><p class="text-gray-200 text-sm mt-2 italic">I am <strong class="text-yellow-300">currently</strong> focusing on speaking and work English.</p><p class="text-red-300 text-xs mt-2">⚠️ Không nói "I currently work" → ✅ "I am currently working"</p></div><div class="p-4 bg-white/5 rounded-2xl border border-white/10"><div class="flex items-start justify-between"><div><p class="text-yellow-300 text-lg font-bold">available</p><p class="text-gray-400 text-xs mt-0.5">adjective · Must Know</p></div><span class="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full">be available + time</span></div><p class="text-gray-300 text-sm mt-2">rảnh / sẵn có — LUÔN có động từ to be phía trước</p><p class="text-gray-200 text-sm mt-2 italic">Are you <strong class="text-yellow-300">available</strong> on Thursday afternoon?</p><p class="text-red-300 text-xs mt-2">⚠️ Đừng bỏ "be": ❌ "I available" → ✅ "I am available"</p></div></div>'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 1,
        title: 'Nghe & Chép: schedule example',
        data: {
          correctText: 'My schedule is quite full this month , so I need to plan in advance .',
          ttsText: 'My schedule is quite full this month, so I need to plan in advance.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 2,
        title: 'Nghe & Chép: currently example',
        data: {
          correctText: 'I am currently focusing on speaking and work English .',
          ttsText: 'I am currently focusing on speaking and work English.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 3,
        title: 'Nghe & Chép: available example',
        data: {
          correctText: 'Are you available on Thursday afternoon ?',
          ttsText: 'Are you available on Thursday afternoon?'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.FILL_BLANK, orderIndex: 4,
        title: 'Fill: schedule / currently / available',
        data: {
          text: '1. My [blank:schedule] is full on Tuesday, so I can only join after 4 p.m.\n2. I am [blank:currently] reviewing old vocabulary before learning new words.\n3. Are you [blank:available] tomorrow morning?\n4. She is [blank:currently] working on the report for the client.\n5. His [blank:schedule] is packed, but he said he\'s free after 6.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.FILL_BLANK, orderIndex: 5,
        title: 'Fill: currently + correct verb form',
        data: {
          text: '1. I [blank:am currently finishing] the report. (finish)\n2. She [blank:is currently updating] the schedule. (update)\n3. We [blank:are currently waiting] for the client\'s reply. (wait)\n4. He [blank:is currently trying] to improve his English. (try)'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.SENTENCE_ORDERING, orderIndex: 6,
        title: 'Sắp xếp câu: available',
        data: {
          correctSentence: 'Are you available on Thursday afternoon ?',
          explanation: 'Câu hỏi Yes/No: Are + you + adjective (available) + prep (on) + time. Không bỏ \'are\'.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.ERROR_IDENTIFICATION, orderIndex: 7,
        title: 'Spot: Thiếu \'am\' trước available',
        data: {
          parts: [
            { id: 'p1', text: 'I', isInteractive: false },
            { id: 'p2', text: 'available', isInteractive: true, isError: true, correction: 'am available' },
            { id: 'p3', text: 'on', isInteractive: false },
            { id: 'p4', text: 'Thursday', isInteractive: false },
            { id: 'p5', text: 'afternoon', isInteractive: false },
            { id: 'p6', text: '.', isInteractive: false }
          ]
        }
      },
      {
        blockId: uuidv4(), type: BlockType.ERROR_IDENTIFICATION, orderIndex: 8,
        title: 'Spot: currently + sai dạng động từ',
        data: {
          parts: [
            { id: 'p1', text: 'I', isInteractive: false },
            { id: 'p2', text: 'currently', isInteractive: true, isError: true, correction: 'am currently' },
            { id: 'p3', text: 'work', isInteractive: true, isError: true, correction: 'working' },
            { id: 'p4', text: 'from', isInteractive: false },
            { id: 'p5', text: 'home', isInteractive: false },
            { id: 'p6', text: '.', isInteractive: false }
          ]
        }
      }
    ]
  });
  console.log('  ✅ Lesson 5: Vocab schedule/currently/available (9 blocks)');

  console.log('\n🎉 [Part 1/4] Complete! 5 lessons, 33 blocks created.');
  console.log('   Module ID:', efModule._id.toString());
  process.exit(0);
}

seedPart1().catch(err => {
  console.error('❌ Seed Part 1 failed:', err);
  process.exit(1);
});
