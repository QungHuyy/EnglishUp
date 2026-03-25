import mongoose from 'mongoose';
import { connectDatabase } from '../config/database';
import { CourseModel } from '../models/Course';
import { ModuleModel } from '../models/Module';
import { LessonModel } from '../models/Lesson';
import { CourseStatus, LessonType, LessonStatus, BlockType } from '@englishup/shared-types';
import { v4 as uuidv4 } from 'uuid';

/**
 * PART 3 — Lessons 11–15 (46 blocks)
 */
async function seedPart3() {
  await connectDatabase();
  console.log('🌱 [Part 3/4] Seeding Everyday Foundation — Lessons 11–15...');

  const course = await CourseModel.findOne({ slug: 'english-upgrade-workbook-v7' });
  if (!course) { console.error('❌ Course not found.'); process.exit(1); }
  const efModule = await ModuleModel.findOne({ courseId: course._id, title: 'Everyday Foundation' });
  if (!efModule) { console.error('❌ Module not found.'); process.exit(1); }

  // =========================================================================
  // LESSON 11 — Natural English & Collocations (10 blocks)
  // =========================================================================
  await LessonModel.create({
    moduleId: efModule._id, courseId: course._id,
    title: 'Natural English & Collocations',
    type: LessonType.QUIZ, orderIndex: 10, status: LessonStatus.PUBLISHED,
    blocks: [
      {
        blockId: uuidv4(), type: BlockType.RICH_TEXT, orderIndex: 0,
        title: 'Say It Like This — Nói như người bản ngữ',
        data: {
          text: '<div class="space-y-3"><p class="text-gray-400 text-sm mb-2">Đây là cách người bản ngữ thực sự nói — không dịch từng chữ. Đọc to từng câu ít nhất 2 lần.</p><div class="space-y-2"><div class="p-3 bg-white/5 rounded-xl border-l-2 border-blue-400"><p class="text-gray-200 text-sm"><span class="text-blue-400 mr-2">01</span>My weekdays are quite busy, but I still try to study English for <strong class="text-yellow-300">30 minutes a day</strong>.</p></div><div class="p-3 bg-white/5 rounded-xl border-l-2 border-blue-400"><p class="text-gray-200 text-sm"><span class="text-blue-400 mr-2">02</span>I usually review old words <strong class="text-yellow-300">at night</strong> because that time is more convenient for me.</p></div><div class="p-3 bg-white/5 rounded-xl border-l-2 border-blue-400"><p class="text-gray-200 text-sm"><span class="text-blue-400 mr-2">03</span>I am <strong class="text-yellow-300">currently trying</strong> to build a better routine instead of studying randomly.</p></div><div class="p-3 bg-white/5 rounded-xl border-l-2 border-orange-400"><p class="text-gray-200 text-sm"><span class="text-orange-400 mr-2">04</span>Let\'s <strong class="text-yellow-300">lock in a time</strong> for tomorrow.</p></div><div class="p-3 bg-white/5 rounded-xl border-l-2 border-orange-400"><p class="text-gray-200 text-sm"><span class="text-orange-400 mr-2">05</span>I\'m a bit <strong class="text-yellow-300">tied up</strong> this morning.</p></div><div class="p-3 bg-white/5 rounded-xl border-l-2 border-orange-400"><p class="text-gray-200 text-sm"><span class="text-orange-400 mr-2">06</span>Can we <strong class="text-yellow-300">move this to</strong> tomorrow afternoon?</p></div></div><p class="text-gray-500 text-xs mt-2">🔵 Xanh = Life lane · 🟠 Cam = Work lane</p></div>'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 1,
        title: 'Nghe & Chép: Natural sentence 1',
        data: { correctText: 'My weekdays are quite busy , but I still try to study English for 30 minutes a day .', ttsText: 'My weekdays are quite busy, but I still try to study English for 30 minutes a day.' }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 2,
        title: 'Nghe & Chép: Natural sentence 2',
        data: { correctText: 'I usually review old words at night because that time is more convenient for me .', ttsText: 'I usually review old words at night because that time is more convenient for me.' }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 3,
        title: 'Nghe & Chép: Natural sentence 3',
        data: { correctText: 'I am currently trying to build a better routine instead of studying randomly .', ttsText: 'I am currently trying to build a better routine instead of studying randomly.' }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 4,
        title: 'Nghe & Chép: Natural sentence 4',
        data: { correctText: 'Let\'s lock in a time for tomorrow .', ttsText: 'Let\'s lock in a time for tomorrow.' }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 5,
        title: 'Nghe & Chép: Natural sentence 5',
        data: { correctText: 'I\'m a bit tied up this morning .', ttsText: 'I\'m a bit tied up this morning.' }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 6,
        title: 'Nghe & Chép: Natural sentence 6',
        data: { correctText: 'Can we move this to tomorrow afternoon ?', ttsText: 'Can we move this to tomorrow afternoon?' }
      },
      {
        blockId: uuidv4(), type: BlockType.GRAMMAR_NOTE, orderIndex: 7,
        title: 'Collocation Notes — Ghi nhớ cụm đúng',
        data: {
          text: '<div class="space-y-3"><div class="p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl"><p class="text-blue-300 font-bold mb-2">✅ Dùng đúng như này</p><ul class="space-y-1 text-sm text-gray-300"><li>• <strong class="text-yellow-300">be tied up</strong> → tôi đang bận (tự nhiên hơn "I\'m busy")</li><li>• <strong class="text-yellow-300">lock in a time</strong> → chốt lịch (= confirm a meeting time)</li><li>• <strong class="text-yellow-300">move [something] to</strong> → dời lịch sang (move the meeting to 3 p.m.)</li><li>• <strong class="text-yellow-300">at night</strong> → vào buổi tối (không phải "in night")</li><li>• <strong class="text-yellow-300">30 minutes a day</strong> → 30 phút mỗi ngày (không phải "per a day")</li></ul></div><div class="p-4 bg-red-500/10 border border-red-500/20 rounded-xl"><p class="text-red-300 font-bold mb-2">⚠️ Tránh dịch word-by-word</p><ul class="space-y-1 text-sm text-gray-300"><li>❌ "I am busy" → ✅ "I\'m a bit tied up" (nghe tự nhiên hơn)</li><li>❌ "change the schedule to" → ✅ "move this to" (work English)</li><li>❌ "in night" → ✅ "at night"</li></ul></div></div>'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.FILL_BLANK, orderIndex: 8,
        title: 'Fill: Natural English phrases',
        data: {
          text: '1. I\'m a bit [blank:tied up] this morning — can we talk after lunch?\n2. Let\'s [blank:lock in] a time for the weekly check-in.\n3. Can we [blank:move this to] Thursday instead?\n4. I usually review vocabulary [blank:at night] before I sleep.\n5. I try to study English for [blank:30 minutes a day], even on busy weekdays.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.ERROR_IDENTIFICATION, orderIndex: 9,
        title: 'Improve: Nói tự nhiên hơn',
        data: {
          parts: [
            { id: 'p1', text: 'I\'m', isInteractive: false },
            { id: 'p2', text: 'very busy', isInteractive: true, isError: true, correction: 'a bit tied up' },
            { id: 'p3', text: 'this', isInteractive: false },
            { id: 'p4', text: 'morning', isInteractive: false },
            { id: 'p5', text: '—', isInteractive: false },
            { id: 'p6', text: 'can', isInteractive: false },
            { id: 'p7', text: 'we', isInteractive: false },
            { id: 'p8', text: 'change the schedule to', isInteractive: true, isError: true, correction: 'move this to' },
            { id: 'p9', text: '3 p.m.?', isInteractive: false }
          ]
        }
      }
    ]
  });
  console.log('  ✅ Lesson 11: Natural English & Collocations (10 blocks)');

  // =========================================================================
  // LESSON 12 — Grammar: Present Simple (8 blocks)
  // =========================================================================
  await LessonModel.create({
    moduleId: efModule._id, courseId: course._id,
    title: 'Grammar: Present Simple cho Routine',
    type: LessonType.QUIZ, orderIndex: 11, status: LessonStatus.PUBLISHED,
    blocks: [
      {
        blockId: uuidv4(), type: BlockType.GRAMMAR_NOTE, orderIndex: 0,
        title: 'Present Simple — Thói quen & Sự thật',
        data: {
          text: '<div class="space-y-4"><div class="p-4 bg-primary/10 border border-primary/20 rounded-xl"><p class="text-primary font-bold mb-2">📌 Present Simple</p><p class="text-sm text-gray-200">Dùng khi nói về: thói quen lặp lại, lịch cố định, sự thật không đổi.</p><p class="text-blue-300 font-mono text-sm mt-2">Formula: Subject + V (base form) | he/she/it → +s/es</p></div><div class="p-3 bg-white/5 rounded-xl"><p class="text-gray-400 text-xs font-bold mb-2">⏰ Signal words — những từ báo hiệu Present Simple:</p><div class="flex flex-wrap gap-2"><span class="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full">usually</span><span class="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full">every day</span><span class="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full">on weekdays</span><span class="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full">always</span><span class="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full">often</span><span class="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full">sometimes</span><span class="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full">never</span></div></div><div class="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl text-yellow-200 text-sm">⚠️ <strong>Lỗi phổ biến nhất của người Việt:</strong><br/>❌ "I am usually study" — Sai! \'usually\' đi với Present Simple, không phải Continuous.<br/>✅ "I usually study"</div></div>'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 1,
        title: 'Nghe & Chép: PS Life example 1',
        data: { correctText: 'I usually wake up at 6:30 on weekdays .', ttsText: 'I usually wake up at 6:30 on weekdays.' }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 2,
        title: 'Nghe & Chép: PS Life example 2',
        data: { correctText: 'We have dinner at home on Sunday evenings .', ttsText: 'We have dinner at home on Sunday evenings.' }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 3,
        title: 'Nghe & Chép: PS Work example',
        data: { correctText: 'The deadline is on Friday , so we need to start now .', ttsText: 'The deadline is on Friday, so we need to start now.' }
      },
      {
        blockId: uuidv4(), type: BlockType.FILL_BLANK, orderIndex: 4,
        title: 'Fill: Present Simple — đúng dạng động từ',
        data: {
          text: '1. I usually [blank:wake] up at 6:30 on weekdays.\n2. She always [blank:checks] her schedule on Monday morning.\n3. We [blank:have] dinner at home on Sunday evenings.\n4. He usually [blank:reviews] vocabulary before going to bed.\n5. The deadline [blank:is] on Friday — don\'t miss it.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.FILL_BLANK, orderIndex: 5,
        title: 'Transformation: Thêm \'usually\' vào câu',
        data: {
          text: 'Viết lại câu với \'usually\':\n\n1. I study English after dinner. → I [blank:usually study] English after dinner.\n2. She checks her email in the morning. → She [blank:usually checks] her email in the morning.\n3. We have a team meeting on Monday. → We [blank:usually have] a team meeting on Monday.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.SENTENCE_ORDERING, orderIndex: 6,
        title: 'Bài 3.3 — Sắp xếp câu hỏi Present Simple',
        data: { correctSentence: 'Are you available on Thursday ?', explanation: 'Yes/No question: Are + subject + adjective + time. \'On\' trước ngày trong tuần.' }
      },
      {
        blockId: uuidv4(), type: BlockType.ERROR_IDENTIFICATION, orderIndex: 7,
        title: 'Spot: Sai thì với usually',
        data: {
          parts: [
            { id: 'p1', text: 'I', isInteractive: false },
            { id: 'p2', text: 'am', isInteractive: true, isError: true, correction: '' },
            { id: 'p3', text: 'usually', isInteractive: false },
            { id: 'p4', text: 'go', isInteractive: false },
            { id: 'p5', text: 'to', isInteractive: false },
            { id: 'p6', text: 'bed', isInteractive: false },
            { id: 'p7', text: 'before', isInteractive: false },
            { id: 'p8', text: '11', isInteractive: false },
            { id: 'p9', text: 'p.m.', isInteractive: false },
            { id: 'p10', text: '.', isInteractive: false }
          ]
        }
      }
    ]
  });
  console.log('  ✅ Lesson 12: Grammar Present Simple (8 blocks)');

  // =========================================================================
  // LESSON 13 — Grammar: Present Continuous (10 blocks)
  // =========================================================================
  await LessonModel.create({
    moduleId: efModule._id, courseId: course._id,
    title: 'Grammar: Present Continuous cho "Đang diễn ra"',
    type: LessonType.QUIZ, orderIndex: 12, status: LessonStatus.PUBLISHED,
    blocks: [
      {
        blockId: uuidv4(), type: BlockType.GRAMMAR_NOTE, orderIndex: 0,
        title: 'Present Continuous — Đang diễn ra & Kế hoạch gần',
        data: {
          text: '<div class="space-y-4"><div class="p-4 bg-primary/10 border border-primary/20 rounded-xl"><p class="text-primary font-bold mb-2">📌 Present Continuous</p><p class="text-sm text-gray-200">Dùng khi: (1) việc đang xảy ra lúc nói, (2) kế hoạch đã xác nhận trong tương lai gần.</p><p class="text-blue-300 font-mono text-sm mt-2">Formula: Subject + am/is/are + V-ing</p></div><div class="p-3 bg-white/5 rounded-xl"><p class="text-gray-400 text-xs font-bold mb-2">⏰ Signal words:</p><div class="flex flex-wrap gap-2"><span class="text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full">currently</span><span class="text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full">right now</span><span class="text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full">this week</span><span class="text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full">at the moment</span><span class="text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full">today</span></div></div><div class="grid grid-cols-1 gap-3"><div class="p-3 bg-white/5 rounded-xl text-sm"><p class="text-green-300 font-bold mb-2">Life examples:</p><p class="text-gray-300">• I\'m <strong>currently trying</strong> to build a better morning routine.</p></div><div class="p-3 bg-white/5 rounded-xl text-sm"><p class="text-orange-300 font-bold mb-2">Work examples:</p><p class="text-gray-300">• I\'m <strong>currently updating</strong> the weekly schedule for the team.</p><p class="text-gray-300">• I\'m <strong>currently finishing</strong> the report.</p></div></div><div class="p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl text-blue-200 text-sm">💡 <strong>currently</strong> luôn đi với am/is/are + V-ing. Không bao giờ nói "I currently work" hay "She currently studies".</div></div>'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 1,
        title: 'Nghe & Chép: PC Life example',
        data: { correctText: 'I\'m currently trying to build a better morning routine .', ttsText: 'I\'m currently trying to build a better morning routine.' }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 2,
        title: 'Nghe & Chép: PC Work example 1',
        data: { correctText: 'I\'m currently updating the weekly schedule for the team .', ttsText: 'I\'m currently updating the weekly schedule for the team.' }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 3,
        title: 'Nghe & Chép: PC Work example 2',
        data: { correctText: 'I\'m currently finishing the report , so I need to move our check-in to 3 p.m. today .', ttsText: 'I\'m currently finishing the report, so I need to move our check-in to 3 p.m. today.' }
      },
      {
        blockId: uuidv4(), type: BlockType.CATEGORIZATION, orderIndex: 4,
        title: 'Sort: Present Simple vs Present Continuous',
        data: {
          categories: [
            { id: 'simple', name: 'Present Simple (routine)' },
            { id: 'continuous', name: 'Present Continuous (now/arranged)' }
          ],
          items: [
            { id: 'i1', text: 'I usually review vocab at night.', categoryId: 'simple' },
            { id: 'i2', text: 'I am currently finishing the report.', categoryId: 'continuous' },
            { id: 'i3', text: 'She studies English every weekday.', categoryId: 'simple' },
            { id: 'i4', text: 'We are meeting at 3 p.m. today.', categoryId: 'continuous' },
            { id: 'i5', text: 'He always checks his schedule on Monday.', categoryId: 'simple' },
            { id: 'i6', text: 'I\'m currently trying to build a better routine.', categoryId: 'continuous' },
            { id: 'i7', text: 'The deadline is on Friday.', categoryId: 'simple' },
            { id: 'i8', text: 'She is currently updating the plan.', categoryId: 'continuous' }
          ]
        }
      },
      {
        blockId: uuidv4(), type: BlockType.FILL_BLANK, orderIndex: 5,
        title: 'Fill: am/is/are + V-ing',
        data: {
          text: '1. I [blank:am currently finishing] the report. (finish)\n2. She [blank:is currently updating] the schedule. (update)\n3. We [blank:are currently waiting] for the client\'s reply. (wait)\n4. He [blank:is currently trying] to improve his presentation skills. (try)\n5. I [blank:am currently building] a new study routine. (build)'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.FILL_BLANK, orderIndex: 6,
        title: 'Transformation: will → are going to',
        data: {
          text: 'Viết lại câu dùng \'going to\':\n\n1. We will meet at 3 p.m. tomorrow. → We [blank:are going to meet] at 3 p.m. tomorrow.\n2. She will send the updated schedule after lunch. → She [blank:is going to send] the updated schedule after lunch.\n3. They will check in at 9 a.m. → They [blank:are going to check] in at 9 a.m.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.SENTENCE_ORDERING, orderIndex: 7,
        title: 'Sắp xếp: Present Continuous sentence',
        data: { correctSentence: 'I am currently focusing on speaking and work English .', explanation: 'Subject + am + currently + V-ing. \'Currently\' đứng sau am/is/are và trước V-ing.' }
      },
      {
        blockId: uuidv4(), type: BlockType.ERROR_IDENTIFICATION, orderIndex: 8,
        title: 'Spot: currently + sai form',
        data: {
          parts: [
            { id: 'p1', text: 'I', isInteractive: false },
            { id: 'p2', text: 'current', isInteractive: true, isError: true, correction: 'am currently' },
            { id: 'p3', text: 'work', isInteractive: true, isError: true, correction: 'working' },
            { id: 'p4', text: 'from', isInteractive: false },
            { id: 'p5', text: 'home', isInteractive: false },
            { id: 'p6', text: 'this', isInteractive: false },
            { id: 'p7', text: 'week', isInteractive: false },
            { id: 'p8', text: '.', isInteractive: false }
          ]
        }
      },
      {
        blockId: uuidv4(), type: BlockType.WRITING_PROMPT, orderIndex: 9,
        title: 'Write: 3 câu với \'currently\'',
        data: {
          text: 'Viết 3 câu thật về bản thân, dùng \'currently\' trong mỗi câu.\n\nGợi ý: đang học gì? đang làm dự án gì? đang cố thay đổi thói quen gì?\n\n✅ Nhớ: I am currently + V-ing / She is currently + V-ing'
        }
      }
    ]
  });
  console.log('  ✅ Lesson 13: Grammar Present Continuous (10 blocks)');

  // =========================================================================
  // LESSON 14 — Grammar: Prepositions ON/IN/AT (10 blocks)
  // =========================================================================
  await LessonModel.create({
    moduleId: efModule._id, courseId: course._id,
    title: 'Grammar: Prepositions ON / IN / AT',
    type: LessonType.QUIZ, orderIndex: 13, status: LessonStatus.PUBLISHED,
    blocks: [
      {
        blockId: uuidv4(), type: BlockType.GRAMMAR_NOTE, orderIndex: 0,
        title: 'Time Prepositions: ON / IN / AT',
        data: {
          text: '<div class="space-y-3"><div class="p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl"><p class="text-blue-300 font-bold mb-2">🗓️ ON — ngày cụ thể</p><p class="text-gray-300 text-sm"><strong>on Monday</strong> · <strong>on weekdays</strong> · <strong>on Sunday evenings</strong> · <strong>on the weekend</strong> (AmE)<br/>→ Dùng khi nói về ngày trong tuần và buổi gắn với ngày</p></div><div class="p-4 bg-green-500/10 border border-green-500/20 rounded-xl"><p class="text-green-300 font-bold mb-2">📆 IN — khoảng thời gian dài</p><p class="text-gray-300 text-sm"><strong>in January</strong> · <strong>in 2025</strong> · <strong>in the morning</strong> · <strong>in a fortnight</strong> · <strong>at the weekend</strong> (BrE)<br/>→ Dùng cho tháng, năm, mùa, buổi trong ngày (morning/afternoon/evening)</p></div><div class="p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl"><p class="text-purple-300 font-bold mb-2">⏰ AT — điểm thời gian chính xác</p><p class="text-gray-300 text-sm"><strong>at 7:30</strong> · <strong>at midday</strong> · <strong>at midnight</strong> · <strong>at night</strong> · <strong>at the weekend</strong> (BrE)<br/>→ Dùng cho giờ cụ thể và các điểm thời gian đặc biệt</p></div><div class="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl text-yellow-200 text-sm"><p class="font-bold mb-2">⚠️ Lỗi hay gặp:</p><p>❌ "in Monday" → ✅ "<strong>on</strong> Monday"<br/>❌ "on July" → ✅ "<strong>in</strong> July"<br/>❌ "in 7:30" → ✅ "<strong>at</strong> 7:30"<br/>❌ "in night" → ✅ "<strong>at</strong> night"</p></div></div>'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 1,
        title: 'Nghe & Chép: Preposition sentence 1',
        data: { correctText: 'I have a meeting on Monday morning , and a deadline at midnight on Friday .', ttsText: 'I have a meeting on Monday morning, and a deadline at midnight on Friday.' }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 2,
        title: 'Nghe & Chép: Preposition sentence 2',
        data: { correctText: 'Are you available on Thursday afternoon ?', ttsText: 'Are you available on Thursday afternoon?' }
      },
      {
        blockId: uuidv4(), type: BlockType.CATEGORIZATION, orderIndex: 3,
        title: 'Sort 12 items: ON / IN / AT',
        data: {
          categories: [
            { id: 'on', name: 'ON' },
            { id: 'in', name: 'IN' },
            { id: 'at', name: 'AT' }
          ],
          items: [
            { id: 'i1', text: 'Monday', categoryId: 'on' },
            { id: 'i2', text: 'Tuesday evening', categoryId: 'on' },
            { id: 'i3', text: 'weekdays', categoryId: 'on' },
            { id: 'i4', text: 'Sunday morning', categoryId: 'on' },
            { id: 'i5', text: 'January', categoryId: 'in' },
            { id: 'i6', text: 'July', categoryId: 'in' },
            { id: 'i7', text: 'the morning', categoryId: 'in' },
            { id: 'i8', text: '2025', categoryId: 'in' },
            { id: 'i9', text: '7:30 p.m.', categoryId: 'at' },
            { id: 'i10', text: 'midday', categoryId: 'at' },
            { id: 'i11', text: 'midnight', categoryId: 'at' },
            { id: 'i12', text: 'night', categoryId: 'at' }
          ]
        }
      },
      {
        blockId: uuidv4(), type: BlockType.FILL_BLANK, orderIndex: 4,
        title: 'Bài 4 — Chọn giới từ đúng (Practice Set)',
        data: {
          text: 'Điền on / in / at:\n\n1. I have a meeting [blank:on] Monday morning.\n2. We usually travel [blank:in] July.\n3. My class starts [blank:at] 7:30 p.m.\n4. I often review vocabulary [blank:at] night.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.FILL_BLANK, orderIndex: 5,
        title: 'Fill: Prepositions Extended',
        data: {
          text: '1. I wake up [blank:at] 6:30 [blank:on] weekdays.\n2. The deadline is [blank:at] midnight [blank:on] Friday.\n3. She usually travels [blank:in] the summer, often [blank:in] July or August.\n4. We have a team dinner [blank:on] the last Friday [blank:in] December.\n5. I\'ll have more free time [blank:in] a fortnight.'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.SENTENCE_ORDERING, orderIndex: 6,
        title: 'Sắp xếp: on + day + time of day',
        data: { correctSentence: 'I have a meeting on Monday morning .', explanation: 'have a meeting (không có mạo từ trước meeting khi nói chung). on Monday morning — on trước ngày, không cần giới từ thêm.' }
      },
      {
        blockId: uuidv4(), type: BlockType.SENTENCE_ORDERING, orderIndex: 7,
        title: 'Bài 3.4 — Sắp xếp: in advance',
        data: { correctSentence: 'Please tell me about the change in advance .', explanation: '\'In advance\' đứng cuối câu. Đây là cụm cố định — học thuộc lòng cả cụm.' }
      },
      {
        blockId: uuidv4(), type: BlockType.ERROR_IDENTIFICATION, orderIndex: 8,
        title: 'Spot: Sai giới từ — ngày trong tuần',
        data: {
          parts: [
            { id: 'p1', text: 'I', isInteractive: false },
            { id: 'p2', text: 'have', isInteractive: false },
            { id: 'p3', text: 'a', isInteractive: false },
            { id: 'p4', text: 'meeting', isInteractive: false },
            { id: 'p5', text: 'in', isInteractive: true, isError: true, correction: 'on' },
            { id: 'p6', text: 'Monday', isInteractive: false },
            { id: 'p7', text: 'morning', isInteractive: false },
            { id: 'p8', text: '.', isInteractive: false }
          ]
        }
      },
      {
        blockId: uuidv4(), type: BlockType.ERROR_IDENTIFICATION, orderIndex: 9,
        title: 'Spot: Sai giới từ — tháng',
        data: {
          parts: [
            { id: 'p1', text: 'We', isInteractive: false },
            { id: 'p2', text: 'usually', isInteractive: false },
            { id: 'p3', text: 'travel', isInteractive: false },
            { id: 'p4', text: 'on', isInteractive: true, isError: true, correction: 'in' },
            { id: 'p5', text: 'July', isInteractive: false },
            { id: 'p6', text: 'every', isInteractive: false },
            { id: 'p7', text: 'year', isInteractive: false },
            { id: 'p8', text: '.', isInteractive: false }
          ]
        }
      }
    ]
  });
  console.log('  ✅ Lesson 14: Grammar Prepositions ON/IN/AT (10 blocks)');

  // =========================================================================
  // LESSON 15 — Pronunciation Box (8 blocks)
  // =========================================================================
  await LessonModel.create({
    moduleId: efModule._id, courseId: course._id,
    title: 'Pronunciation Box',
    type: LessonType.QUIZ, orderIndex: 14, status: LessonStatus.PUBLISHED,
    blocks: [
      {
        blockId: uuidv4(), type: BlockType.RICH_TEXT, orderIndex: 0,
        title: 'Pronunciation Box',
        data: {
          text: '<div class="space-y-4"><div class="p-4 bg-white/5 rounded-xl border border-white/10"><p class="text-blue-300 font-bold mb-3">🔊 Word Stress — nhấn đúng âm tiết</p><div class="grid grid-cols-2 gap-3 text-sm"><div class="p-3 bg-black/20 rounded-lg text-center"><p class="text-yellow-300 font-bold text-base">SCHEdule</p><p class="text-gray-400 text-xs">Nhấn âm đầu: SCHE-dule</p></div><div class="p-3 bg-black/20 rounded-lg text-center"><p class="text-yellow-300 font-bold text-base">aVAILable</p><p class="text-gray-400 text-xs">Nhấn âm 2: a-VAIL-able</p></div><div class="p-3 bg-black/20 rounded-lg text-center"><p class="text-yellow-300 font-bold text-base">apPOINTment</p><p class="text-gray-400 text-xs">Nhấn âm 2: ap-POINT-ment</p></div><div class="p-3 bg-black/20 rounded-lg text-center"><p class="text-yellow-300 font-bold text-base">CURrently</p><p class="text-gray-400 text-xs">Nhấn âm đầu: CUR-rent-ly</p></div></div></div><div class="p-4 bg-white/5 rounded-xl border border-white/10"><p class="text-green-300 font-bold mb-3">🔈 Final Sounds — đừng nuốt âm cuối</p><div class="space-y-2 text-sm"><div class="flex items-center gap-3"><span class="text-yellow-300 font-bold w-28">weekdays</span><span class="text-gray-300">/z/ → "week-dayz" (có âm /z/ cuối)</span></div><div class="flex items-center gap-3"><span class="text-yellow-300 font-bold w-28">planned</span><span class="text-gray-300">/d/ → "plann-d" (có âm /d/ cuối)</span></div><div class="flex items-center gap-3"><span class="text-yellow-300 font-bold w-28">booked</span><span class="text-gray-300">/t/ → "book-t" (có âm /t/ cuối)</span></div></div></div><div class="p-4 bg-white/5 rounded-xl border border-white/10"><p class="text-purple-300 font-bold mb-3">🔗 Linking — nối âm cho tự nhiên</p><p class="text-gray-200 text-sm">"Are you <strong class="text-yellow-300">available_on</strong> Thursday afternoon?"<br/><span class="text-gray-400">→ \'available\' nối liền \'on\': nghe như "a-VAIL-able-on"</span></p></div><div class="p-4 bg-white/5 rounded-xl border border-white/10"><p class="text-orange-300 font-bold mb-3">🆚 Contrast Pair</p><p class="text-gray-200 text-sm"><strong class="text-yellow-300">live</strong> /lɪv/ = sống · <strong class="text-yellow-300">leave</strong> /liːv/ = rời đi<br/><span class="text-gray-400">"I live in Hanoi." vs "I leave at 8 a.m."</span></p></div></div>'
        }
      },
      {
        blockId: uuidv4(), type: BlockType.SPEAKING_PRONUNCIATION, orderIndex: 1,
        title: 'Speak: \'schedule\' — word stress',
        data: { text: 'My schedule is quite full this month.', prompt: 'Nhấn: SCHE-dule (không phải sche-DULE). Đọc câu này to 3 lần.' }
      },
      {
        blockId: uuidv4(), type: BlockType.SPEAKING_PRONUNCIATION, orderIndex: 2,
        title: 'Speak: \'available\' + linking',
        data: { text: 'Are you available on Thursday afternoon?', prompt: 'Nhấn: a-VAIL-able. Nối: \'available_on\' nghe liền. Nhấn THURS-day.' }
      },
      {
        blockId: uuidv4(), type: BlockType.SPEAKING_PRONUNCIATION, orderIndex: 3,
        title: 'Speak: \'appointment\' và \'currently\'',
        data: { text: 'I have an appointment at 9 a.m. I am currently finishing the report.', prompt: 'Câu 1: ap-POINT-ment. Câu 2: CUR-rent-ly. Đọc 2 câu liên tiếp không dừng.' }
      },
      {
        blockId: uuidv4(), type: BlockType.SPEAKING_PRONUNCIATION, orderIndex: 4,
        title: 'Speak: live /lɪv/ vs leave /liːv/',
        data: { text: 'I live in Hanoi. I usually leave at 8 a.m.', prompt: 'live /lɪv/ (âm ngắn) vs leave /liːv/ (âm dài). Đọc 2 câu, phân biệt rõ hai âm.' }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 5,
        title: 'Nghe: Final sounds — weekdays/planned/booked',
        data: { correctText: 'I have already planned my weekdays and booked an appointment for Friday .', ttsText: 'I have already planned my weekdays and booked an appointment for Friday.' }
      },
      {
        blockId: uuidv4(), type: BlockType.AUDIO_DICTATION, orderIndex: 6,
        title: 'Nghe: Linking — available on',
        data: { correctText: 'Are you available on Thursday afternoon ?', ttsText: 'Are you available on Thursday afternoon?' }
      },
      {
        blockId: uuidv4(), type: BlockType.GRAMMAR_NOTE, orderIndex: 7,
        title: 'Pronunciation Quick Reference',
        data: {
          text: '<div class="space-y-3 text-sm"><div class="p-3 bg-white/5 rounded-xl"><p class="text-primary font-bold mb-2">4 từ cần nhấn đúng:</p><ul class="space-y-1 text-gray-300"><li>• <strong class="text-yellow-300">SCHEdule</strong> — SCHE-dule</li><li>• <strong class="text-yellow-300">aVAILable</strong> — a-VAIL-a-ble</li><li>• <strong class="text-yellow-300">apPOINTment</strong> — ap-POINT-ment</li><li>• <strong class="text-yellow-300">CURrently</strong> — CUR-rent-ly</li></ul></div><div class="p-3 bg-white/5 rounded-xl"><p class="text-primary font-bold mb-2">Quy tắc âm cuối:</p><ul class="space-y-1 text-gray-300"><li>• -ed sau voiced consonant/vowel → /d/: planned /d/, reviewed /d/</li><li>• -ed sau voiceless consonant → /t/: booked /t/, checked /t/</li><li>• -s sau voiced → /z/: weekdays /z/, schedules /z/</li></ul></div></div>'
        }
      }
    ]
  });
  console.log('  ✅ Lesson 15: Pronunciation Box (8 blocks)');

  console.log('\n🎉 [Part 3/4] Complete! Lessons 11–15, 46 blocks created.');
  process.exit(0);
}

seedPart3().catch(err => {
  console.error('❌ Seed Part 3 failed:', err);
  process.exit(1);
});
