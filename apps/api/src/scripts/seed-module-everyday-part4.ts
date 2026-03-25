import mongoose from 'mongoose';
import { connectDatabase } from '../config/database';
import { CourseModel } from '../models/Course';
import { ModuleModel } from '../models/Module';
import { LessonModel } from '../models/Lesson';
import { CourseStatus, LessonType, LessonStatus, BlockType } from '@englishup/shared-types';
import { v4 as uuidv4 } from 'uuid';

/**
 * PART 4 — Lessons 16–20 (29 blocks)
 */
async function seedPart4() {
  await connectDatabase();
  console.log('🌱 [Part 4/4] Seeding Everyday Foundation — Lessons 16–20...');

  const course = await CourseModel.findOne({ slug: 'english-upgrade-workbook-v7' });
  if (!course) { console.error('❌ Course not found.'); process.exit(1); }
  const efModule = await ModuleModel.findOne({ courseId: course._id, title: 'Everyday Foundation' });
  if (!efModule) { console.error('❌ Module not found.'); process.exit(1); }

  // =========================================================================
  // LESSON 16 — Practice Ladder: 6 Rungs (8 blocks)
  // =========================================================================
  await LessonModel.create({
    moduleId: efModule._id, courseId: course._id,
    title: 'Practice Ladder: 6 Rungs',
    type: LessonType.QUIZ, orderIndex: 15, status: LessonStatus.PUBLISHED,
    blocks: [
      {
        blockId: uuidv4(), type: BlockType.RICH_TEXT, orderIndex: 0,
        title: 'Practice Ladder — Từ nhận biết đến sản xuất',
        data: {
          text: '<div class="space-y-3"><p class="text-gray-300 text-sm">Do each rung quickly, then say the best answers aloud.</p><div class="space-y-2"><div class="flex items-center gap-3 p-3 bg-green-500/10 border border-green-500/20 rounded-xl"><span class="w-6 h-6 rounded-full bg-green-500 text-white text-xs font-bold flex items-center justify-center">1</span><div><p class="text-green-300 font-semibold text-sm">Recognition</p><p class="text-gray-400 text-xs">Dịch nhanh: weekday / weekend / routine / schedule (không nhìn lại)</p></div></div><div class="flex items-center gap-3 p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl"><span class="w-6 h-6 rounded-full bg-blue-500 text-white text-xs font-bold flex items-center justify-center">2</span><div><p class="text-blue-300 font-semibold text-sm">Fill the Gap</p><p class="text-gray-400 text-xs">Điền \'available\' vào hội thoại</p></div></div><div class="flex items-center gap-3 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl"><span class="w-6 h-6 rounded-full bg-yellow-500 text-white text-xs font-bold flex items-center justify-center">3</span><div><p class="text-yellow-300 font-semibold text-sm">Fix the Mistake</p><p class="text-gray-400 text-xs">Sửa câu dùng sai weekday & weekend</p></div></div><div class="flex items-center gap-3 p-3 bg-orange-500/10 border border-orange-500/20 rounded-xl"><span class="w-6 h-6 rounded-full bg-orange-500 text-white text-xs font-bold flex items-center justify-center">4</span><div><p class="text-orange-300 font-semibold text-sm">Sentence Transformation</p><p class="text-gray-400 text-xs">I study → I usually… · We will meet → We are going to…</p></div></div><div class="flex items-center gap-3 p-3 bg-purple-500/10 border border-purple-500/20 rounded-xl"><span class="w-6 h-6 rounded-full bg-purple-500 text-white text-xs font-bold flex items-center justify-center">5</span><div><p class="text-purple-300 font-semibold text-sm">Mini Speaking</p><p class="text-gray-400 text-xs">1 phút về weekday routine</p></div></div><div class="flex items-center gap-3 p-3 bg-red-500/10 border border-red-500/20 rounded-xl"><span class="w-6 h-6 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center">6</span><div><p class="text-red-300 font-semibold text-sm">Mini Writing / Situation Task</p><p class="text-gray-400 text-xs">Viết 3–4 câu báo dời lịch check-in</p></div></div></div></div>'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.FILL_BLANK, orderIndex: 1,
        title: 'Rung 2 — Fill: \'available\'',
        data: {
          text: 'Linh: Are you free on Thursday evening?\nNam: I\'m tied up until 7, but I\'m [blank:available] after that.\nLinh: Great. Let\'s meet at 7:30 then.\nNam: Sounds good. Please text me in advance if the plan changes.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.ERROR_IDENTIFICATION, orderIndex: 2,
        title: 'Rung 3a — Fix: weekday collocation',
        data: {
          parts: [
            { id: 'p1', text: 'I', isInteractive: false },
            { id: 'p2', text: 'usually', isInteractive: false },
            { id: 'p3', text: 'study', isInteractive: false },
            { id: 'p4', text: 'English', isInteractive: false },
            { id: 'p5', text: 'in', isInteractive: true, isError: true, correction: 'on' },
            { id: 'p6', text: 'weekdays', isInteractive: false },
            { id: 'p7', text: 'after', isInteractive: false },
            { id: 'p8', text: 'dinner', isInteractive: false },
            { id: 'p9', text: '.', isInteractive: false }
          ]
        }
      },
      {
        blockId: uuidv4(), type: BlockType.ERROR_IDENTIFICATION, orderIndex: 3,
        title: 'Rung 3b — Fix: weekend collocation',
        data: {
          parts: [
            { id: 'p1', text: 'In', isInteractive: true, isError: true, correction: 'At the' },
            { id: 'p2', text: 'weekend', isInteractive: false },
            { id: 'p3', text: ',', isInteractive: false },
            { id: 'p4', text: 'I', isInteractive: false },
            { id: 'p5', text: 'spend', isInteractive: false },
            { id: 'p6', text: 'more', isInteractive: false },
            { id: 'p7', text: 'time', isInteractive: false },
            { id: 'p8', text: 'with', isInteractive: false },
            { id: 'p9', text: 'my', isInteractive: false },
            { id: 'p10', text: 'family', isInteractive: false },
            { id: 'p11', text: '.', isInteractive: false }
          ]
        }
      },
      {
        blockId: uuidv4(), type: BlockType.SENTENCE_ORDERING, orderIndex: 4,
        title: 'Rung 4a — Transformation: add \'usually\'',
        data: { correctSentence: 'I usually study English after dinner .', explanation: '\'Usually\' vào sau subject (I) và trước main verb (study). Không dùng Present Continuous.' }
      },
      {
        blockId: uuidv4(), type: BlockType.SENTENCE_ORDERING, orderIndex: 5,
        title: 'Rung 4b — Transformation: are going to',
        data: { correctSentence: 'We are going to meet at 3 p.m. tomorrow .', explanation: '\'Are going to\' diễn tả kế hoạch đã có sắp xếp. Thay \'will\' bằng \'are going to\' + V (base form).' }
      },
      {
        blockId: uuidv4(), type: BlockType.SPEAKING_PRONUNCIATION, orderIndex: 6,
        title: 'Rung 5 — Mini Speaking: Weekday Routine',
        data: {
          text: 'On weekdays I usually wake up at 6:30. My morning routine is simple. I am currently trying to build better study habits. My schedule is quite full this week.',
          prompt: 'Nói 1 phút về weekday routine của bạn: mốc giờ quan trọng + một thay đổi bạn đang cố duy trì tuần này. Dùng: weekday, schedule, usually, currently.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.WRITING_PROMPT, orderIndex: 7,
        title: 'Rung 6 — Mini Writing: Báo dời lịch check-in',
        data: {
          text: 'Tình huống: Bạn đang trễ 20 phút và muốn dời lịch check-in sang 3 p.m.\n\nViết 3–4 câu nhắn cho đồng nghiệp.\n\n✅ Bắt buộc dùng: currently · delayed · schedule · in advance\n\nGợi ý mở đầu: "Hi [name], I\'m currently..."'
        }
      }
    ]
  });
  console.log('  ✅ Lesson 16: Practice Ladder (8 blocks)');

  // =========================================================================
  // LESSON 17 — Retained Practice Set: Bài 1–5 (9 blocks)
  // =========================================================================
  await LessonModel.create({
    moduleId: efModule._id, courseId: course._id,
    title: 'Retained Practice Set: Bài 1–5',
    type: LessonType.QUIZ, orderIndex: 16, status: LessonStatus.PUBLISHED,
    blocks: [
      {
        blockId: uuidv4(), type: BlockType.MATCHING_PAIRS, orderIndex: 0,
        title: 'Bài 1 — Match nhanh: 6 từ khóa',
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
        blockId: uuidv4(), type: BlockType.FILL_BLANK, orderIndex: 1,
        title: 'Bài 2 — Điền từ vào chỗ trống',
        data: {
          text: 'Word bank: schedule / available / usually / weekend / currently\n\n1. My [blank:schedule] is full on Tuesday, so I can only join after 4 p.m.\n2. I [blank:usually] go to bed before 11 p.m. on weekdays.\n3. Are you [blank:available] tomorrow morning?\n4. I am [blank:currently] reviewing old vocabulary before learning new words.\n5. At the [blank:weekend], I spend more time with my family.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.SENTENCE_ORDERING, orderIndex: 2,
        title: 'Bài 3.1 — Sắp xếp câu',
        data: { correctSentence: 'I usually study English on Sunday evenings .', explanation: 'Subject + usually + V + time. \'On Sunday evenings\' — on vì là ngày + buổi cụ thể.' }
      },
      {
        blockId: uuidv4(), type: BlockType.SENTENCE_ORDERING, orderIndex: 3,
        title: 'Bài 3.2 — Sắp xếp câu',
        data: { correctSentence: 'I have an appointment at 2 p.m. .', explanation: 'have + an + appointment (mạo từ \'an\' bắt buộc). at + giờ cụ thể.' }
      },
      {
        blockId: uuidv4(), type: BlockType.SENTENCE_ORDERING, orderIndex: 4,
        title: 'Bài 3.3 — Sắp xếp câu hỏi',
        data: { correctSentence: 'Are you available on Thursday ?', explanation: 'Yes/No question: Are + you + adj + prep + day. Không viết \'you available?\' — phải có \'Are\'.' }
      },
      {
        blockId: uuidv4(), type: BlockType.SENTENCE_ORDERING, orderIndex: 5,
        title: 'Bài 3.4 — Sắp xếp câu',
        data: { correctSentence: 'Please tell me about the change in advance .', explanation: '\'In advance\' đứng cuối. Đây là cụm cố định. Structure: Please + tell + me + about + object + in advance.' }
      },
      {
        blockId: uuidv4(), type: BlockType.CATEGORIZATION, orderIndex: 6,
        title: 'Bài 4 — Phân loại giới từ: ON / IN / AT',
        data: {
          categories: [
            { id: 'on', name: 'ON' },
            { id: 'in', name: 'IN' },
            { id: 'at', name: 'AT' }
          ],
          items: [
            { id: 'i1', text: 'Monday morning (meeting)', categoryId: 'on' },
            { id: 'i2', text: 'July (travel)', categoryId: 'in' },
            { id: 'i3', text: '7:30 p.m. (class starts)', categoryId: 'at' },
            { id: 'i4', text: 'night (review vocab)', categoryId: 'at' }
          ]
        }
      },
      {
        blockId: uuidv4(), type: BlockType.WRITING_PROMPT, orderIndex: 7,
        title: 'Bài 5 — Mini Mission: Viết về routine',
        data: {
          text: 'Viết 6 câu về routine của bạn.\n\n✅ Bắt buộc dùng tất cả 6 từ: weekday · schedule · usually · currently · available · in advance\n\n📌 Gợi ý khung:\n→ When you wake up (dùng weekday + on)\n→ When you work/study (dùng usually hoặc currently)\n→ When you review English (dùng schedule)\n→ What time is convenient for you (dùng available + in advance)\n\n🎯 Viết tự nhiên — không dịch từng chữ.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.GRAMMAR_NOTE, orderIndex: 8,
        title: 'Đáp án & Cách tự chấm — Bài 1–4',
        data: {
          text: '<div class="space-y-3 text-sm"><div class="p-3 bg-white/5 rounded-xl"><p class="text-blue-300 font-bold mb-1">Bài 1 (Match):</p><p class="text-gray-300">1-d (hạn chót) · 2-e (rảnh) · 3-f (thói quen) · 4-a (cuộc hẹn) · 5-b (hiện tại) · 6-c (trước đó)</p></div><div class="p-3 bg-white/5 rounded-xl"><p class="text-blue-300 font-bold mb-1">Bài 2 (Fill blank):</p><p class="text-gray-300">1. schedule · 2. usually · 3. available · 4. currently · 5. weekend</p></div><div class="p-3 bg-white/5 rounded-xl"><p class="text-blue-300 font-bold mb-1">Bài 3 (Sentence ordering):</p><p class="text-gray-300">1. I usually study English on Sunday evenings.<br/>2. I have an appointment at 2 p.m.<br/>3. Are you available on Thursday?<br/>4. Please tell me about the change in advance.</p></div><div class="p-3 bg-white/5 rounded-xl"><p class="text-blue-300 font-bold mb-1">Bài 4 (Prepositions):</p><p class="text-gray-300">1. on Monday · 2. in July · 3. at 7:30 p.m. · 4. at night</p></div><div class="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl text-yellow-200"><p class="font-bold mb-1">Bài 5 (Writing) — cách chấm:</p><p>Chấp nhận câu trả lời cá nhân miễn dùng đúng 6 từ bắt buộc + đúng ngữ pháp thời gian + câu tự nhiên + không dịch word-by-word.</p></div></div>'
        }
      }
    ]
  });
  console.log('  ✅ Lesson 17: Retained Practice Set (9 blocks)');

  // =========================================================================
  // LESSON 18 — Boosters 1–3 (7 blocks)
  // =========================================================================
  await LessonModel.create({
    moduleId: efModule._id, courseId: course._id,
    title: 'Boosters 1–3',
    type: LessonType.QUIZ, orderIndex: 17, status: LessonStatus.PUBLISHED,
    blocks: [
      {
        blockId: uuidv4(), type: BlockType.MATCHING_PAIRS, orderIndex: 0,
        title: 'Booster 1 — Days Match (ôn lại)',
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
        blockId: uuidv4(), type: BlockType.FILL_BLANK, orderIndex: 1,
        title: 'Booster 2 — Quick Phrase Builder (6 items)',
        data: {
          text: 'Dịch nhanh sang tiếng Anh:\n\n1. Cuối tuần → [blank:weekend]\n2. Tháng Một → [blank:January]\n3. Tháng Hai → [blank:February]\n4. Tháng Ba → [blank:March]\n5. Tháng Tư → [blank:April]\n6. Tháng Năm → [blank:May]'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.FILL_BLANK, orderIndex: 2,
        title: 'Booster 2 Extended — All months + phrases',
        data: {
          text: '7. Tháng Sáu → [blank:June]\n8. Tháng Bảy → [blank:July]\n9. Tháng Tám → [blank:August]\n10. Tháng Chín → [blank:September]\n11. Tháng Mười → [blank:October]\n12. Tháng Mười Một → [blank:November]\n13. Tháng Mười Hai → [blank:December]\n14. Giữa trưa → [blank:at midday]\n15. Nửa đêm → [blank:at midnight]\n16. Hai tuần → [blank:a fortnight]\n17. Ba lần mỗi tuần → [blank:three times per week]\n18. Toàn thời gian → [blank:full-time]\n19. Bán thời gian → [blank:part-time]\n20. Thiên niên kỷ → [blank:millennium]'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 3,
        title: 'Booster Dictation: Days + Months',
        data: { correctText: 'I usually review vocabulary on Monday , Wednesday , and Friday evenings in January and February .', ttsText: 'I usually review vocabulary on Monday, Wednesday, and Friday evenings in January and February.' }
      },
      {
        blockId: uuidv4(), type: BlockType.SPEAKING_PRONUNCIATION, orderIndex: 4,
        title: 'Booster 3 — Mini Speaking Mission',
        data: {
          text: 'On Monday I usually check my schedule and plan the week. On Wednesday I have an English lesson. On Thursday I review vocabulary. On Friday my schedule is usually full.',
          prompt: 'Nói 45–60 giây về time, days, routine và schedule của bạn.\n\n✅ Bắt buộc dùng ít nhất 4 ngày: Monday, Tuesday, Wednesday, Thursday, Friday, hoặc Saturday.\n\n📌 Mẹo: mở đầu bằng bối cảnh → 2-3 câu thân bài → chốt bằng ý kiến/kế hoạch/kết quả.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.WRITING_PROMPT, orderIndex: 5,
        title: 'Booster 3 — Mini Writing Mission',
        data: {
          text: 'Viết 5–7 câu về chủ đề: time, days, routine và schedule.\n\n✅ Bắt buộc dùng ít nhất 4 ngày trong số: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday.\n\n📌 Khung gợi ý:\n→ Mở đầu: bối cảnh (bạn làm gì vào các ngày trong tuần)\n→ Thân bài 2-3 câu: routine, schedule, kế hoạch\n→ Chốt: ý kiến / kế hoạch sắp tới / kết quả muốn đạt được\n\n🎯 Goal: Câu tự nhiên, không dịch word-by-word.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.GRAMMAR_NOTE, orderIndex: 6,
        title: 'Booster Answer Key',
        data: {
          text: '<div class="space-y-3 text-sm"><div class="p-3 bg-white/5 rounded-xl"><p class="text-blue-300 font-bold mb-1">Booster 1 (Days Match):</p><p class="text-gray-300">1-b (Thứ Hai) · 2-f (Thứ Ba) · 3-h (Thứ Tư) · 4-d (Thứ Năm) · 5-c (Thứ Sáu) · 6-g (Thứ Bảy) · 7-a (Chủ Nhật) · 8-e (Các ngày trong tuần)</p></div><div class="p-3 bg-white/5 rounded-xl"><p class="text-blue-300 font-bold mb-1">Booster 2 (Phrase Builder — 6 items chuẩn):</p><p class="text-gray-300">1. Weekend · 2. January · 3. February · 4. March · 5. April · 6. May</p></div><div class="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl text-yellow-200"><p class="font-bold mb-1">Booster 3 (Speaking/Writing) — cách chấm nhanh:</p><p>Đủ ý + dùng đúng ít nhất 4 ngày bắt buộc + câu tự nhiên + không dịch word-by-word.</p><p class="mt-1">Đừng chỉ nhìn đáp án. Hãy nói to câu đúng ít nhất 2 lần.</p></div></div>'
        }
      }
    ]
  });
  console.log('  ✅ Lesson 18: Boosters 1–3 (7 blocks)');

  // =========================================================================
  // LESSON 19 — Output Tasks (Final Production) (3 blocks)
  // =========================================================================
  await LessonModel.create({
    moduleId: efModule._id, courseId: course._id,
    title: 'Output Tasks (Final Production)',
    type: LessonType.QUIZ, orderIndex: 18, status: LessonStatus.PUBLISHED,
    blocks: [
      {
        blockId: uuidv4(), type: BlockType.RICH_TEXT, orderIndex: 0,
        title: 'Output Tasks — Final Production',
        data: {
          text: '<div class="space-y-4"><p class="text-gray-300">Đây là bài kiểm tra thực sự. Không phải để test kiến thức — mà để bạn thực sự dùng được những gì đã học.</p><div class="grid grid-cols-1 gap-4"><div class="p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl"><p class="text-purple-300 font-bold mb-2">🎤 Speaking Mission</p><p class="text-gray-300 text-sm">Nói 1 phút về weekday routine, mốc giờ quan trọng và một thay đổi bạn đang cố duy trì trong tuần này.</p><p class="text-purple-300 text-xs mt-2">🎯 Goal: Speak without translating every word in your head.</p></div><div class="p-4 bg-red-500/10 border border-red-500/20 rounded-xl"><p class="text-red-300 font-bold mb-2">✍️ Writing Mission</p><p class="text-gray-300 text-sm">Viết 8 câu mô tả một ngày điển hình của bạn và chèn ít nhất 2 mốc thời gian rõ ràng.</p><p class="text-red-300 text-xs mt-2">🎯 Goal: Produce a short, clear output you could actually use.</p></div></div></div>'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.SPEAKING_PRONUNCIATION, orderIndex: 1,
        title: 'Speaking Mission — Final Output',
        data: {
          text: 'My weekdays are usually quite busy, but I always try to study English for at least 30 minutes. I am currently trying to build a better morning routine. My schedule is quite full this week, so I plan my study time in advance.',
          prompt: 'Nói 1 phút về weekday routine của bạn:\n\n• Các mốc giờ quan trọng trong ngày (wake up, work, study, sleep)\n• Một thay đổi bạn đang cố duy trì trong tuần này\n\n🎯 Goal: Nói không dịch từng chữ trong đầu.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.WRITING_PROMPT, orderIndex: 2,
        title: 'Writing Mission — Final Output',
        data: {
          text: 'Viết 8 câu mô tả một ngày điển hình của bạn.\n\n✅ Yêu cầu:\n• Chèn ít nhất 2 mốc thời gian rõ ràng (7 a.m. / at noon / on weekdays / in January...)\n• Dùng ít nhất 1 câu Present Simple (routine) và 1 câu Present Continuous (đang diễn ra)\n• Dùng ít nhất 4 từ từ module: weekday / schedule / usually / currently / available / in advance\n\n🎯 Goal: Viết ngắn, rõ, tự nhiên — câu bạn có thể thực sự nhắn cho đồng nghiệp hoặc bạn bè.'
        }
      }
    ],
    aiConfig: {
      chatbotEnabled: true,
      systemPrompt: 'You are an English Tutor. Help the user with their Everyday Foundation final output task about schedule, routine and time vocabulary. Give feedback in Vietnamese.'
    }
  });
  console.log('  ✅ Lesson 19: Output Tasks (3 blocks)');

  // =========================================================================
  // LESSON 20 — Quick Review, Checkpoint & Personal Error Log (4 blocks)
  // =========================================================================
  await LessonModel.create({
    moduleId: efModule._id, courseId: course._id,
    title: 'Quick Review, Checkpoint & Personal Error Log',
    type: LessonType.TEXT, orderIndex: 19, status: LessonStatus.PUBLISHED,
    blocks: [
      {
        blockId: uuidv4(), type: BlockType.RICH_TEXT, orderIndex: 0,
        title: 'Quick Review — Tự kiểm tra trước khi sang bài mới',
        data: {
          text: '<div class="space-y-3"><p class="text-gray-400 text-sm">Làm nhanh — không nhìn lại bài học. Nếu trả lời được hết, bạn đã sẵn sàng tiếp tục.</p><div class="space-y-2"><div class="p-3 bg-white/5 rounded-xl border-l-4 border-primary"><p class="text-gray-200 text-sm">🔹 Giải thích nhanh bằng tiếng Anh 3 từ: <strong class="text-yellow-300">weekday</strong>, <strong class="text-yellow-300">weekend</strong>, <strong class="text-yellow-300">routine</strong>.</p></div><div class="p-3 bg-white/5 rounded-xl border-l-4 border-primary"><p class="text-gray-200 text-sm">🔹 Đặt 1 câu đời sống với <strong class="text-yellow-300">schedule</strong> (dùng collocation đúng).</p></div><div class="p-3 bg-white/5 rounded-xl border-l-4 border-primary"><p class="text-gray-200 text-sm">🔹 Đặt 1 câu công việc với <strong class="text-yellow-300">currently</strong> (dùng đúng am/is/are + V-ing).</p></div><div class="p-3 bg-white/5 rounded-xl border-l-4 border-primary"><p class="text-gray-200 text-sm">🔹 Nói to 1 câu mẫu có <strong class="text-yellow-300">available</strong> và 1 collocation đi kèm.</p></div><div class="p-3 bg-white/5 rounded-xl border-l-4 border-primary"><p class="text-gray-200 text-sm">🔹 Tự hỏi: câu của mình đã tự nhiên hay vẫn là dịch từng chữ?</p></div></div></div>'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.RICH_TEXT, orderIndex: 1,
        title: 'Checkpoint — Bạn đã sẵn sàng nếu...',
        data: {
          text: '<div class="space-y-3"><div class="p-4 bg-green-500/10 border border-green-500/20 rounded-2xl"><p class="text-green-300 font-bold mb-3">✅ Checkpoint</p><div class="space-y-2"><div class="flex items-start gap-3"><span class="text-green-400 mt-0.5">☐</span><p class="text-gray-300 text-sm">Tôi có thể nói hoặc viết ít nhất 5 câu về đúng chủ đề của chương mà không phải dịch từng chữ.</p></div><div class="flex items-start gap-3"><span class="text-green-400 mt-0.5">☐</span><p class="text-gray-300 text-sm">Tôi nhớ được ít nhất 8–12 từ hoặc cụm của chương và dùng đúng trong câu.</p></div><div class="flex items-start gap-3"><span class="text-green-400 mt-0.5">☐</span><p class="text-gray-300 text-sm">Tôi biết khi nào dùng Present Simple và khi nào dùng Present Continuous.</p></div><div class="flex items-start gap-3"><span class="text-green-400 mt-0.5">☐</span><p class="text-gray-300 text-sm">Tôi dùng đúng on/in/at với days, months và clock time.</p></div></div></div><div class="p-4 bg-white/5 rounded-2xl border border-white/10"><p class="text-yellow-300 font-bold mb-2">💡 Study tips</p><div class="space-y-2 text-sm text-gray-300"><p>• Đừng chỉ nhìn đáp án. Hãy nói to câu đúng ít nhất 2 lần.</p><p>• Từ nào khó nhớ, hãy gắn nó vào một tình huống thật của bạn thay vì học lẻ.</p></div></div></div>'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.SPEAKING_PRONUNCIATION, orderIndex: 2,
        title: 'Quick Review Speaking — Không nhìn sách',
        data: {
          text: 'My schedule is quite full on weekdays. I am currently building a better routine. I usually review English at night. Are you available on Thursday afternoon?',
          prompt: 'Nói to 4 câu này không nhìn sách:\n1. Câu với \'schedule\' (Life lane)\n2. Câu với \'currently\' (Work lane)\n3. Câu với \'usually\'\n4. Câu hỏi với \'available\'\n\nTự hỏi: nghe có tự nhiên không?'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.GRAMMAR_NOTE, orderIndex: 3,
        title: 'Personal Error Log — Ghi lỗi của bạn',
        data: {
          text: '<div class="space-y-3"><p class="text-gray-400 text-sm">Leave this page partly blank on purpose. The book becomes more useful when learners record their own recurring mistakes.</p><div class="overflow-x-auto rounded-xl border border-white/10"><table class="min-w-full text-sm"><thead><tr class="bg-white/5"><th class="px-3 py-3 text-left text-gray-400 text-xs">My usual mistake</th><th class="px-3 py-3 text-left text-gray-400 text-xs">Better version</th><th class="px-3 py-3 text-left text-gray-400 text-xs">Word I keep forgetting</th><th class="px-3 py-3 text-left text-gray-400 text-xs">Sentence I want to keep</th></tr></thead><tbody class="divide-y divide-white/10"><tr><td class="px-3 py-4 text-gray-600 italic text-xs">Tự ghi...</td><td class="px-3 py-4 text-gray-600 italic text-xs">Tự sửa...</td><td class="px-3 py-4 text-gray-600 italic text-xs">Tự ghi...</td><td class="px-3 py-4 text-gray-600 italic text-xs">Tự ghi...</td></tr><tr><td class="px-3 py-4"></td><td class="px-3 py-4"></td><td class="px-3 py-4"></td><td class="px-3 py-4"></td></tr><tr><td class="px-3 py-4"></td><td class="px-3 py-4"></td><td class="px-3 py-4"></td><td class="px-3 py-4"></td></tr></tbody></table></div><div class="mt-3 p-3 bg-primary/10 border border-primary/20 rounded-xl text-primary text-xs">💡 Từ nào khó nhớ, hãy gắn nó vào một tình huống thật của bạn thay vì học lẻ.</div></div>'
        }
      }
    ]
  });
  console.log('  ✅ Lesson 20: Quick Review & Checkpoint (4 blocks)');

  console.log('\n🎉 [Part 4/4] Complete! Lessons 16–20, 29 blocks created.');
  console.log('\n✨ FULL MODULE SEEDED: 20 lessons, 143 blocks total!');
  process.exit(0);
}

seedPart4().catch(err => {
  console.error('❌ Seed Part 4 failed:', err);
  process.exit(1);
});
