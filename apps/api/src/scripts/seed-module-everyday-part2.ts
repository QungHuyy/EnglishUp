import mongoose from 'mongoose';
import { connectDatabase } from '../config/database';
import { CourseModel } from '../models/Course';
import { ModuleModel } from '../models/Module';
import { LessonModel } from '../models/Lesson';
import {
  CourseStatus,
  LessonType,
  LessonStatus,
  BlockType
} from '@englishup/shared-types';
import { v4 as uuidv4 } from 'uuid';

/**
 * PART 2 — Lessons 6–10 (35 blocks)
 * Finds existing Module + adds Lessons 6-10
 */
async function seedPart2() {
  await connectDatabase();
  console.log('🌱 [Part 2/4] Seeding Everyday Foundation — Lessons 6–10...');

  const course = await CourseModel.findOne({ slug: 'english-upgrade-workbook-v7' });
  if (!course) { console.error('❌ Course not found. Run Part 1 first.'); process.exit(1); }

  const efModule = await ModuleModel.findOne({ courseId: course._id, title: 'Everyday Foundation' });
  if (!efModule) { console.error('❌ Module not found. Run Part 1 first.'); process.exit(1); }

  // =========================================================================
  // LESSON 6 — Core Vocab: appointment · deadline · in advance · usually (10 blocks)
  // =========================================================================
  await LessonModel.create({
    moduleId: efModule._id, courseId: course._id,
    title: 'Core Vocabulary: appointment · deadline · in advance · usually',
    type: LessonType.QUIZ, orderIndex: 5, status: LessonStatus.PUBLISHED,
    blocks: [
      {
        blockId: uuidv4(), type: BlockType.RICH_TEXT, orderIndex: 0,
        title: 'Useful: appointment · deadline · in advance · usually',
        data: {
          text: '<div class="space-y-3"><div class="p-4 bg-white/5 rounded-2xl border border-white/10"><div class="flex items-start justify-between"><div><p class="text-yellow-300 text-lg font-bold">appointment</p><p class="text-gray-400 text-xs mt-0.5">noun · Useful</p></div><span class="text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full">have an appointment</span></div><p class="text-gray-300 text-sm mt-2">cuộc hẹn — thường là hẹn chính thức (bác sĩ, dentist, meeting)</p><p class="text-gray-200 text-sm mt-2 italic">I have a dentist <strong class="text-yellow-300">appointment</strong> at 9 a.m. tomorrow.</p><p class="text-red-300 text-xs mt-2">⚠️ Phải có mạo từ: "have <strong>an</strong> appointment" — không bỏ "an"</p></div><div class="p-4 bg-white/5 rounded-2xl border border-white/10"><div class="flex items-start justify-between"><div><p class="text-yellow-300 text-lg font-bold">deadline</p><p class="text-gray-400 text-xs mt-0.5">noun · Useful</p></div><span class="text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full">meet a deadline</span></div><p class="text-gray-300 text-sm mt-2">hạn chót — ngày cuối cùng phải nộp/xong</p><p class="text-gray-200 text-sm mt-2 italic">The <strong class="text-yellow-300">deadline</strong> is next Friday, so I cannot leave it too late.</p><p class="text-red-300 text-xs mt-2">⚠️ Dùng: meet a deadline / miss a deadline — tránh "do the deadline"</p></div><div class="p-4 bg-white/5 rounded-2xl border border-white/10"><div class="flex items-start justify-between"><div><p class="text-yellow-300 text-lg font-bold">in advance</p><p class="text-gray-400 text-xs mt-0.5">phrase · Useful</p></div><span class="text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full">tell me in advance</span></div><p class="text-gray-300 text-sm mt-2">trước / báo trước — luôn đứng cuối câu hoặc sau động từ</p><p class="text-gray-200 text-sm mt-2 italic">Please let me know <strong class="text-yellow-300">in advance</strong> if the plan changes.</p></div><div class="p-4 bg-white/5 rounded-2xl border border-white/10"><div class="flex items-start justify-between"><div><p class="text-yellow-300 text-lg font-bold">usually</p><p class="text-gray-400 text-xs mt-0.5">adverb · Useful</p></div><span class="text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full">usually + V</span></div><p class="text-gray-300 text-sm mt-2">thường xuyên — adverb of frequency, đứng sau subject</p><p class="text-gray-200 text-sm mt-2 italic">I <strong class="text-yellow-300">usually</strong> do vocabulary review before going to bed.</p><p class="text-red-300 text-xs mt-2">⚠️ Không nói "I am usually study" → ✅ "I usually study"</p></div></div>'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 1,
        title: 'Nghe & Chép: appointment',
        data: { correctText: 'I have a dentist appointment at 9 a.m. tomorrow .', ttsText: 'I have a dentist appointment at 9 a.m. tomorrow.' }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 2,
        title: 'Nghe & Chép: deadline',
        data: { correctText: 'The deadline is next Friday , so I cannot leave it too late .', ttsText: 'The deadline is next Friday, so I cannot leave it too late.' }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 3,
        title: 'Nghe & Chép: in advance',
        data: { correctText: 'Please let me know in advance if the plan changes .', ttsText: 'Please let me know in advance if the plan changes.' }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 4,
        title: 'Nghe & Chép: usually',
        data: { correctText: 'I usually do vocabulary review before going to bed .', ttsText: 'I usually do vocabulary review before going to bed.' }
      },
      {
        blockId: uuidv4(), type: BlockType.FILL_BLANK, orderIndex: 5,
        title: 'Fill: appointment / deadline / in advance / usually',
        data: {
          text: '1. I have a dentist [blank:appointment] at 9 a.m. tomorrow.\n2. The [blank:deadline] is on Friday — we need to start now.\n3. Please text me [blank:in advance] if the plan changes.\n4. I [blank:usually] go to bed before 11 p.m. on weekdays.\n5. She [blank:usually] checks her schedule first thing in the morning.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.FILL_BLANK, orderIndex: 6,
        title: 'Fill: Collocations — meet/have/tell',
        data: {
          text: '1. We need to [blank:meet] the deadline — no delays allowed.\n2. I can\'t make it — I have [blank:an] appointment at 3 p.m.\n3. Please [blank:tell] me in advance if you can\'t come.\n4. She missed the [blank:deadline] and had to apologise to the client.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.SENTENCE_ORDERING, orderIndex: 7,
        title: 'Sắp xếp: appointment sentence',
        data: { correctSentence: 'I have an appointment at 2 p.m. .', explanation: 'have an appointment + at + time. Mạo từ \'an\' trước appointment là bắt buộc. Giới từ \'at\' trước giờ cụ thể.' }
      },
      {
        blockId: uuidv4(), type: BlockType.SENTENCE_ORDERING, orderIndex: 8,
        title: 'Sắp xếp: in advance sentence',
        data: { correctSentence: 'Please tell me about the change in advance .', explanation: '\'In advance\' là cụm cố định, thường đứng cuối câu. Structure: Please + verb + object + in advance.' }
      },
      {
        blockId: uuidv4(), type: BlockType.ERROR_IDENTIFICATION, orderIndex: 9,
        title: 'Spot: usually + sai thì',
        data: {
          parts: [
            { id: 'p1', text: 'I', isInteractive: false },
            { id: 'p2', text: 'am', isInteractive: true, isError: true, correction: '' },
            { id: 'p3', text: 'usually', isInteractive: false },
            { id: 'p4', text: 'studying', isInteractive: true, isError: true, correction: 'study' },
            { id: 'p5', text: 'English', isInteractive: false },
            { id: 'p6', text: 'before', isInteractive: false },
            { id: 'p7', text: 'bed', isInteractive: false },
            { id: 'p8', text: '.', isInteractive: false }
          ]
        }
      }
    ]
  });
  console.log('  ✅ Lesson 6: Vocab appointment/deadline/in advance/usually (10 blocks)');

  // =========================================================================
  // LESSON 7 — Vocabulary Review: All 10 words (5 blocks)
  // =========================================================================
  await LessonModel.create({
    moduleId: efModule._id, courseId: course._id,
    title: 'Vocabulary Review: Tất cả 10 từ',
    type: LessonType.QUIZ, orderIndex: 6, status: LessonStatus.PUBLISHED,
    blocks: [
      {
        blockId: uuidv4(), type: BlockType.MATCHING_PAIRS, orderIndex: 0,
        title: 'Match 10 từ → Nghĩa',
        data: {
          pairs: [
            { id: '1', left: 'weekday', right: 'ngày trong tuần (T2–T6)' },
            { id: '2', left: 'weekend', right: 'cuối tuần' },
            { id: '3', left: 'routine', right: 'thói quen / nếp sinh hoạt' },
            { id: '4', left: 'schedule', right: 'lịch / thời khóa biểu' },
            { id: '5', left: 'currently', right: 'hiện tại / lúc này' },
            { id: '6', left: 'available', right: 'rảnh / sẵn sàng' },
            { id: '7', left: 'appointment', right: 'cuộc hẹn (chính thức)' },
            { id: '8', left: 'deadline', right: 'hạn chót' },
            { id: '9', left: 'in advance', right: 'trước / báo trước' },
            { id: '10', left: 'usually', right: 'thường xuyên' }
          ]
        }
      },
      {
        blockId: uuidv4(), type: BlockType.MATCHING_PAIRS, orderIndex: 1,
        title: 'Match: Từ → Collocation đúng',
        data: {
          pairs: [
            { id: '1', left: 'on ___', right: 'weekdays / Monday' },
            { id: '2', left: 'at the ___', right: 'weekend' },
            { id: '3', left: 'morning ___', right: 'routine' },
            { id: '4', left: 'full ___', right: 'schedule' },
            { id: '5', left: '___ + am/is/are + V-ing', right: 'currently' },
            { id: '6', left: 'be ___ + time', right: 'available' },
            { id: '7', left: 'have an ___', right: 'appointment' },
            { id: '8', left: 'meet a ___', right: 'deadline' },
            { id: '9', left: 'tell me ___ ___', right: 'in advance' },
            { id: '10', left: '___ + V (no -ing)', right: 'usually' }
          ]
        }
      },
      {
        blockId: uuidv4(), type: BlockType.MATCHING_PAIRS, orderIndex: 2,
        title: 'Bài 1 — Match nhanh (Practice Set)',
        data: {
          pairs: [
            { id: '1', left: 'deadline', right: 'hạn chót' },
            { id: '2', left: 'available', right: 'rảnh / sẵn sàng' },
            { id: '3', left: 'routine', right: 'thói quen' },
            { id: '4', left: 'appointment', right: 'cuộc hẹn' },
            { id: '5', left: 'currently', right: 'hiện tại / lúc này' },
            { id: '6', left: 'in advance', right: 'trước / báo trước' }
          ]
        }
      },
      {
        blockId: uuidv4(), type: BlockType.CATEGORIZATION, orderIndex: 3,
        title: 'Phân loại: Must Know vs Useful',
        data: {
          categories: [
            { id: 'must', name: 'Must Know' },
            { id: 'useful', name: 'Useful' }
          ],
          items: [
            { id: 'i1', text: 'weekday', categoryId: 'must' },
            { id: 'i2', text: 'weekend', categoryId: 'must' },
            { id: 'i3', text: 'routine', categoryId: 'must' },
            { id: 'i4', text: 'schedule', categoryId: 'must' },
            { id: 'i5', text: 'currently', categoryId: 'must' },
            { id: 'i6', text: 'available', categoryId: 'must' },
            { id: 'i7', text: 'appointment', categoryId: 'useful' },
            { id: 'i8', text: 'deadline', categoryId: 'useful' },
            { id: 'i9', text: 'in advance', categoryId: 'useful' },
            { id: 'i10', text: 'usually', categoryId: 'useful' }
          ]
        }
      },
      {
        blockId: uuidv4(), type: BlockType.FILL_BLANK, orderIndex: 4,
        title: 'Bài 2 — Word Bank (Practice Set)',
        data: {
          text: 'Word bank: schedule / available / usually / weekend / currently\n\n1. My [blank:schedule] is full on Tuesday, so I can only join after 4 p.m.\n2. I [blank:usually] go to bed before 11 p.m. on weekdays.\n3. Are you [blank:available] tomorrow morning?\n4. I am [blank:currently] reviewing old vocabulary before learning new words.\n5. At the [blank:weekend], I spend more time with my family.'
        }
      }
    ]
  });
  console.log('  ✅ Lesson 7: Vocabulary Review (5 blocks)');

  // =========================================================================
  // LESSON 8 — Expansion: Days of the Week (7 blocks)
  // =========================================================================
  await LessonModel.create({
    moduleId: efModule._id, courseId: course._id,
    title: 'Expansion Vocabulary: Days of the Week',
    type: LessonType.QUIZ, orderIndex: 7, status: LessonStatus.PUBLISHED,
    blocks: [
      {
        blockId: uuidv4(), type: BlockType.RICH_TEXT, orderIndex: 0,
        title: 'Days of the Week',
        data: {
          text: '<div class="space-y-4"><p class="text-gray-400 text-sm">Tất cả ngày trong tuần dùng giới từ <strong class="text-blue-300">on</strong> — on Monday, on Tuesday...</p><div class="grid grid-cols-2 gap-2"><div class="p-3 bg-blue-500/10 rounded-xl text-center border border-blue-500/20"><p class="text-yellow-300 font-bold">Monday</p><p class="text-gray-400 text-xs">Thứ Hai</p></div><div class="p-3 bg-blue-500/10 rounded-xl text-center border border-blue-500/20"><p class="text-yellow-300 font-bold">Tuesday</p><p class="text-gray-400 text-xs">Thứ Ba</p></div><div class="p-3 bg-blue-500/10 rounded-xl text-center border border-blue-500/20"><p class="text-yellow-300 font-bold">Wednesday</p><p class="text-gray-400 text-xs">Thứ Tư</p></div><div class="p-3 bg-blue-500/10 rounded-xl text-center border border-blue-500/20"><p class="text-yellow-300 font-bold">Thursday</p><p class="text-gray-400 text-xs">Thứ Năm</p></div><div class="p-3 bg-blue-500/10 rounded-xl text-center border border-blue-500/20"><p class="text-yellow-300 font-bold">Friday</p><p class="text-gray-400 text-xs">Thứ Sáu</p></div><div class="p-3 bg-orange-500/10 rounded-xl text-center border border-orange-500/20"><p class="text-yellow-300 font-bold">Saturday</p><p class="text-gray-400 text-xs">Thứ Bảy</p></div><div class="p-3 bg-orange-500/10 rounded-xl text-center border border-orange-500/20"><p class="text-yellow-300 font-bold">Sunday</p><p class="text-gray-400 text-xs">Chủ Nhật</p></div><div class="p-3 bg-white/5 rounded-xl text-center border border-white/10"><p class="text-yellow-300 font-bold">Weekdays</p><p class="text-gray-400 text-xs">T2–T6 (on weekdays)</p></div></div><p class="text-gray-400 text-xs mt-2">🔵 Xanh = Weekday · 🟠 Cam = Weekend</p></div>'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 1,
        title: 'Nghe & Chép: Days sentence',
        data: { correctText: 'I usually review vocabulary on Monday and Wednesday evenings .', ttsText: 'I usually review vocabulary on Monday and Wednesday evenings.' }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 2,
        title: 'Nghe & Chép: Weekend sentence',
        data: { correctText: 'On Saturday , I have a gym session , and on Sunday I usually rest .', ttsText: 'On Saturday, I have a gym session, and on Sunday I usually rest.' }
      },
      {
        blockId: uuidv4(), type: BlockType.MATCHING_PAIRS, orderIndex: 3,
        title: 'Booster 1 — Days Match (8 cặp)',
        data: {
          pairs: [
            { id: '1', left: 'Monday', right: 'Thứ Hai' },
            { id: '2', left: 'Tuesday', right: 'Thứ Ba' },
            { id: '3', left: 'Wednesday', right: 'Thứ Tư' },
            { id: '4', left: 'Thursday', right: 'Thứ Năm' },
            { id: '5', left: 'Friday', right: 'Thứ Sáu' },
            { id: '6', left: 'Saturday', right: 'Thứ Bảy' },
            { id: '7', left: 'Sunday', right: 'Chủ Nhật' },
            { id: '8', left: 'Weekdays', right: 'Các ngày trong tuần' }
          ]
        }
      },
      {
        blockId: uuidv4(), type: BlockType.CATEGORIZATION, orderIndex: 4,
        title: 'Sort: Weekday vs Weekend',
        data: {
          categories: [
            { id: 'weekday', name: 'Weekday (T2–T6)' },
            { id: 'weekend', name: 'Weekend (T7–CN)' }
          ],
          items: [
            { id: 'i1', text: 'Monday', categoryId: 'weekday' },
            { id: 'i2', text: 'Tuesday', categoryId: 'weekday' },
            { id: 'i3', text: 'Wednesday', categoryId: 'weekday' },
            { id: 'i4', text: 'Thursday', categoryId: 'weekday' },
            { id: 'i5', text: 'Friday', categoryId: 'weekday' },
            { id: 'i6', text: 'Saturday', categoryId: 'weekend' },
            { id: 'i7', text: 'Sunday', categoryId: 'weekend' }
          ]
        }
      },
      {
        blockId: uuidv4(), type: BlockType.FILL_BLANK, orderIndex: 5,
        title: 'Fill: on + day',
        data: {
          text: '1. I have a team meeting [blank:on Monday] morning.\n2. She has a dentist appointment [blank:on Wednesday] afternoon.\n3. We usually catch up [blank:on Friday] for coffee.\n4. The deadline is [blank:on Thursday], so we need to hurry.\n5. [blank:On Saturday], I usually sleep in and relax.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.SENTENCE_ORDERING, orderIndex: 6,
        title: 'Bài 3.1 — Sắp xếp câu: Sunday evenings',
        data: { correctSentence: 'I usually study English on Sunday evenings .', explanation: '\'Usually\' đứng sau I, trước study. \'On Sunday evenings\' — dùng on vì nói về buổi tối Chủ Nhật (specific time).' }
      }
    ]
  });
  console.log('  ✅ Lesson 8: Days of the Week (7 blocks)');

  // =========================================================================
  // LESSON 9 — Expansion: Months (6 blocks)
  // =========================================================================
  await LessonModel.create({
    moduleId: efModule._id, courseId: course._id,
    title: 'Expansion Vocabulary: Months of the Year',
    type: LessonType.QUIZ, orderIndex: 8, status: LessonStatus.PUBLISHED,
    blocks: [
      {
        blockId: uuidv4(), type: BlockType.RICH_TEXT, orderIndex: 0,
        title: 'Months of the Year',
        data: {
          text: '<div class="space-y-3"><p class="text-gray-400 text-sm">Tất cả tháng trong năm dùng giới từ <strong class="text-green-300">in</strong> — in January, in July...</p><div class="grid grid-cols-3 gap-2"><div class="p-2 bg-white/5 rounded-lg text-center border border-white/10"><p class="text-yellow-300 font-bold text-sm">January</p><p class="text-gray-400 text-xs">Tháng 1</p></div><div class="p-2 bg-white/5 rounded-lg text-center border border-white/10"><p class="text-yellow-300 font-bold text-sm">February</p><p class="text-gray-400 text-xs">Tháng 2</p></div><div class="p-2 bg-white/5 rounded-lg text-center border border-white/10"><p class="text-yellow-300 font-bold text-sm">March</p><p class="text-gray-400 text-xs">Tháng 3</p></div><div class="p-2 bg-white/5 rounded-lg text-center border border-white/10"><p class="text-yellow-300 font-bold text-sm">April</p><p class="text-gray-400 text-xs">Tháng 4</p></div><div class="p-2 bg-white/5 rounded-lg text-center border border-white/10"><p class="text-yellow-300 font-bold text-sm">May</p><p class="text-gray-400 text-xs">Tháng 5</p></div><div class="p-2 bg-white/5 rounded-lg text-center border border-white/10"><p class="text-yellow-300 font-bold text-sm">June</p><p class="text-gray-400 text-xs">Tháng 6</p></div><div class="p-2 bg-white/5 rounded-lg text-center border border-white/10"><p class="text-yellow-300 font-bold text-sm">July</p><p class="text-gray-400 text-xs">Tháng 7</p></div><div class="p-2 bg-white/5 rounded-lg text-center border border-white/10"><p class="text-yellow-300 font-bold text-sm">August</p><p class="text-gray-400 text-xs">Tháng 8</p></div><div class="p-2 bg-white/5 rounded-lg text-center border border-white/10"><p class="text-yellow-300 font-bold text-sm">September</p><p class="text-gray-400 text-xs">Tháng 9</p></div><div class="p-2 bg-white/5 rounded-lg text-center border border-white/10"><p class="text-yellow-300 font-bold text-sm">October</p><p class="text-gray-400 text-xs">Tháng 10</p></div><div class="p-2 bg-white/5 rounded-lg text-center border border-white/10"><p class="text-yellow-300 font-bold text-sm">November</p><p class="text-gray-400 text-xs">Tháng 11</p></div><div class="p-2 bg-white/5 rounded-lg text-center border border-white/10"><p class="text-yellow-300 font-bold text-sm">December</p><p class="text-gray-400 text-xs">Tháng 12</p></div></div></div>'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.MATCHING_PAIRS, orderIndex: 1,
        title: 'Match: Months 1–6',
        data: {
          pairs: [
            { id: '1', left: 'January', right: 'Tháng Một' },
            { id: '2', left: 'February', right: 'Tháng Hai' },
            { id: '3', left: 'March', right: 'Tháng Ba' },
            { id: '4', left: 'April', right: 'Tháng Tư' },
            { id: '5', left: 'May', right: 'Tháng Năm' },
            { id: '6', left: 'June', right: 'Tháng Sáu' }
          ]
        }
      },
      {
        blockId: uuidv4(), type: BlockType.MATCHING_PAIRS, orderIndex: 2,
        title: 'Match: Months 7–12',
        data: {
          pairs: [
            { id: '1', left: 'July', right: 'Tháng Bảy' },
            { id: '2', left: 'August', right: 'Tháng Tám' },
            { id: '3', left: 'September', right: 'Tháng Chín' },
            { id: '4', left: 'October', right: 'Tháng Mười' },
            { id: '5', left: 'November', right: 'Tháng Mười Một' },
            { id: '6', left: 'December', right: 'Tháng Mười Hai' }
          ]
        }
      },
      {
        blockId: uuidv4(), type: BlockType.FILL_BLANK, orderIndex: 3,
        title: 'Booster 2 — Quick Phrase Builder',
        data: {
          text: 'Dịch sang tiếng Anh:\n\n1. Cuối tuần → [blank:weekend]\n2. Tháng Một → [blank:January]\n3. Tháng Hai → [blank:February]\n4. Tháng Ba → [blank:March]\n5. Tháng Tư → [blank:April]\n6. Tháng Năm → [blank:May]'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.FILL_BLANK, orderIndex: 4,
        title: 'Fill: in + month',
        data: {
          text: '1. My English course starts [blank:in January].\n2. We usually have a company trip [blank:in July] or August.\n3. The deadline for the project is [blank:in March].\n4. My birthday is [blank:in October].\n5. She plans to take a gap year [blank:in September].'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 5,
        title: 'Nghe & Chép: month sentence',
        data: { correctText: 'My schedule is quite full in January , so I need to plan everything in advance .', ttsText: 'My schedule is quite full in January, so I need to plan everything in advance.' }
      }
    ]
  });
  console.log('  ✅ Lesson 9: Months of the Year (6 blocks)');

  // =========================================================================
  // LESSON 10 — Expansion: Advanced Time Phrases (7 blocks)
  // =========================================================================
  await LessonModel.create({
    moduleId: efModule._id, courseId: course._id,
    title: 'Expansion Vocabulary: Advanced Time Phrases',
    type: LessonType.QUIZ, orderIndex: 9, status: LessonStatus.PUBLISHED,
    blocks: [
      {
        blockId: uuidv4(), type: BlockType.RICH_TEXT, orderIndex: 0,
        title: 'Advanced Time Phrases',
        data: {
          text: '<div class="space-y-4"><div class="overflow-x-auto rounded-xl border border-white/10"><table class="min-w-full text-sm"><thead><tr class="bg-white/5"><th class="px-3 py-2 text-left text-primary">Phrase</th><th class="px-3 py-2 text-left text-primary">Nghĩa</th><th class="px-3 py-2 text-left text-primary">Ví dụ</th></tr></thead><tbody class="divide-y divide-white/10"><tr><td class="px-3 py-2 text-yellow-300 font-bold">three times a day</td><td class="px-3 py-2 text-gray-300">ba lần mỗi ngày</td><td class="px-3 py-2 text-gray-400 italic">I check my phone three times a day.</td></tr><tr><td class="px-3 py-2 text-yellow-300 font-bold">three times per week</td><td class="px-3 py-2 text-gray-300">ba lần mỗi tuần</td><td class="px-3 py-2 text-gray-400 italic">I go to the gym three times per week.</td></tr><tr><td class="px-3 py-2 text-yellow-300 font-bold">full-time</td><td class="px-3 py-2 text-gray-300">toàn thời gian</td><td class="px-3 py-2 text-gray-400 italic">She works full-time from Monday to Friday.</td></tr><tr><td class="px-3 py-2 text-yellow-300 font-bold">part-time</td><td class="px-3 py-2 text-gray-300">bán thời gian</td><td class="px-3 py-2 text-gray-400 italic">He studies part-time while working.</td></tr><tr><td class="px-3 py-2 text-yellow-300 font-bold">at midday</td><td class="px-3 py-2 text-gray-300">vào giữa trưa (12:00)</td><td class="px-3 py-2 text-gray-400 italic">We usually have lunch at midday.</td></tr><tr><td class="px-3 py-2 text-yellow-300 font-bold">at midnight</td><td class="px-3 py-2 text-gray-300">vào nửa đêm (00:00)</td><td class="px-3 py-2 text-gray-400 italic">The deadline is at midnight tonight.</td></tr><tr><td class="px-3 py-2 text-yellow-300 font-bold">a fortnight</td><td class="px-3 py-2 text-gray-300">hai tuần</td><td class="px-3 py-2 text-gray-400 italic">I\'ll be back in a fortnight.</td></tr><tr><td class="px-3 py-2 text-yellow-300 font-bold">a decade</td><td class="px-3 py-2 text-gray-300">thập kỷ (10 năm)</td><td class="px-3 py-2 text-gray-400 italic">Over the last decade, English has become essential.</td></tr><tr><td class="px-3 py-2 text-yellow-300 font-bold">a century</td><td class="px-3 py-2 text-gray-300">thế kỷ (100 năm)</td><td class="px-3 py-2 text-gray-400 italic">The 21st century has changed how we communicate.</td></tr><tr><td class="px-3 py-2 text-yellow-300 font-bold">a gap year</td><td class="px-3 py-2 text-gray-300">một năm nghỉ</td><td class="px-3 py-2 text-gray-400 italic">She took a gap year before starting university.</td></tr><tr><td class="px-3 py-2 text-yellow-300 font-bold">millennium</td><td class="px-3 py-2 text-gray-300">thiên niên kỷ (1000 năm)</td><td class="px-3 py-2 text-gray-400 italic">The new millennium began in the year 2000.</td></tr></tbody></table></div></div>'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.MATCHING_PAIRS, orderIndex: 1,
        title: 'Match: Advanced Time Phrases',
        data: {
          pairs: [
            { id: '1', left: 'a fortnight', right: 'hai tuần' },
            { id: '2', left: 'a decade', right: 'thập kỷ (10 năm)' },
            { id: '3', left: 'a century', right: 'thế kỷ (100 năm)' },
            { id: '4', left: 'a gap year', right: 'một năm nghỉ' },
            { id: '5', left: 'at midday', right: 'vào giữa trưa' },
            { id: '6', left: 'at midnight', right: 'vào nửa đêm' },
            { id: '7', left: 'full-time', right: 'toàn thời gian' },
            { id: '8', left: 'part-time', right: 'bán thời gian' }
          ]
        }
      },
      {
        blockId: uuidv4(), type: BlockType.CATEGORIZATION, orderIndex: 2,
        title: 'Sort: at / in + time phrase',
        data: {
          categories: [
            { id: 'at', name: 'AT' },
            { id: 'in', name: 'IN' },
            { id: 'no_prep', name: 'Không cần giới từ' }
          ],
          items: [
            { id: 'i1', text: 'midday', categoryId: 'at' },
            { id: 'i2', text: 'midnight', categoryId: 'at' },
            { id: 'i3', text: 'January', categoryId: 'in' },
            { id: 'i4', text: 'a fortnight', categoryId: 'in' },
            { id: 'i5', text: 'the morning', categoryId: 'in' },
            { id: 'i6', text: '2025', categoryId: 'in' },
            { id: 'i7', text: 'full-time', categoryId: 'no_prep' },
            { id: 'i8', text: 'part-time', categoryId: 'no_prep' },
            { id: 'i9', text: 'three times a week', categoryId: 'no_prep' }
          ]
        }
      },
      {
        blockId: uuidv4(), type: BlockType.FILL_BLANK, orderIndex: 3,
        title: 'Fill: Advanced Time Phrases in Context',
        data: {
          text: '1. I review vocabulary [blank:three times per week] — Monday, Wednesday, and Friday.\n2. She works [blank:full-time] at a tech company from 9 to 6.\n3. I\'ll be back in [blank:a fortnight] — see you on the 15th.\n4. The submission deadline is [blank:at midnight] on Sunday.\n5. Over [blank:the last decade], English has become a key skill in most jobs.\n6. He took [blank:a gap year] to travel before starting his career.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.FILL_BLANK, orderIndex: 4,
        title: 'Booster 2 Extended — Months & Phrases',
        data: {
          text: 'Dịch sang tiếng Anh:\n\n7. Tháng Sáu → [blank:June]\n8. Tháng Bảy → [blank:July]\n9. Tháng Tám → [blank:August]\n10. Tháng Chín → [blank:September]\n11. Tháng Mười → [blank:October]\n12. Tháng Mười Một → [blank:November]\n13. Tháng Mười Hai → [blank:December]\n14. Giữa trưa → [blank:midday]\n15. Hai tuần → [blank:a fortnight]\n16. Ba lần mỗi tuần → [blank:three times per week]\n17. Toàn thời gian → [blank:full-time]'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 5,
        title: 'Nghe & Chép: advanced time phrase',
        data: { correctText: 'I study English three times per week , usually at night after work .', ttsText: 'I study English three times per week, usually at night after work.' }
      },
      {
        blockId: uuidv4(), type: BlockType.WRITING_PROMPT, orderIndex: 6,
        title: 'Write: Dùng Advanced Time Phrases',
        data: {
          text: 'Viết 4–5 câu về study routine hoặc work schedule của bạn.\n\n✅ Bắt buộc dùng ít nhất 3 trong số: three times a week / full-time / part-time / at midday / a fortnight / in [month]\n\nGợi ý: Khi nào bạn học tiếng Anh? Bao nhiêu lần/tuần? Có deadline gì trong tháng tới không?'
        }
      }
    ]
  });
  console.log('  ✅ Lesson 10: Advanced Time Phrases (7 blocks)');

  console.log('\n🎉 [Part 2/4] Complete! Lessons 6–10, 35 blocks created.');
  process.exit(0);
}

seedPart2().catch(err => {
  console.error('❌ Seed Part 2 failed:', err);
  process.exit(1);
});
