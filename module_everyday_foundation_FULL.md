# 📦 EnglishUp — Module Import Script (FULL VERSION)
# Module: Everyday Foundation | Phase 1
# Structure: Course → Module → Lessons → Blocks
# ⚠️  Không dùng AUDIO_CLIP, VIDEO_PLAYER (URL chưa hỗ trợ)
# ✅  Chỉ dùng: RICH_TEXT, GRAMMAR_NOTE, FILL_BLANK, MATCHING_PAIRS,
#     SENTENCE_ORDERING, CATEGORIZATION, AUDIO_DICTATION (TTS),
#     ERROR_IDENTIFICATION, SPEAKING_PRONUNCIATION, WRITING_PROMPT

---

## 🗂️ MODULE METADATA

```json
{
  "module": {
    "title": "Everyday Foundation",
    "subtitle": "Nói giờ giấc, lịch hẹn, routine và deadline bằng câu ngắn nhưng tự nhiên",
    "phase": "Phase 1",
    "description": "Chương mở máy. Chỉ cần nói được lịch, thói quen, mốc thời gian và việc đang diễn ra là đã bớt bí rất nhiều trong cả đời sống lẫn công việc.",
    "goal": "Nói 45–60 giây về routine và viết 5–8 câu cập nhật lịch",
    "useCases": ["hẹn bạn bè", "kể thói quen hằng ngày", "đổi lịch họp hoặc check-in"],
    "order": 1
  }
}
```

---
---

## 📚 LESSON 1 — Chapter Mission & Module Overview

> Mục đích: Khai mở chương, giới thiệu bối cảnh học, 2 lanes, và mục tiêu đầu ra.
> Blocks: RICH_TEXT ×4

---

### Block 1 | RICH_TEXT — Phase & Chapter Mission

> Cursor: Box tổng quan — hiển thị tên Phase, mô tả chương và 2 dòng goal.

```json
{
  "type": "RICH_TEXT",
  "title": "Chapter Mission",
  "order": 1,
  "data": {
    "text": "<div class=\"bg-primary/5 p-6 rounded-2xl border border-primary/20 space-y-4\"><div class=\"flex items-center gap-2 mb-1\"><span class=\"text-xs font-bold uppercase tracking-widest text-primary/60\">Phase 1</span></div><h2 class=\"text-xl font-bold text-white\">Everyday Foundation</h2><p class=\"text-gray-300\">Chương mở máy. Bạn không cần nói hay ngay. Chỉ cần nói được lịch, thói quen, mốc thời gian và việc đang diễn ra là đã bớt bí rất nhiều trong cả đời sống lẫn công việc.</p><div class=\"mt-3 p-3 bg-white/5 rounded-xl\"><p class=\"text-sm text-gray-400\">🎯 <strong class=\"text-white\">End goal:</strong> Nói 45–60 giây về routine · Viết 5–8 câu cập nhật lịch</p></div></div>"
  }
}
```

---

### Block 2 | RICH_TEXT — Life Lane & Work Lane

> Cursor: Grid 2 cột hiển thị 2 lanes — màu xanh cho Life, màu cam cho Work.

```json
{
  "type": "RICH_TEXT",
  "title": "What You'll Be Able to Do",
  "order": 2,
  "data": {
    "text": "<div class=\"grid grid-cols-1 md:grid-cols-2 gap-4\"><div class=\"bg-blue-500/10 border border-blue-500/20 rounded-2xl p-5\"><p class=\"text-blue-300 font-bold mb-3\">🌿 Life Lane</p><ul class=\"space-y-2 text-sm text-gray-300\"><li>• Hẹn café, đi ăn, đi học, đi khám</li><li>• Kể lịch sáng – chiều – tối</li><li>• Nói khi nào mình rảnh hoặc bận</li></ul></div><div class=\"bg-orange-500/10 border border-orange-500/20 rounded-2xl p-5\"><p class=\"text-orange-300 font-bold mb-3\">💼 Work Lane</p><ul class=\"space-y-2 text-sm text-gray-300\"><li>• Báo lịch họp, check-in, deadline</li><li>• Đổi mốc giờ hoặc cập nhật kế hoạch</li><li>• Xác nhận availability trước khi chốt lịch</li></ul></div></div>"
  }
}
```

---

### Block 3 | RICH_TEXT — Use Cases (tình huống thực tế)

> Cursor: 3 use-case chip + mô tả ngắn, dùng badge style.

```json
{
  "type": "RICH_TEXT",
  "title": "Tình huống bạn sẽ dùng được",
  "order": 3,
  "data": {
    "text": "<div class=\"space-y-3\"><p class=\"text-gray-400 text-sm\">Sau module này bạn xử lý được 3 tình huống sau mà không phải dừng lại để dịch:</p><div class=\"flex flex-col gap-3\"><div class=\"flex items-start gap-3 p-3 bg-white/5 rounded-xl\"><span class=\"text-2xl\">📱</span><div><p class=\"text-white font-semibold text-sm\">Hẹn bạn bè</p><p class=\"text-gray-400 text-xs\">\"Are you free on Thursday? / I'm tied up until 7.\"</p></div></div><div class=\"flex items-start gap-3 p-3 bg-white/5 rounded-xl\"><span class=\"text-2xl\">🗣️</span><div><p class=\"text-white font-semibold text-sm\">Kể thói quen hằng ngày</p><p class=\"text-gray-400 text-xs\">\"My morning routine is simple. I usually wake up at 6:30.\"</p></div></div><div class=\"flex items-start gap-3 p-3 bg-white/5 rounded-xl\"><span class=\"text-2xl\">💼</span><div><p class=\"text-white font-semibold text-sm\">Đổi lịch họp / check-in</p><p class=\"text-gray-400 text-xs\">\"I'm currently finishing the report. Can we move the check-in to 3 p.m.?\"</p></div></div></div></div>"
  }
}
```

---

### Block 4 | RICH_TEXT — How This Module Works

> Cursor: Timeline học tập 4 giai đoạn: Input → Vocab → Grammar → Output.

```json
{
  "type": "RICH_TEXT",
  "title": "Cách module này hoạt động",
  "order": 4,
  "data": {
    "text": "<div class=\"space-y-2\"><p class=\"text-gray-400 text-sm mb-3\">Module được thiết kế theo 4 giai đoạn liên tiếp:</p><div class=\"flex flex-col gap-2\"><div class=\"flex items-center gap-3 p-3 bg-white/5 rounded-xl\"><span class=\"w-7 h-7 rounded-full bg-blue-500 text-white text-xs font-bold flex items-center justify-center flex-shrink-0\">1</span><div><p class=\"text-white text-sm font-semibold\">Input First</p><p class=\"text-gray-400 text-xs\">Đọc & nghe câu thực tế trước khi học lý thuyết</p></div></div><div class=\"flex items-center gap-3 p-3 bg-white/5 rounded-xl\"><span class=\"w-7 h-7 rounded-full bg-green-500 text-white text-xs font-bold flex items-center justify-center flex-shrink-0\">2</span><div><p class=\"text-white text-sm font-semibold\">Vocabulary</p><p class=\"text-gray-400 text-xs\">Học từ theo nhóm có ngữ cảnh, không học lẻ</p></div></div><div class=\"flex items-center gap-3 p-3 bg-white/5 rounded-xl\"><span class=\"w-7 h-7 rounded-full bg-yellow-500 text-white text-xs font-bold flex items-center justify-center flex-shrink-0\">3</span><div><p class=\"text-white text-sm font-semibold\">Grammar in Use</p><p class=\"text-gray-400 text-xs\">Ngữ pháp gắn với ví dụ thực, luyện ngay</p></div></div><div class=\"flex items-center gap-3 p-3 bg-white/5 rounded-xl\"><span class=\"w-7 h-7 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center flex-shrink-0\">4</span><div><p class=\"text-white text-sm font-semibold\">Output Tasks</p><p class=\"text-gray-400 text-xs\">Nói & viết thật sự — không phải dịch từng chữ</p></div></div></div></div>"
  }
}
```

---
---

## 📚 LESSON 2 — Input First: Life Lane

> Mục đích: Đưa input thực tế trước khi học lý thuyết — đọc/nghe hội thoại Life lane.
> Blocks: RICH_TEXT ×1, AUDIO_DICTATION ×3, FILL_BLANK ×1

---

### Block 1 | RICH_TEXT — Mini Dialogue Life Lane

> Cursor: Chat bubble layout. Từ khóa bôi vàng. Học viên đọc 2 lần trước khi làm bài.

```json
{
  "type": "RICH_TEXT",
  "title": "Input First — Mini Dialogue: Life Lane",
  "order": 1,
  "data": {
    "text": "<div class=\"space-y-3\"><div class=\"flex items-center gap-2 mb-4\"><span class=\"w-2 h-2 rounded-full bg-blue-400\"></span><p class=\"text-blue-300 font-semibold text-sm uppercase tracking-wide\">Life Lane — Hẹn gặp bạn bè</p></div><div class=\"flex flex-col gap-3\"><div class=\"max-w-xs\"><p class=\"text-xs text-blue-400 font-semibold mb-1 ml-1\">Linh</p><div class=\"bg-blue-500/20 text-gray-200 rounded-2xl rounded-tl-sm px-4 py-3\">Are you free on Thursday evening?</div></div><div class=\"max-w-xs self-end ml-auto\"><p class=\"text-xs text-primary font-semibold mb-1 mr-1 text-right\">Nam</p><div class=\"bg-primary/20 text-gray-200 rounded-2xl rounded-tr-sm px-4 py-3\">I'm tied up until 7, but I'm <strong class=\"text-yellow-300\">available</strong> after that.</div></div><div class=\"max-w-xs\"><p class=\"text-xs text-blue-400 font-semibold mb-1 ml-1\">Linh</p><div class=\"bg-blue-500/20 text-gray-200 rounded-2xl rounded-tl-sm px-4 py-3\">Great. Let's meet at 7:30 then.</div></div><div class=\"max-w-xs self-end ml-auto\"><p class=\"text-xs text-primary font-semibold mb-1 mr-1 text-right\">Nam</p><div class=\"bg-primary/20 text-gray-200 rounded-2xl rounded-tr-sm px-4 py-3\">Sounds good. Please text me <strong class=\"text-yellow-300\">in advance</strong> if the plan changes.</div></div></div><div class=\"mt-4 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl text-yellow-200 text-xs\">💡 Từ bôi vàng = từ khóa của chương. Đọc cả đoạn 2 lần to trước khi sang block tiếp.</div></div>"
  }
}
```

---

### Block 2 | AUDIO_DICTATION — Nghe toàn bộ dialogue

> Cursor: TTS đọc toàn bộ 4 lượt thoại. Học viên nghe hiểu bối cảnh.

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe: Full Dialogue",
  "order": 2,
  "data": {
    "correctText": "Are you free on Thursday evening ? I'm tied up until 7 , but I'm available after that . Great . Let's meet at 7:30 then . Sounds good . Please text me in advance if the plan changes .",
    "ttsText": "Are you free on Thursday evening? I'm tied up until 7, but I'm available after that. Great. Let's meet at 7:30 then. Sounds good. Please text me in advance if the plan changes."
  }
}
```

---

### Block 3 | AUDIO_DICTATION — Câu 1: "I'm tied up..."

> Cursor: TTS đọc câu của Nam. Học viên gõ lại đúng.

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: Nam's first line",
  "order": 3,
  "data": {
    "correctText": "I'm tied up until 7 , but I'm available after that .",
    "ttsText": "I'm tied up until 7, but I'm available after that."
  }
}
```

---

### Block 4 | AUDIO_DICTATION — Câu 2: "Please text me in advance..."

> Cursor: TTS đọc câu cuối. Học viên gõ lại.

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: Nam's second line",
  "order": 4,
  "data": {
    "correctText": "Sounds good . Please text me in advance if the plan changes .",
    "ttsText": "Sounds good. Please text me in advance if the plan changes."
  }
}
```

---

### Block 5 | FILL_BLANK — Điền từ vào dialogue

> Cursor: Điền available + advance vào hội thoại đã học.

```json
{
  "type": "FILL_BLANK",
  "title": "Fill the Gap — Dialogue",
  "order": 5,
  "data": {
    "text": "Linh: Are you free on Thursday evening?\nNam: I'm tied up until 7, but I'm [blank:available] after that.\nLinh: Great. Let's meet at 7:30 then.\nNam: Sounds good. Please text me in [blank:advance] if the plan changes."
  }
}
```

---
---

## 📚 LESSON 3 — Input First: Work Lane

> Mục đích: Đọc/nghe đoạn văn Work lane — 3 từ khóa: currently, deadline, schedule.
> Blocks: RICH_TEXT ×1, AUDIO_DICTATION ×3, FILL_BLANK ×1, ERROR_IDENTIFICATION ×1

---

### Block 1 | RICH_TEXT — Short Text Work Lane

> Cursor: Box hiển thị đoạn văn work. Từ khóa bôi vàng.

```json
{
  "type": "RICH_TEXT",
  "title": "Input First — Short Text: Work Lane",
  "order": 1,
  "data": {
    "text": "<div class=\"space-y-3\"><div class=\"flex items-center gap-2 mb-4\"><span class=\"w-2 h-2 rounded-full bg-orange-400\"></span><p class=\"text-orange-300 font-semibold text-sm uppercase tracking-wide\">Work Lane — Cập nhật lịch họp</p></div><div class=\"bg-white/5 border border-white/10 rounded-2xl p-5\"><p class=\"text-gray-200 leading-relaxed\">Hi team, I'm <strong class=\"text-yellow-300\">currently</strong> finishing the report, so I need to move our check-in to 3 p.m. today. The <strong class=\"text-yellow-300\">deadline</strong> is still Friday, and I'll send the updated <strong class=\"text-yellow-300\">schedule</strong> right after lunch.</p></div><div class=\"mt-3 p-3 bg-orange-500/10 border border-orange-500/20 rounded-xl text-orange-200 text-xs\">📌 3 từ bôi vàng sẽ xuất hiện trong toàn bộ module. Nhớ cách chúng được dùng trong ngữ cảnh.</div></div>"
  }
}
```

---

### Block 2 | AUDIO_DICTATION — Nghe toàn bộ Work text

> Cursor: TTS đọc toàn bộ đoạn văn. Học viên nghe và gõ lại.

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: Full Work Text",
  "order": 2,
  "data": {
    "correctText": "Hi team , I'm currently finishing the report , so I need to move our check-in to 3 p.m. today . The deadline is still Friday , and I'll send the updated schedule right after lunch .",
    "ttsText": "Hi team, I'm currently finishing the report, so I need to move our check-in to 3 p.m. today. The deadline is still Friday, and I'll send the updated schedule right after lunch."
  }
}
```

---

### Block 3 | AUDIO_DICTATION — Câu 1: "I'm currently finishing..."

> Cursor: TTS câu 1 riêng lẻ — currently + V-ing.

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: currently pattern",
  "order": 3,
  "data": {
    "correctText": "I'm currently finishing the report , so I need to move our check-in to 3 p.m. today .",
    "ttsText": "I'm currently finishing the report, so I need to move our check-in to 3 p.m. today."
  }
}
```

---

### Block 4 | AUDIO_DICTATION — Câu 2: "The deadline is still Friday..."

> Cursor: TTS câu 2 — deadline + schedule.

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: deadline + schedule",
  "order": 4,
  "data": {
    "correctText": "The deadline is still Friday , and I'll send the updated schedule right after lunch .",
    "ttsText": "The deadline is still Friday, and I'll send the updated schedule right after lunch."
  }
}
```

---

### Block 5 | FILL_BLANK — Điền 3 từ khóa vào work text

> Cursor: Điền currently / deadline / schedule vào đoạn văn.

```json
{
  "type": "FILL_BLANK",
  "title": "Fill the Gap — Work Text",
  "order": 5,
  "data": {
    "text": "Hi team, I'm [blank:currently] finishing the report, so I need to move our check-in to 3 p.m. today. The [blank:deadline] is still Friday, and I'll send the updated [blank:schedule] right after lunch."
  }
}
```

---

### Block 6 | ERROR_IDENTIFICATION — Lỗi trong work text

> Cursor: Học viên tìm câu sai — dùng "I current finish" thay vì "I'm currently finishing".

```json
{
  "type": "ERROR_IDENTIFICATION",
  "title": "Spot the Error in Work Text",
  "order": 6,
  "data": {
    "parts": [
      { "id": "p1", "text": "I", "isInteractive": false },
      { "id": "p2", "text": "current", "isInteractive": true, "isError": true, "correction": "am currently" },
      { "id": "p3", "text": "finish", "isInteractive": true, "isError": true, "correction": "finishing" },
      { "id": "p4", "text": "the", "isInteractive": false },
      { "id": "p5", "text": "report", "isInteractive": false },
      { "id": "p6", "text": ".", "isInteractive": false }
    ]
  }
}
```

---
---

## 📚 LESSON 4 — Core Vocabulary: weekday · weekend · routine

> Mục đích: Học sâu 3 từ Must Know đầu tiên — nghĩa, collocation, ví dụ, lỗi hay gặp.
> Blocks: RICH_TEXT ×1, AUDIO_DICTATION ×3, FILL_BLANK ×2, SENTENCE_ORDERING ×2, ERROR_IDENTIFICATION ×1

---

### Block 1 | RICH_TEXT — Vocab Cards: weekday / weekend / routine

> Cursor: 3 vocab card dọc — mỗi card có word, nghĩa, collocation, ví dụ, lỗi hay gặp.

```json
{
  "type": "RICH_TEXT",
  "title": "Must Know: weekday · weekend · routine",
  "order": 1,
  "data": {
    "text": "<div class=\"space-y-4\"><div class=\"p-4 bg-white/5 rounded-2xl border border-white/10\"><div class=\"flex items-start justify-between\"><div><p class=\"text-yellow-300 text-lg font-bold\">weekday</p><p class=\"text-gray-400 text-xs mt-0.5\">noun · Must Know</p></div><span class=\"text-xs bg-primary/20 text-primary px-2 py-1 rounded-full\">on weekdays</span></div><p class=\"text-gray-300 text-sm mt-2\">ngày trong tuần — Thứ Hai đến Thứ Sáu</p><p class=\"text-gray-200 text-sm mt-2 italic\">I usually study English on <strong class=\"text-yellow-300\">weekdays</strong> after dinner.</p><p class=\"text-red-300 text-xs mt-2\">⚠️ Giới từ: <strong>on</strong> weekdays — không dùng in/at</p></div><div class=\"p-4 bg-white/5 rounded-2xl border border-white/10\"><div class=\"flex items-start justify-between\"><div><p class=\"text-yellow-300 text-lg font-bold\">weekend</p><p class=\"text-gray-400 text-xs mt-0.5\">noun · Must Know</p></div><span class=\"text-xs bg-primary/20 text-primary px-2 py-1 rounded-full\">at the weekend</span></div><p class=\"text-gray-300 text-sm mt-2\">cuối tuần — Thứ Bảy và Chủ Nhật</p><p class=\"text-gray-200 text-sm mt-2 italic\">At the <strong class=\"text-yellow-300\">weekend</strong>, I review old lessons instead of learning too much new stuff.</p><p class=\"text-red-300 text-xs mt-2\">⚠️ BrE: <strong>at the</strong> weekend — không nói \"in weekend\"</p></div><div class=\"p-4 bg-white/5 rounded-2xl border border-white/10\"><div class=\"flex items-start justify-between\"><div><p class=\"text-yellow-300 text-lg font-bold\">routine</p><p class=\"text-gray-400 text-xs mt-0.5\">noun · Must Know</p></div><span class=\"text-xs bg-primary/20 text-primary px-2 py-1 rounded-full\">morning routine</span></div><p class=\"text-gray-300 text-sm mt-2\">thói quen / nếp sinh hoạt — việc bạn lặp lại đều đặn</p><p class=\"text-gray-200 text-sm mt-2 italic\">My morning <strong class=\"text-yellow-300\">routine</strong> is simple: coffee, a short walk, then work.</p><p class=\"text-red-300 text-xs mt-2\">⚠️ Đừng dịch word-by-word — \"routine\" không phải \"thói quen thông thường\" đơn giản</p></div></div>"
  }
}
```

---

### Block 2 | AUDIO_DICTATION — "I usually study English on weekdays..."

> Cursor: TTS câu ví dụ của weekday — học viên nghe và gõ lại.

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: weekday example",
  "order": 2,
  "data": {
    "correctText": "I usually study English on weekdays after dinner .",
    "ttsText": "I usually study English on weekdays after dinner."
  }
}
```

---

### Block 3 | AUDIO_DICTATION — "At the weekend, I review old lessons..."

> Cursor: TTS câu ví dụ của weekend — luyện "at the weekend" linking.

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: weekend example",
  "order": 3,
  "data": {
    "correctText": "At the weekend , I review old lessons instead of learning too much new stuff .",
    "ttsText": "At the weekend, I review old lessons instead of learning too much new stuff."
  }
}
```

---

### Block 4 | AUDIO_DICTATION — "My morning routine is simple..."

> Cursor: TTS câu ví dụ của routine.

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: routine example",
  "order": 4,
  "data": {
    "correctText": "My morning routine is simple : coffee , a short walk , then work .",
    "ttsText": "My morning routine is simple: coffee, a short walk, then work."
  }
}
```

---

### Block 5 | FILL_BLANK — Điền weekday / weekend / routine

> Cursor: 3 câu điền từ, mỗi câu tập trung 1 từ.

```json
{
  "type": "FILL_BLANK",
  "title": "Fill: weekday / weekend / routine",
  "order": 5,
  "data": {
    "text": "1. I usually wake up at 6:30 on [blank:weekdays].\n2. At the [blank:weekend], I spend more time with my family.\n3. My morning [blank:routine] starts with a cup of coffee."
  }
}
```

---

### Block 6 | FILL_BLANK — Collocation test: on/at + weekday/weekend

> Cursor: Điền giới từ đúng cho weekday và weekend.

```json
{
  "type": "FILL_BLANK",
  "title": "Fill: Preposition + weekday/weekend",
  "order": 6,
  "data": {
    "text": "1. I study English [blank:on] weekdays after dinner.\n2. [blank:At] the weekend, I try to relax and not open my laptop.\n3. She usually works [blank:on] weekdays from 9 to 6.\n4. [blank:At] the weekend, we have dinner together as a family."
  }
}
```

---

### Block 7 | SENTENCE_ORDERING — Build sentence with "weekday"

> Cursor: Sắp xếp thành câu với weekday + usually.

```json
{
  "type": "SENTENCE_ORDERING",
  "title": "Sắp xếp câu: weekday",
  "order": 7,
  "data": {
    "correctSentence": "I usually wake up at 6:30 on weekdays .",
    "explanation": "'Usually' đứng sau subject (I), trước main verb (wake up). Giới từ 'on' đi trước weekdays."
  }
}
```

---

### Block 8 | SENTENCE_ORDERING — Build sentence with "routine"

> Cursor: Sắp xếp câu mô tả morning routine.

```json
{
  "type": "SENTENCE_ORDERING",
  "title": "Sắp xếp câu: morning routine",
  "order": 8,
  "data": {
    "correctSentence": "My morning routine is simple : coffee , a short walk , then work .",
    "explanation": "Structure: My + [noun phrase] + is + [adjective] + colon + list. 'Morning routine' là noun phrase — morning là adjective modifier."
  }
}
```

---

### Block 9 | ERROR_IDENTIFICATION — Sai giới từ weekend

> Cursor: Lỗi "in weekend" thay vì "at the weekend".

```json
{
  "type": "ERROR_IDENTIFICATION",
  "title": "Spot: Sai giới từ với weekend",
  "order": 9,
  "data": {
    "parts": [
      { "id": "p1", "text": "In", "isInteractive": true, "isError": true, "correction": "At the" },
      { "id": "p2", "text": "weekend", "isInteractive": false },
      { "id": "p3", "text": ",", "isInteractive": false },
      { "id": "p4", "text": "I", "isInteractive": false },
      { "id": "p5", "text": "review", "isInteractive": false },
      { "id": "p6", "text": "old", "isInteractive": false },
      { "id": "p7", "text": "vocabulary", "isInteractive": false },
      { "id": "p8", "text": ".", "isInteractive": false }
    ]
  }
}
```

---
---

## 📚 LESSON 5 — Core Vocabulary: schedule · currently · available

> Mục đích: Học sâu 3 từ Must Know tiếp theo — đặc biệt lỗi "available" thiếu "be".
> Blocks: RICH_TEXT ×1, AUDIO_DICTATION ×3, FILL_BLANK ×2, SENTENCE_ORDERING ×1, ERROR_IDENTIFICATION ×2

---

### Block 1 | RICH_TEXT — Vocab Cards: schedule / currently / available

> Cursor: 3 vocab card — nhấn mạnh lỗi "I available" thiếu "am".

```json
{
  "type": "RICH_TEXT",
  "title": "Must Know: schedule · currently · available",
  "order": 1,
  "data": {
    "text": "<div class=\"space-y-4\"><div class=\"p-4 bg-white/5 rounded-2xl border border-white/10\"><div class=\"flex items-start justify-between\"><div><p class=\"text-yellow-300 text-lg font-bold\">schedule</p><p class=\"text-gray-400 text-xs mt-0.5\">noun · Must Know</p></div><span class=\"text-xs bg-primary/20 text-primary px-2 py-1 rounded-full\">full schedule</span></div><p class=\"text-gray-300 text-sm mt-2\">lịch / thời khóa biểu — dùng khi mô tả kế hoạch thời gian</p><p class=\"text-gray-200 text-sm mt-2 italic\">My <strong class=\"text-yellow-300\">schedule</strong> is quite full this month, so I need to plan in advance.</p></div><div class=\"p-4 bg-white/5 rounded-2xl border border-white/10\"><div class=\"flex items-start justify-between\"><div><p class=\"text-yellow-300 text-lg font-bold\">currently</p><p class=\"text-gray-400 text-xs mt-0.5\">adverb · Must Know</p></div><span class=\"text-xs bg-primary/20 text-primary px-2 py-1 rounded-full\">currently + V-ing</span></div><p class=\"text-gray-300 text-sm mt-2\">hiện tại / lúc này — LUÔN đi với am/is/are + V-ing</p><p class=\"text-gray-200 text-sm mt-2 italic\">I am <strong class=\"text-yellow-300\">currently</strong> focusing on speaking and work English.</p><p class=\"text-red-300 text-xs mt-2\">⚠️ Không nói \"I currently work\" → ✅ \"I am currently working\"</p></div><div class=\"p-4 bg-white/5 rounded-2xl border border-white/10\"><div class=\"flex items-start justify-between\"><div><p class=\"text-yellow-300 text-lg font-bold\">available</p><p class=\"text-gray-400 text-xs mt-0.5\">adjective · Must Know</p></div><span class=\"text-xs bg-primary/20 text-primary px-2 py-1 rounded-full\">be available + time</span></div><p class=\"text-gray-300 text-sm mt-2\">rảnh / sẵn có — LUÔN có động từ to be phía trước</p><p class=\"text-gray-200 text-sm mt-2 italic\">Are you <strong class=\"text-yellow-300\">available</strong> on Thursday afternoon?</p><p class=\"text-red-300 text-xs mt-2\">⚠️ Đừng bỏ \"be\": ❌ \"I available\" → ✅ \"I am available\"</p></div></div>"
  }
}
```

---

### Block 2 | AUDIO_DICTATION — "My schedule is quite full this month..."

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: schedule example",
  "order": 2,
  "data": {
    "correctText": "My schedule is quite full this month , so I need to plan in advance .",
    "ttsText": "My schedule is quite full this month, so I need to plan in advance."
  }
}
```

---

### Block 3 | AUDIO_DICTATION — "I am currently focusing..."

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: currently example",
  "order": 3,
  "data": {
    "correctText": "I am currently focusing on speaking and work English .",
    "ttsText": "I am currently focusing on speaking and work English."
  }
}
```

---

### Block 4 | AUDIO_DICTATION — "Are you available on Thursday afternoon?"

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: available example",
  "order": 4,
  "data": {
    "correctText": "Are you available on Thursday afternoon ?",
    "ttsText": "Are you available on Thursday afternoon?"
  }
}
```

---

### Block 5 | FILL_BLANK — schedule / currently / available trong câu

```json
{
  "type": "FILL_BLANK",
  "title": "Fill: schedule / currently / available",
  "order": 5,
  "data": {
    "text": "1. My [blank:schedule] is full on Tuesday, so I can only join after 4 p.m.\n2. I am [blank:currently] reviewing old vocabulary before learning new words.\n3. Are you [blank:available] tomorrow morning?\n4. She is [blank:currently] working on the report for the client.\n5. His [blank:schedule] is packed, but he said he's free after 6."
  }
}
```

---

### Block 6 | FILL_BLANK — currently + đúng dạng động từ

> Cursor: Điền am/is/are + V-ing sau currently.

```json
{
  "type": "FILL_BLANK",
  "title": "Fill: currently + correct verb form",
  "order": 6,
  "data": {
    "text": "1. I [blank:am currently finishing] the report. (finish)\n2. She [blank:is currently updating] the schedule. (update)\n3. We [blank:are currently waiting] for the client's reply. (wait)\n4. He [blank:is currently trying] to improve his English. (try)"
  }
}
```

---

### Block 7 | SENTENCE_ORDERING — "Are you available on Thursday?"

```json
{
  "type": "SENTENCE_ORDERING",
  "title": "Sắp xếp câu: available",
  "order": 7,
  "data": {
    "correctSentence": "Are you available on Thursday afternoon ?",
    "explanation": "Câu hỏi Yes/No: Are + you + adjective (available) + prep (on) + time. Không bỏ 'are'."
  }
}
```

---

### Block 8 | ERROR_IDENTIFICATION — "I available on Thursday"

> Cursor: Lỗi thiếu "am" trước available — lỗi phổ biến nhất với từ này.

```json
{
  "type": "ERROR_IDENTIFICATION",
  "title": "Spot: Thiếu 'am' trước available",
  "order": 8,
  "data": {
    "parts": [
      { "id": "p1", "text": "I", "isInteractive": false },
      { "id": "p2", "text": "available", "isInteractive": true, "isError": true, "correction": "am available" },
      { "id": "p3", "text": "on", "isInteractive": false },
      { "id": "p4", "text": "Thursday", "isInteractive": false },
      { "id": "p5", "text": "afternoon", "isInteractive": false },
      { "id": "p6", "text": ".", "isInteractive": false }
    ]
  }
}
```

---

### Block 9 | ERROR_IDENTIFICATION — "I currently work at home"

> Cursor: Lỗi dùng currently với present simple thay vì continuous.

```json
{
  "type": "ERROR_IDENTIFICATION",
  "title": "Spot: currently + sai dạng động từ",
  "order": 9,
  "data": {
    "parts": [
      { "id": "p1", "text": "I", "isInteractive": false },
      { "id": "p2", "text": "currently", "isInteractive": true, "isError": true, "correction": "am currently" },
      { "id": "p3", "text": "work", "isInteractive": true, "isError": true, "correction": "working" },
      { "id": "p4", "text": "from", "isInteractive": false },
      { "id": "p5", "text": "home", "isInteractive": false },
      { "id": "p6", "text": ".", "isInteractive": false }
    ]
  }
}
```

---
---

## 📚 LESSON 6 — Core Vocabulary: appointment · deadline · in advance · usually

> Mục đích: Học 4 từ Useful cuối cùng của bảng Core Vocabulary.
> Blocks: RICH_TEXT ×1, AUDIO_DICTATION ×4, FILL_BLANK ×2, SENTENCE_ORDERING ×2, ERROR_IDENTIFICATION ×1

---

### Block 1 | RICH_TEXT — Vocab Cards: appointment / deadline / in advance / usually

```json
{
  "type": "RICH_TEXT",
  "title": "Useful: appointment · deadline · in advance · usually",
  "order": 1,
  "data": {
    "text": "<div class=\"space-y-3\"><div class=\"p-4 bg-white/5 rounded-2xl border border-white/10\"><div class=\"flex items-start justify-between\"><div><p class=\"text-yellow-300 text-lg font-bold\">appointment</p><p class=\"text-gray-400 text-xs mt-0.5\">noun · Useful</p></div><span class=\"text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full\">have an appointment</span></div><p class=\"text-gray-300 text-sm mt-2\">cuộc hẹn — thường là hẹn chính thức (bác sĩ, dentist, meeting)</p><p class=\"text-gray-200 text-sm mt-2 italic\">I have a dentist <strong class=\"text-yellow-300\">appointment</strong> at 9 a.m. tomorrow.</p><p class=\"text-red-300 text-xs mt-2\">⚠️ Phải có mạo từ: \"have <strong>an</strong> appointment\" — không bỏ \"an\"</p></div><div class=\"p-4 bg-white/5 rounded-2xl border border-white/10\"><div class=\"flex items-start justify-between\"><div><p class=\"text-yellow-300 text-lg font-bold\">deadline</p><p class=\"text-gray-400 text-xs mt-0.5\">noun · Useful</p></div><span class=\"text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full\">meet a deadline</span></div><p class=\"text-gray-300 text-sm mt-2\">hạn chót — ngày cuối cùng phải nộp/xong</p><p class=\"text-gray-200 text-sm mt-2 italic\">The <strong class=\"text-yellow-300\">deadline</strong> is next Friday, so I cannot leave it too late.</p><p class=\"text-red-300 text-xs mt-2\">⚠️ Dùng: meet a deadline / miss a deadline — tránh \"do the deadline\"</p></div><div class=\"p-4 bg-white/5 rounded-2xl border border-white/10\"><div class=\"flex items-start justify-between\"><div><p class=\"text-yellow-300 text-lg font-bold\">in advance</p><p class=\"text-gray-400 text-xs mt-0.5\">phrase · Useful</p></div><span class=\"text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full\">tell me in advance</span></div><p class=\"text-gray-300 text-sm mt-2\">trước / báo trước — luôn đứng cuối câu hoặc sau động từ</p><p class=\"text-gray-200 text-sm mt-2 italic\">Please let me know <strong class=\"text-yellow-300\">in advance</strong> if the plan changes.</p></div><div class=\"p-4 bg-white/5 rounded-2xl border border-white/10\"><div class=\"flex items-start justify-between\"><div><p class=\"text-yellow-300 text-lg font-bold\">usually</p><p class=\"text-gray-400 text-xs mt-0.5\">adverb · Useful</p></div><span class=\"text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full\">usually + V</span></div><p class=\"text-gray-300 text-sm mt-2\">thường xuyên — adverb of frequency, đứng sau subject</p><p class=\"text-gray-200 text-sm mt-2 italic\">I <strong class=\"text-yellow-300\">usually</strong> do vocabulary review before going to bed.</p><p class=\"text-red-300 text-xs mt-2\">⚠️ Không nói \"I am usually study\" → ✅ \"I usually study\"</p></div></div>"
  }
}
```

---

### Block 2 | AUDIO_DICTATION — appointment example

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: appointment",
  "order": 2,
  "data": {
    "correctText": "I have a dentist appointment at 9 a.m. tomorrow .",
    "ttsText": "I have a dentist appointment at 9 a.m. tomorrow."
  }
}
```

---

### Block 3 | AUDIO_DICTATION — deadline example

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: deadline",
  "order": 3,
  "data": {
    "correctText": "The deadline is next Friday , so I cannot leave it too late .",
    "ttsText": "The deadline is next Friday, so I cannot leave it too late."
  }
}
```

---

### Block 4 | AUDIO_DICTATION — in advance example

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: in advance",
  "order": 4,
  "data": {
    "correctText": "Please let me know in advance if the plan changes .",
    "ttsText": "Please let me know in advance if the plan changes."
  }
}
```

---

### Block 5 | AUDIO_DICTATION — usually example

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: usually",
  "order": 5,
  "data": {
    "correctText": "I usually do vocabulary review before going to bed .",
    "ttsText": "I usually do vocabulary review before going to bed."
  }
}
```

---

### Block 6 | FILL_BLANK — appointment / deadline / in advance / usually

```json
{
  "type": "FILL_BLANK",
  "title": "Fill: appointment / deadline / in advance / usually",
  "order": 6,
  "data": {
    "text": "1. I have a dentist [blank:appointment] at 9 a.m. tomorrow.\n2. The [blank:deadline] is on Friday — we need to start now.\n3. Please text me [blank:in advance] if the plan changes.\n4. I [blank:usually] go to bed before 11 p.m. on weekdays.\n5. She [blank:usually] checks her schedule first thing in the morning."
  }
}
```

---

### Block 7 | FILL_BLANK — meet/miss a deadline + have an appointment

> Cursor: Collocations đặc biệt — meet/miss/have an.

```json
{
  "type": "FILL_BLANK",
  "title": "Fill: Collocations — meet/have/tell",
  "order": 7,
  "data": {
    "text": "1. We need to [blank:meet] the deadline — no delays allowed.\n2. I can't make it — I have [blank:an] appointment at 3 p.m.\n3. Please [blank:tell] me in advance if you can't come.\n4. She missed the [blank:deadline] and had to apologise to the client."
  }
}
```

---

### Block 8 | SENTENCE_ORDERING — "I have an appointment at 2 p.m."

```json
{
  "type": "SENTENCE_ORDERING",
  "title": "Sắp xếp: appointment sentence",
  "order": 8,
  "data": {
    "correctSentence": "I have an appointment at 2 p.m. .",
    "explanation": "have an appointment + at + time. Mạo từ 'an' trước appointment là bắt buộc. Giới từ 'at' trước giờ cụ thể."
  }
}
```

---

### Block 9 | SENTENCE_ORDERING — "Please tell me in advance about the change"

```json
{
  "type": "SENTENCE_ORDERING",
  "title": "Sắp xếp: in advance sentence",
  "order": 9,
  "data": {
    "correctSentence": "Please tell me about the change in advance .",
    "explanation": "'In advance' là cụm cố định, thường đứng cuối câu. Structure: Please + verb + object + in advance."
  }
}
```

---

### Block 10 | ERROR_IDENTIFICATION — "I am usually studying" (sai thì)

```json
{
  "type": "ERROR_IDENTIFICATION",
  "title": "Spot: usually + sai thì",
  "order": 10,
  "data": {
    "parts": [
      { "id": "p1", "text": "I", "isInteractive": false },
      { "id": "p2", "text": "am", "isInteractive": true, "isError": true, "correction": "" },
      { "id": "p3", "text": "usually", "isInteractive": false },
      { "id": "p4", "text": "studying", "isInteractive": true, "isError": true, "correction": "study" },
      { "id": "p5", "text": "English", "isInteractive": false },
      { "id": "p6", "text": "before", "isInteractive": false },
      { "id": "p7", "text": "bed", "isInteractive": false },
      { "id": "p8", "text": ".", "isInteractive": false }
    ]
  }
}
```

---
---

## 📚 LESSON 7 — Vocabulary Review: Tất cả 10 từ

> Mục đích: Ôn và củng cố toàn bộ 10 từ core vocabulary qua matching + categorization.
> Blocks: MATCHING_PAIRS ×3, CATEGORIZATION ×1, FILL_BLANK ×1

---

### Block 1 | MATCHING_PAIRS — 10 từ → nghĩa tiếng Việt

> Cursor: Full 10-pair match.

```json
{
  "type": "MATCHING_PAIRS",
  "title": "Match 10 từ → Nghĩa",
  "order": 1,
  "data": {
    "pairs": [
      { "id": "1", "left": "weekday", "right": "ngày trong tuần (T2–T6)" },
      { "id": "2", "left": "weekend", "right": "cuối tuần" },
      { "id": "3", "left": "routine", "right": "thói quen / nếp sinh hoạt" },
      { "id": "4", "left": "schedule", "right": "lịch / thời khóa biểu" },
      { "id": "5", "left": "currently", "right": "hiện tại / lúc này" },
      { "id": "6", "left": "available", "right": "rảnh / sẵn sàng" },
      { "id": "7", "left": "appointment", "right": "cuộc hẹn (chính thức)" },
      { "id": "8", "left": "deadline", "right": "hạn chót" },
      { "id": "9", "left": "in advance", "right": "trước / báo trước" },
      { "id": "10", "left": "usually", "right": "thường xuyên" }
    ]
  }
}
```

---

### Block 2 | MATCHING_PAIRS — 10 từ → Collocation đúng

> Cursor: Match từ với collocation — bước nâng cao.

```json
{
  "type": "MATCHING_PAIRS",
  "title": "Match: Từ → Collocation đúng",
  "order": 2,
  "data": {
    "pairs": [
      { "id": "1", "left": "on ___", "right": "weekdays / Monday" },
      { "id": "2", "left": "at the ___", "right": "weekend" },
      { "id": "3", "left": "morning ___", "right": "routine" },
      { "id": "4", "left": "full ___", "right": "schedule" },
      { "id": "5", "left": "___ + am/is/are + V-ing", "right": "currently" },
      { "id": "6", "left": "be ___ + time", "right": "available" },
      { "id": "7", "left": "have an ___", "right": "appointment" },
      { "id": "8", "left": "meet a ___", "right": "deadline" },
      { "id": "9", "left": "tell me ___ ___", "right": "in advance" },
      { "id": "10", "left": "___ + V (no -ing)", "right": "usually" }
    ]
  }
}
```

---

### Block 3 | MATCHING_PAIRS — Bài 1 Practice Set: 6 từ → nghĩa (đúng format giáo trình)

> Cursor: Đây là "Bài 1. Match nhanh" từ giáo trình — 6 cặp.

```json
{
  "type": "MATCHING_PAIRS",
  "title": "Bài 1 — Match nhanh (Practice Set)",
  "order": 3,
  "data": {
    "pairs": [
      { "id": "1", "left": "deadline", "right": "hạn chót" },
      { "id": "2", "left": "available", "right": "rảnh / sẵn sàng" },
      { "id": "3", "left": "routine", "right": "thói quen" },
      { "id": "4", "left": "appointment", "right": "cuộc hẹn" },
      { "id": "5", "left": "currently", "right": "hiện tại / lúc này" },
      { "id": "6", "left": "in advance", "right": "trước / báo trước" }
    ]
  }
}
```

---

### Block 4 | CATEGORIZATION — Must Know vs Useful

> Cursor: Phân loại 10 từ vào 2 nhóm priority.

```json
{
  "type": "CATEGORIZATION",
  "title": "Phân loại: Must Know vs Useful",
  "order": 4,
  "data": {
    "categories": [
      { "id": "must", "name": "Must Know" },
      { "id": "useful", "name": "Useful" }
    ],
    "items": [
      { "id": "i1", "text": "weekday", "categoryId": "must" },
      { "id": "i2", "text": "weekend", "categoryId": "must" },
      { "id": "i3", "text": "routine", "categoryId": "must" },
      { "id": "i4", "text": "schedule", "categoryId": "must" },
      { "id": "i5", "text": "currently", "categoryId": "must" },
      { "id": "i6", "text": "available", "categoryId": "must" },
      { "id": "i7", "text": "appointment", "categoryId": "useful" },
      { "id": "i8", "text": "deadline", "categoryId": "useful" },
      { "id": "i9", "text": "in advance", "categoryId": "useful" },
      { "id": "i10", "text": "usually", "categoryId": "useful" }
    ]
  }
}
```

---

### Block 5 | FILL_BLANK — Bài 2 Practice Set (đúng từ giáo trình)

> Cursor: "Bài 2. Điền từ vào chỗ trống" — word bank: schedule/available/usually/weekend/currently.

```json
{
  "type": "FILL_BLANK",
  "title": "Bài 2 — Word Bank (Practice Set)",
  "order": 5,
  "data": {
    "text": "Word bank: schedule / available / usually / weekend / currently\n\n1. My [blank:schedule] is full on Tuesday, so I can only join after 4 p.m.\n2. I [blank:usually] go to bed before 11 p.m. on weekdays.\n3. Are you [blank:available] tomorrow morning?\n4. I am [blank:currently] reviewing old vocabulary before learning new words.\n5. At the [blank:weekend], I spend more time with my family."
  }
}
```

---
---

## 📚 LESSON 8 — Expansion Vocabulary: Days of the Week

> Mục đích: Học 8 từ chỉ ngày + "on" collocation + phân biệt weekday/weekend.
> Blocks: RICH_TEXT ×1, AUDIO_DICTATION ×2, MATCHING_PAIRS ×1, CATEGORIZATION ×1, FILL_BLANK ×1, SENTENCE_ORDERING ×1

---

### Block 1 | RICH_TEXT — Days of the Week Table

> Cursor: Bảng 7 ngày + weekdays/weekend với phiên âm và ví dụ.

```json
{
  "type": "RICH_TEXT",
  "title": "Days of the Week",
  "order": 1,
  "data": {
    "text": "<div class=\"space-y-4\"><p class=\"text-gray-400 text-sm\">Tất cả ngày trong tuần dùng giới từ <strong class=\"text-blue-300\">on</strong> — on Monday, on Tuesday...</p><div class=\"grid grid-cols-2 gap-2\"><div class=\"p-3 bg-blue-500/10 rounded-xl text-center border border-blue-500/20\"><p class=\"text-yellow-300 font-bold\">Monday</p><p class=\"text-gray-400 text-xs\">Thứ Hai</p></div><div class=\"p-3 bg-blue-500/10 rounded-xl text-center border border-blue-500/20\"><p class=\"text-yellow-300 font-bold\">Tuesday</p><p class=\"text-gray-400 text-xs\">Thứ Ba</p></div><div class=\"p-3 bg-blue-500/10 rounded-xl text-center border border-blue-500/20\"><p class=\"text-yellow-300 font-bold\">Wednesday</p><p class=\"text-gray-400 text-xs\">Thứ Tư</p></div><div class=\"p-3 bg-blue-500/10 rounded-xl text-center border border-blue-500/20\"><p class=\"text-yellow-300 font-bold\">Thursday</p><p class=\"text-gray-400 text-xs\">Thứ Năm</p></div><div class=\"p-3 bg-blue-500/10 rounded-xl text-center border border-blue-500/20\"><p class=\"text-yellow-300 font-bold\">Friday</p><p class=\"text-gray-400 text-xs\">Thứ Sáu</p></div><div class=\"p-3 bg-orange-500/10 rounded-xl text-center border border-orange-500/20\"><p class=\"text-yellow-300 font-bold\">Saturday</p><p class=\"text-gray-400 text-xs\">Thứ Bảy</p></div><div class=\"p-3 bg-orange-500/10 rounded-xl text-center border border-orange-500/20\"><p class=\"text-yellow-300 font-bold\">Sunday</p><p class=\"text-gray-400 text-xs\">Chủ Nhật</p></div><div class=\"p-3 bg-white/5 rounded-xl text-center border border-white/10\"><p class=\"text-yellow-300 font-bold\">Weekdays</p><p class=\"text-gray-400 text-xs\">T2–T6 (on weekdays)</p></div></div><p class=\"text-gray-400 text-xs mt-2\">🔵 Xanh = Weekday · 🟠 Cam = Weekend</p></div>"
  }
}
```

---

### Block 2 | AUDIO_DICTATION — Days dictation sentence 1

> Cursor: Câu dùng nhiều ngày trong tuần.

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: Days sentence",
  "order": 2,
  "data": {
    "correctText": "I usually review vocabulary on Monday and Wednesday evenings .",
    "ttsText": "I usually review vocabulary on Monday and Wednesday evenings."
  }
}
```

---

### Block 3 | AUDIO_DICTATION — Days dictation sentence 2

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: Weekend sentence",
  "order": 3,
  "data": {
    "correctText": "On Saturday , I have a gym session , and on Sunday I usually rest .",
    "ttsText": "On Saturday, I have a gym session, and on Sunday I usually rest."
  }
}
```

---

### Block 4 | MATCHING_PAIRS — Booster 1: Days → Nghĩa tiếng Việt

> Cursor: "Booster 1. Match mở rộng" — 8 cặp từ giáo trình.

```json
{
  "type": "MATCHING_PAIRS",
  "title": "Booster 1 — Days Match (8 cặp)",
  "order": 4,
  "data": {
    "pairs": [
      { "id": "1", "left": "Monday", "right": "Thứ Hai" },
      { "id": "2", "left": "Tuesday", "right": "Thứ Ba" },
      { "id": "3", "left": "Wednesday", "right": "Thứ Tư" },
      { "id": "4", "left": "Thursday", "right": "Thứ Năm" },
      { "id": "5", "left": "Friday", "right": "Thứ Sáu" },
      { "id": "6", "left": "Saturday", "right": "Thứ Bảy" },
      { "id": "7", "left": "Sunday", "right": "Chủ Nhật" },
      { "id": "8", "left": "Weekdays", "right": "Các ngày trong tuần" }
    ]
  }
}
```

---

### Block 5 | CATEGORIZATION — Weekday vs Weekend

> Cursor: Kéo thả 7 ngày vào 2 nhóm.

```json
{
  "type": "CATEGORIZATION",
  "title": "Sort: Weekday vs Weekend",
  "order": 5,
  "data": {
    "categories": [
      { "id": "weekday", "name": "Weekday (T2–T6)" },
      { "id": "weekend", "name": "Weekend (T7–CN)" }
    ],
    "items": [
      { "id": "i1", "text": "Monday", "categoryId": "weekday" },
      { "id": "i2", "text": "Tuesday", "categoryId": "weekday" },
      { "id": "i3", "text": "Wednesday", "categoryId": "weekday" },
      { "id": "i4", "text": "Thursday", "categoryId": "weekday" },
      { "id": "i5", "text": "Friday", "categoryId": "weekday" },
      { "id": "i6", "text": "Saturday", "categoryId": "weekend" },
      { "id": "i7", "text": "Sunday", "categoryId": "weekend" }
    ]
  }
}
```

---

### Block 6 | FILL_BLANK — on + day sentences

```json
{
  "type": "FILL_BLANK",
  "title": "Fill: on + day",
  "order": 6,
  "data": {
    "text": "1. I have a team meeting [blank:on Monday] morning.\n2. She has a dentist appointment [blank:on Wednesday] afternoon.\n3. We usually catch up [blank:on Friday] for coffee.\n4. The deadline is [blank:on Thursday], so we need to hurry.\n5. [blank:On Saturday], I usually sleep in and relax."
  }
}
```

---

### Block 7 | SENTENCE_ORDERING — "I usually study English on Sunday evenings" (Bài 3.1)

> Cursor: Đây là câu 1 của "Bài 3. Sắp xếp lại câu" từ giáo trình.

```json
{
  "type": "SENTENCE_ORDERING",
  "title": "Bài 3.1 — Sắp xếp câu: Sunday evenings",
  "order": 7,
  "data": {
    "correctSentence": "I usually study English on Sunday evenings .",
    "explanation": "'Usually' đứng sau I, trước study. 'On Sunday evenings' — dùng on vì nói về buổi tối Chủ Nhật (specific time)."
  }
}
```

---
---

## 📚 LESSON 9 — Expansion Vocabulary: Months of the Year

> Mục đích: Học 12 tháng + "in" collocation.
> Blocks: RICH_TEXT ×1, MATCHING_PAIRS ×2, FILL_BLANK ×2, AUDIO_DICTATION ×1

---

### Block 1 | RICH_TEXT — Months Table

```json
{
  "type": "RICH_TEXT",
  "title": "Months of the Year",
  "order": 1,
  "data": {
    "text": "<div class=\"space-y-3\"><p class=\"text-gray-400 text-sm\">Tất cả tháng trong năm dùng giới từ <strong class=\"text-green-300\">in</strong> — in January, in July...</p><div class=\"grid grid-cols-3 gap-2\"><div class=\"p-2 bg-white/5 rounded-lg text-center border border-white/10\"><p class=\"text-yellow-300 font-bold text-sm\">January</p><p class=\"text-gray-400 text-xs\">Tháng 1</p></div><div class=\"p-2 bg-white/5 rounded-lg text-center border border-white/10\"><p class=\"text-yellow-300 font-bold text-sm\">February</p><p class=\"text-gray-400 text-xs\">Tháng 2</p></div><div class=\"p-2 bg-white/5 rounded-lg text-center border border-white/10\"><p class=\"text-yellow-300 font-bold text-sm\">March</p><p class=\"text-gray-400 text-xs\">Tháng 3</p></div><div class=\"p-2 bg-white/5 rounded-lg text-center border border-white/10\"><p class=\"text-yellow-300 font-bold text-sm\">April</p><p class=\"text-gray-400 text-xs\">Tháng 4</p></div><div class=\"p-2 bg-white/5 rounded-lg text-center border border-white/10\"><p class=\"text-yellow-300 font-bold text-sm\">May</p><p class=\"text-gray-400 text-xs\">Tháng 5</p></div><div class=\"p-2 bg-white/5 rounded-lg text-center border border-white/10\"><p class=\"text-yellow-300 font-bold text-sm\">June</p><p class=\"text-gray-400 text-xs\">Tháng 6</p></div><div class=\"p-2 bg-white/5 rounded-lg text-center border border-white/10\"><p class=\"text-yellow-300 font-bold text-sm\">July</p><p class=\"text-gray-400 text-xs\">Tháng 7</p></div><div class=\"p-2 bg-white/5 rounded-lg text-center border border-white/10\"><p class=\"text-yellow-300 font-bold text-sm\">August</p><p class=\"text-gray-400 text-xs\">Tháng 8</p></div><div class=\"p-2 bg-white/5 rounded-lg text-center border border-white/10\"><p class=\"text-yellow-300 font-bold text-sm\">September</p><p class=\"text-gray-400 text-xs\">Tháng 9</p></div><div class=\"p-2 bg-white/5 rounded-lg text-center border border-white/10\"><p class=\"text-yellow-300 font-bold text-sm\">October</p><p class=\"text-gray-400 text-xs\">Tháng 10</p></div><div class=\"p-2 bg-white/5 rounded-lg text-center border border-white/10\"><p class=\"text-yellow-300 font-bold text-sm\">November</p><p class=\"text-gray-400 text-xs\">Tháng 11</p></div><div class=\"p-2 bg-white/5 rounded-lg text-center border border-white/10\"><p class=\"text-yellow-300 font-bold text-sm\">December</p><p class=\"text-gray-400 text-xs\">Tháng 12</p></div></div></div>"
  }
}
```

---

### Block 2 | MATCHING_PAIRS — Months 1–6

```json
{
  "type": "MATCHING_PAIRS",
  "title": "Match: Months 1–6",
  "order": 2,
  "data": {
    "pairs": [
      { "id": "1", "left": "January", "right": "Tháng Một" },
      { "id": "2", "left": "February", "right": "Tháng Hai" },
      { "id": "3", "left": "March", "right": "Tháng Ba" },
      { "id": "4", "left": "April", "right": "Tháng Tư" },
      { "id": "5", "left": "May", "right": "Tháng Năm" },
      { "id": "6", "left": "June", "right": "Tháng Sáu" }
    ]
  }
}
```

---

### Block 3 | MATCHING_PAIRS — Months 7–12

```json
{
  "type": "MATCHING_PAIRS",
  "title": "Match: Months 7–12",
  "order": 3,
  "data": {
    "pairs": [
      { "id": "1", "left": "July", "right": "Tháng Bảy" },
      { "id": "2", "left": "August", "right": "Tháng Tám" },
      { "id": "3", "left": "September", "right": "Tháng Chín" },
      { "id": "4", "left": "October", "right": "Tháng Mười" },
      { "id": "5", "left": "November", "right": "Tháng Mười Một" },
      { "id": "6", "left": "December", "right": "Tháng Mười Hai" }
    ]
  }
}
```

---

### Block 4 | FILL_BLANK — Booster 2: Dịch sang tiếng Anh (từ giáo trình)

> Cursor: "Booster 2. Quick phrase builder" — 6 items từ giáo trình.

```json
{
  "type": "FILL_BLANK",
  "title": "Booster 2 — Quick Phrase Builder",
  "order": 4,
  "data": {
    "text": "Dịch sang tiếng Anh:\n\n1. Cuối tuần → [blank:weekend]\n2. Tháng Một → [blank:January]\n3. Tháng Hai → [blank:February]\n4. Tháng Ba → [blank:March]\n5. Tháng Tư → [blank:April]\n6. Tháng Năm → [blank:May]"
  }
}
```

---

### Block 5 | FILL_BLANK — in + month sentences

```json
{
  "type": "FILL_BLANK",
  "title": "Fill: in + month",
  "order": 5,
  "data": {
    "text": "1. My English course starts [blank:in January].\n2. We usually have a company trip [blank:in July] or August.\n3. The deadline for the project is [blank:in March].\n4. My birthday is [blank:in October].\n5. She plans to take a gap year [blank:in September]."
  }
}
```

---

### Block 6 | AUDIO_DICTATION — Month sentence

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: month sentence",
  "order": 6,
  "data": {
    "correctText": "My schedule is quite full in January , so I need to plan everything in advance .",
    "ttsText": "My schedule is quite full in January, so I need to plan everything in advance."
  }
}
```

---
---

## 📚 LESSON 10 — Expansion Vocabulary: Advanced Time Phrases

> Mục đích: Học các cụm thời gian nâng cao — three times, full-time, midday, midnight, fortnight, decade...
> Blocks: RICH_TEXT ×1, MATCHING_PAIRS ×1, CATEGORIZATION ×1, FILL_BLANK ×2, AUDIO_DICTATION ×1, WRITING_PROMPT ×1

---

### Block 1 | RICH_TEXT — Advanced Time Phrases

```json
{
  "type": "RICH_TEXT",
  "title": "Advanced Time Phrases",
  "order": 1,
  "data": {
    "text": "<div class=\"space-y-4\"><div class=\"overflow-x-auto rounded-xl border border-white/10\"><table class=\"min-w-full text-sm\"><thead><tr class=\"bg-white/5\"><th class=\"px-3 py-2 text-left text-primary\">Phrase</th><th class=\"px-3 py-2 text-left text-primary\">Nghĩa</th><th class=\"px-3 py-2 text-left text-primary\">Ví dụ</th></tr></thead><tbody class=\"divide-y divide-white/10\"><tr><td class=\"px-3 py-2 text-yellow-300 font-bold\">three times a day</td><td class=\"px-3 py-2 text-gray-300\">ba lần mỗi ngày</td><td class=\"px-3 py-2 text-gray-400 italic\">I check my phone three times a day.</td></tr><tr><td class=\"px-3 py-2 text-yellow-300 font-bold\">three times per week</td><td class=\"px-3 py-2 text-gray-300\">ba lần mỗi tuần</td><td class=\"px-3 py-2 text-gray-400 italic\">I go to the gym three times per week.</td></tr><tr><td class=\"px-3 py-2 text-yellow-300 font-bold\">full-time</td><td class=\"px-3 py-2 text-gray-300\">toàn thời gian</td><td class=\"px-3 py-2 text-gray-400 italic\">She works full-time from Monday to Friday.</td></tr><tr><td class=\"px-3 py-2 text-yellow-300 font-bold\">part-time</td><td class=\"px-3 py-2 text-gray-300\">bán thời gian</td><td class=\"px-3 py-2 text-gray-400 italic\">He studies part-time while working.</td></tr><tr><td class=\"px-3 py-2 text-yellow-300 font-bold\">at midday</td><td class=\"px-3 py-2 text-gray-300\">vào giữa trưa (12:00)</td><td class=\"px-3 py-2 text-gray-400 italic\">We usually have lunch at midday.</td></tr><tr><td class=\"px-3 py-2 text-yellow-300 font-bold\">at midnight</td><td class=\"px-3 py-2 text-gray-300\">vào nửa đêm (00:00)</td><td class=\"px-3 py-2 text-gray-400 italic\">The deadline is at midnight tonight.</td></tr><tr><td class=\"px-3 py-2 text-yellow-300 font-bold\">a fortnight</td><td class=\"px-3 py-2 text-gray-300\">hai tuần</td><td class=\"px-3 py-2 text-gray-400 italic\">I'll be back in a fortnight.</td></tr><tr><td class=\"px-3 py-2 text-yellow-300 font-bold\">a decade</td><td class=\"px-3 py-2 text-gray-300\">thập kỷ (10 năm)</td><td class=\"px-3 py-2 text-gray-400 italic\">Over the last decade, English has become essential.</td></tr><tr><td class=\"px-3 py-2 text-yellow-300 font-bold\">a century</td><td class=\"px-3 py-2 text-gray-300\">thế kỷ (100 năm)</td><td class=\"px-3 py-2 text-gray-400 italic\">The 21st century has changed how we communicate.</td></tr><tr><td class=\"px-3 py-2 text-yellow-300 font-bold\">a gap year</td><td class=\"px-3 py-2 text-gray-300\">một năm nghỉ</td><td class=\"px-3 py-2 text-gray-400 italic\">She took a gap year before starting university.</td></tr><tr><td class=\"px-3 py-2 text-yellow-300 font-bold\">millennium</td><td class=\"px-3 py-2 text-gray-300\">thiên niên kỷ (1000 năm)</td><td class=\"px-3 py-2 text-gray-400 italic\">The new millennium began in the year 2000.</td></tr></tbody></table></div></div>"
  }
}
```

---

### Block 2 | MATCHING_PAIRS — Advanced Time Phrases → Nghĩa

```json
{
  "type": "MATCHING_PAIRS",
  "title": "Match: Advanced Time Phrases",
  "order": 2,
  "data": {
    "pairs": [
      { "id": "1", "left": "a fortnight", "right": "hai tuần" },
      { "id": "2", "left": "a decade", "right": "thập kỷ (10 năm)" },
      { "id": "3", "left": "a century", "right": "thế kỷ (100 năm)" },
      { "id": "4", "left": "a gap year", "right": "một năm nghỉ" },
      { "id": "5", "left": "at midday", "right": "vào giữa trưa" },
      { "id": "6", "left": "at midnight", "right": "vào nửa đêm" },
      { "id": "7", "left": "full-time", "right": "toàn thời gian" },
      { "id": "8", "left": "part-time", "right": "bán thời gian" }
    ]
  }
}
```

---

### Block 3 | CATEGORIZATION — at/in + time phrases

> Cursor: Phân loại cụm thời gian theo giới từ.

```json
{
  "type": "CATEGORIZATION",
  "title": "Sort: at / in + time phrase",
  "order": 3,
  "data": {
    "categories": [
      { "id": "at", "name": "AT" },
      { "id": "in", "name": "IN" },
      { "id": "no_prep", "name": "Không cần giới từ" }
    ],
    "items": [
      { "id": "i1", "text": "midday", "categoryId": "at" },
      { "id": "i2", "text": "midnight", "categoryId": "at" },
      { "id": "i3", "text": "January", "categoryId": "in" },
      { "id": "i4", "text": "a fortnight", "categoryId": "in" },
      { "id": "i5", "text": "the morning", "categoryId": "in" },
      { "id": "i6", "text": "2025", "categoryId": "in" },
      { "id": "i7", "text": "full-time", "categoryId": "no_prep" },
      { "id": "i8", "text": "part-time", "categoryId": "no_prep" },
      { "id": "i9", "text": "three times a week", "categoryId": "no_prep" }
    ]
  }
}
```

---

### Block 4 | FILL_BLANK — Advanced phrases in context

```json
{
  "type": "FILL_BLANK",
  "title": "Fill: Advanced Time Phrases in Context",
  "order": 4,
  "data": {
    "text": "1. I review vocabulary [blank:three times per week] — Monday, Wednesday, and Friday.\n2. She works [blank:full-time] at a tech company from 9 to 6.\n3. I'll be back in [blank:a fortnight] — see you on the 15th.\n4. The submission deadline is [blank:at midnight] on Sunday.\n5. Over [blank:the last decade], English has become a key skill in most jobs.\n6. He took [blank:a gap year] to travel before starting his career."
  }
}
```

---

### Block 5 | FILL_BLANK — Booster 2 extended (all 6 items)

> Cursor: Phần 2 của Booster 2 — tiếp tục từ tháng 7–12 + advanced.

```json
{
  "type": "FILL_BLANK",
  "title": "Booster 2 Extended — Months & Phrases",
  "order": 5,
  "data": {
    "text": "Dịch sang tiếng Anh:\n\n7. Tháng Sáu → [blank:June]\n8. Tháng Bảy → [blank:July]\n9. Tháng Tám → [blank:August]\n10. Tháng Chín → [blank:September]\n11. Tháng Mười → [blank:October]\n12. Tháng Mười Một → [blank:November]\n13. Tháng Mười Hai → [blank:December]\n14. Giữa trưa → [blank:midday]\n15. Hai tuần → [blank:a fortnight]\n16. Ba lần mỗi tuần → [blank:three times per week]\n17. Toàn thời gian → [blank:full-time]"
  }
}
```

---

### Block 6 | AUDIO_DICTATION — Advanced phrases sentence

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: advanced time phrase",
  "order": 6,
  "data": {
    "correctText": "I study English three times per week , usually at night after work .",
    "ttsText": "I study English three times per week, usually at night after work."
  }
}
```

---

### Block 7 | WRITING_PROMPT — Dùng advanced time phrases

```json
{
  "type": "WRITING_PROMPT",
  "title": "Write: Dùng Advanced Time Phrases",
  "order": 7,
  "data": {
    "text": "Viết 4–5 câu về study routine hoặc work schedule của bạn.\n\n✅ Bắt buộc dùng ít nhất 3 trong số: three times a week / full-time / part-time / at midday / a fortnight / in [month]\n\nGợi ý: Khi nào bạn học tiếng Anh? Bao nhiêu lần/tuần? Có deadline gì trong tháng tới không?"
  }
}
```

---
---

## 📚 LESSON 11 — Natural English & Collocations

> Mục đích: Học 6 câu "Say it like this" + collocation notes — cách người bản ngữ thực sự nói.
> Blocks: RICH_TEXT ×1, AUDIO_DICTATION ×6, GRAMMAR_NOTE ×1, FILL_BLANK ×1, ERROR_IDENTIFICATION ×1

---

### Block 1 | RICH_TEXT — Say It Like This (6 câu)

> Cursor: Hiển thị 6 câu natural English từ "Natural English + Collocation Box" trong giáo trình.

```json
{
  "type": "RICH_TEXT",
  "title": "Say It Like This — Nói như người bản ngữ",
  "order": 1,
  "data": {
    "text": "<div class=\"space-y-3\"><p class=\"text-gray-400 text-sm mb-2\">Đây là cách người bản ngữ thực sự nói — không dịch từng chữ. Đọc to từng câu ít nhất 2 lần.</p><div class=\"space-y-2\"><div class=\"p-3 bg-white/5 rounded-xl border-l-2 border-blue-400\"><p class=\"text-gray-200 text-sm\"><span class=\"text-blue-400 mr-2\">01</span>My weekdays are quite busy, but I still try to study English for <strong class=\"text-yellow-300\">30 minutes a day</strong>.</p></div><div class=\"p-3 bg-white/5 rounded-xl border-l-2 border-blue-400\"><p class=\"text-gray-200 text-sm\"><span class=\"text-blue-400 mr-2\">02</span>I usually review old words <strong class=\"text-yellow-300\">at night</strong> because that time is more convenient for me.</p></div><div class=\"p-3 bg-white/5 rounded-xl border-l-2 border-blue-400\"><p class=\"text-gray-200 text-sm\"><span class=\"text-blue-400 mr-2\">03</span>I am <strong class=\"text-yellow-300\">currently trying</strong> to build a better routine instead of studying randomly.</p></div><div class=\"p-3 bg-white/5 rounded-xl border-l-2 border-orange-400\"><p class=\"text-gray-200 text-sm\"><span class=\"text-orange-400 mr-2\">04</span>Let's <strong class=\"text-yellow-300\">lock in a time</strong> for tomorrow.</p></div><div class=\"p-3 bg-white/5 rounded-xl border-l-2 border-orange-400\"><p class=\"text-gray-200 text-sm\"><span class=\"text-orange-400 mr-2\">05</span>I'm a bit <strong class=\"text-yellow-300\">tied up</strong> this morning.</p></div><div class=\"p-3 bg-white/5 rounded-xl border-l-2 border-orange-400\"><p class=\"text-gray-200 text-sm\"><span class=\"text-orange-400 mr-2\">06</span>Can we <strong class=\"text-yellow-300\">move this to</strong> tomorrow afternoon?</p></div></div><p class=\"text-gray-500 text-xs mt-2\">🔵 Xanh = Life lane · 🟠 Cam = Work lane</p></div>"
  }
}
```

---

### Block 2 | AUDIO_DICTATION — Câu 1

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: Natural sentence 1",
  "order": 2,
  "data": {
    "correctText": "My weekdays are quite busy , but I still try to study English for 30 minutes a day .",
    "ttsText": "My weekdays are quite busy, but I still try to study English for 30 minutes a day."
  }
}
```

---

### Block 3 | AUDIO_DICTATION — Câu 2

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: Natural sentence 2",
  "order": 3,
  "data": {
    "correctText": "I usually review old words at night because that time is more convenient for me .",
    "ttsText": "I usually review old words at night because that time is more convenient for me."
  }
}
```

---

### Block 4 | AUDIO_DICTATION — Câu 3

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: Natural sentence 3",
  "order": 4,
  "data": {
    "correctText": "I am currently trying to build a better routine instead of studying randomly .",
    "ttsText": "I am currently trying to build a better routine instead of studying randomly."
  }
}
```

---

### Block 5 | AUDIO_DICTATION — Câu 4 (Lock in a time)

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: Natural sentence 4",
  "order": 5,
  "data": {
    "correctText": "Let's lock in a time for tomorrow .",
    "ttsText": "Let's lock in a time for tomorrow."
  }
}
```

---

### Block 6 | AUDIO_DICTATION — Câu 5 (Tied up)

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: Natural sentence 5",
  "order": 6,
  "data": {
    "correctText": "I'm a bit tied up this morning .",
    "ttsText": "I'm a bit tied up this morning."
  }
}
```

---

### Block 7 | AUDIO_DICTATION — Câu 6 (Move this to)

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: Natural sentence 6",
  "order": 7,
  "data": {
    "correctText": "Can we move this to tomorrow afternoon ?",
    "ttsText": "Can we move this to tomorrow afternoon?"
  }
}
```

---

### Block 8 | GRAMMAR_NOTE — Collocation rules

> Cursor: Tổng hợp collocation từ "Natural English + Collocation Box" trong giáo trình.

```json
{
  "type": "GRAMMAR_NOTE",
  "title": "Collocation Notes — Ghi nhớ cụm đúng",
  "order": 8,
  "data": {
    "text": "<div class=\"space-y-3\"><div class=\"p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl\"><p class=\"text-blue-300 font-bold mb-2\">✅ Dùng đúng như này</p><ul class=\"space-y-1 text-sm text-gray-300\"><li>• <strong class=\"text-yellow-300\">be tied up</strong> → tôi đang bận (tự nhiên hơn \"I'm busy\")</li><li>• <strong class=\"text-yellow-300\">lock in a time</strong> → chốt lịch (= confirm a meeting time)</li><li>• <strong class=\"text-yellow-300\">move [something] to</strong> → dời lịch sang (move the meeting to 3 p.m.)</li><li>• <strong class=\"text-yellow-300\">at night</strong> → vào buổi tối (không phải \"in night\")</li><li>• <strong class=\"text-yellow-300\">30 minutes a day</strong> → 30 phút mỗi ngày (không phải \"per a day\")</li></ul></div><div class=\"p-4 bg-red-500/10 border border-red-500/20 rounded-xl\"><p class=\"text-red-300 font-bold mb-2\">⚠️ Tránh dịch word-by-word</p><ul class=\"space-y-1 text-sm text-gray-300\"><li>❌ \"I am busy\" → ✅ \"I'm a bit tied up\" (nghe tự nhiên hơn)</li><li>❌ \"change the schedule to\" → ✅ \"move this to\" (work English)</li><li>❌ \"in night\" → ✅ \"at night\"</li></ul></div></div>"
  }
}
```

---

### Block 9 | FILL_BLANK — Natural phrases in context

```json
{
  "type": "FILL_BLANK",
  "title": "Fill: Natural English phrases",
  "order": 9,
  "data": {
    "text": "1. I'm a bit [blank:tied up] this morning — can we talk after lunch?\n2. Let's [blank:lock in] a time for the weekly check-in.\n3. Can we [blank:move this to] Thursday instead?\n4. I usually review vocabulary [blank:at night] before I sleep.\n5. I try to study English for [blank:30 minutes a day], even on busy weekdays."
  }
}
```

---

### Block 10 | ERROR_IDENTIFICATION — "I'm busy this morning"

> Cursor: Lỗi dùng "busy" thay vì cụm tự nhiên hơn "tied up".

```json
{
  "type": "ERROR_IDENTIFICATION",
  "title": "Improve: Nói tự nhiên hơn",
  "order": 10,
  "data": {
    "parts": [
      { "id": "p1", "text": "I'm", "isInteractive": false },
      { "id": "p2", "text": "very busy", "isInteractive": true, "isError": true, "correction": "a bit tied up" },
      { "id": "p3", "text": "this", "isInteractive": false },
      { "id": "p4", "text": "morning", "isInteractive": false },
      { "id": "p5", "text": "—", "isInteractive": false },
      { "id": "p6", "text": "can", "isInteractive": false },
      { "id": "p7", "text": "we", "isInteractive": false },
      { "id": "p8", "text": "change the schedule to", "isInteractive": true, "isError": true, "correction": "move this to" },
      { "id": "p9", "text": "3 p.m.?", "isInteractive": false }
    ]
  }
}
```

---
---

## 📚 LESSON 12 — Grammar: Present Simple cho Routine

> Mục đích: Hiểu và dùng được Present Simple cho thói quen, lịch cố định.
> Blocks: GRAMMAR_NOTE ×1, AUDIO_DICTATION ×5, FILL_BLANK ×2, SENTENCE_ORDERING ×1, ERROR_IDENTIFICATION ×1

---

### Block 1 | GRAMMAR_NOTE — Present Simple: Theory + Formula

```json
{
  "type": "GRAMMAR_NOTE",
  "title": "Present Simple — Thói quen & Sự thật",
  "order": 1,
  "data": {
    "text": "<div class=\"space-y-4\"><div class=\"p-4 bg-primary/10 border border-primary/20 rounded-xl\"><p class=\"text-primary font-bold mb-2\">📌 Present Simple</p><p class=\"text-sm text-gray-200\">Dùng khi nói về: thói quen lặp lại, lịch cố định, sự thật không đổi.</p><p class=\"text-blue-300 font-mono text-sm mt-2\">Formula: Subject + V (base form) | he/she/it → +s/es</p></div><div class=\"p-3 bg-white/5 rounded-xl\"><p class=\"text-gray-400 text-xs font-bold mb-2\">⏰ Signal words — những từ báo hiệu Present Simple:</p><div class=\"flex flex-wrap gap-2\"><span class=\"text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full\">usually</span><span class=\"text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full\">every day</span><span class=\"text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full\">on weekdays</span><span class=\"text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full\">always</span><span class=\"text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full\">often</span><span class=\"text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full\">sometimes</span><span class=\"text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full\">never</span></div></div><div class=\"p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl text-yellow-200 text-sm\">⚠️ <strong>Lỗi phổ biến nhất của người Việt:</strong><br/>❌ \"I am usually study\" — Sai! 'usually' đi với Present Simple, không phải Continuous.<br/>✅ \"I usually study\"</div></div>"
  }
}
```

---

### Block 2 | AUDIO_DICTATION — Life example 1: "I usually wake up..."

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: PS Life example 1",
  "order": 2,
  "data": {
    "correctText": "I usually wake up at 6:30 on weekdays .",
    "ttsText": "I usually wake up at 6:30 on weekdays."
  }
}
```

---

### Block 3 | AUDIO_DICTATION — Life example 2: "We have dinner at home..."

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: PS Life example 2",
  "order": 3,
  "data": {
    "correctText": "We have dinner at home on Sunday evenings .",
    "ttsText": "We have dinner at home on Sunday evenings."
  }
}
```

---

### Block 4 | AUDIO_DICTATION — Work example 1: "The deadline is on Friday..."

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: PS Work example",
  "order": 4,
  "data": {
    "correctText": "The deadline is on Friday , so we need to start now .",
    "ttsText": "The deadline is on Friday, so we need to start now."
  }
}
```

---

### Block 5 | FILL_BLANK — Present Simple: điền đúng dạng động từ

```json
{
  "type": "FILL_BLANK",
  "title": "Fill: Present Simple — đúng dạng động từ",
  "order": 5,
  "data": {
    "text": "1. I usually [blank:wake] up at 6:30 on weekdays.\n2. She always [blank:checks] her schedule on Monday morning.\n3. We [blank:have] dinner at home on Sunday evenings.\n4. He usually [blank:reviews] vocabulary before going to bed.\n5. The deadline [blank:is] on Friday — don't miss it."
  }
}
```

---

### Block 6 | FILL_BLANK — Sentence transformation: add "usually"

> Cursor: Rung 4a từ Practice Ladder — biến đổi câu thêm "usually".

```json
{
  "type": "FILL_BLANK",
  "title": "Transformation: Thêm 'usually' vào câu",
  "order": 6,
  "data": {
    "text": "Viết lại câu với 'usually':\n\n1. I study English after dinner. → I [blank:usually study] English after dinner.\n2. She checks her email in the morning. → She [blank:usually checks] her email in the morning.\n3. We have a team meeting on Monday. → We [blank:usually have] a team meeting on Monday."
  }
}
```

---

### Block 7 | SENTENCE_ORDERING — Bài 3.3: "Are you available on Thursday?"

> Cursor: Câu 3 từ "Bài 3. Sắp xếp lại câu" trong giáo trình.

```json
{
  "type": "SENTENCE_ORDERING",
  "title": "Bài 3.3 — Sắp xếp câu hỏi Present Simple",
  "order": 7,
  "data": {
    "correctSentence": "Are you available on Thursday ?",
    "explanation": "Yes/No question: Are + subject + adjective + time. 'On' trước ngày trong tuần."
  }
}
```

---

### Block 8 | ERROR_IDENTIFICATION — "I am usually go to bed..."

```json
{
  "type": "ERROR_IDENTIFICATION",
  "title": "Spot: Sai thì với usually",
  "order": 8,
  "data": {
    "parts": [
      { "id": "p1", "text": "I", "isInteractive": false },
      { "id": "p2", "text": "am", "isInteractive": true, "isError": true, "correction": "" },
      { "id": "p3", "text": "usually", "isInteractive": false },
      { "id": "p4", "text": "go", "isInteractive": false },
      { "id": "p5", "text": "to", "isInteractive": false },
      { "id": "p6", "text": "bed", "isInteractive": false },
      { "id": "p7", "text": "before", "isInteractive": false },
      { "id": "p8", "text": "11", "isInteractive": false },
      { "id": "p9", "text": "p.m.", "isInteractive": false },
      { "id": "p10", "text": ".", "isInteractive": false }
    ]
  }
}
```

---
---

## 📚 LESSON 13 — Grammar: Present Continuous cho "Đang diễn ra"

> Mục đích: Phân biệt Present Simple (routine) vs Present Continuous (now/arranged).
> Blocks: GRAMMAR_NOTE ×1, AUDIO_DICTATION ×3, CATEGORIZATION ×1, FILL_BLANK ×2, SENTENCE_ORDERING ×1, ERROR_IDENTIFICATION ×1, WRITING_PROMPT ×1

---

### Block 1 | GRAMMAR_NOTE — Present Continuous: Theory + Formula

```json
{
  "type": "GRAMMAR_NOTE",
  "title": "Present Continuous — Đang diễn ra & Kế hoạch gần",
  "order": 1,
  "data": {
    "text": "<div class=\"space-y-4\"><div class=\"p-4 bg-primary/10 border border-primary/20 rounded-xl\"><p class=\"text-primary font-bold mb-2\">📌 Present Continuous</p><p class=\"text-sm text-gray-200\">Dùng khi: (1) việc đang xảy ra lúc nói, (2) kế hoạch đã xác nhận trong tương lai gần.</p><p class=\"text-blue-300 font-mono text-sm mt-2\">Formula: Subject + am/is/are + V-ing</p></div><div class=\"p-3 bg-white/5 rounded-xl\"><p class=\"text-gray-400 text-xs font-bold mb-2\">⏰ Signal words:</p><div class=\"flex flex-wrap gap-2\"><span class=\"text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full\">currently</span><span class=\"text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full\">right now</span><span class=\"text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full\">this week</span><span class=\"text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full\">at the moment</span><span class=\"text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded-full\">today</span></div></div><div class=\"grid grid-cols-1 gap-3\"><div class=\"p-3 bg-white/5 rounded-xl text-sm\"><p class=\"text-green-300 font-bold mb-2\">Life examples:</p><p class=\"text-gray-300\">• I'm <strong>currently trying</strong> to build a better morning routine.</p></div><div class=\"p-3 bg-white/5 rounded-xl text-sm\"><p class=\"text-orange-300 font-bold mb-2\">Work examples:</p><p class=\"text-gray-300\">• I'm <strong>currently updating</strong> the weekly schedule for the team.</p><p class=\"text-gray-300\">• I'm <strong>currently finishing</strong> the report.</p></div></div><div class=\"p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl text-blue-200 text-sm\">💡 <strong>currently</strong> luôn đi với am/is/are + V-ing. Không bao giờ nói \"I currently work\" hay \"She currently studies\".</div></div>"
  }
}
```

---

### Block 2 | AUDIO_DICTATION — "I'm currently trying to build..."

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: PC Life example",
  "order": 2,
  "data": {
    "correctText": "I'm currently trying to build a better morning routine .",
    "ttsText": "I'm currently trying to build a better morning routine."
  }
}
```

---

### Block 3 | AUDIO_DICTATION — "I'm currently updating the weekly schedule..."

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: PC Work example 1",
  "order": 3,
  "data": {
    "correctText": "I'm currently updating the weekly schedule for the team .",
    "ttsText": "I'm currently updating the weekly schedule for the team."
  }
}
```

---

### Block 4 | AUDIO_DICTATION — "I'm currently finishing the report..."

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: PC Work example 2",
  "order": 4,
  "data": {
    "correctText": "I'm currently finishing the report , so I need to move our check-in to 3 p.m. today .",
    "ttsText": "I'm currently finishing the report, so I need to move our check-in to 3 p.m. today."
  }
}
```

---

### Block 5 | CATEGORIZATION — Present Simple vs Present Continuous

> Cursor: Phân loại 8 câu vào đúng thì — nhận ra signal words.

```json
{
  "type": "CATEGORIZATION",
  "title": "Sort: Present Simple vs Present Continuous",
  "order": 5,
  "data": {
    "categories": [
      { "id": "simple", "name": "Present Simple (routine)" },
      { "id": "continuous", "name": "Present Continuous (now/arranged)" }
    ],
    "items": [
      { "id": "i1", "text": "I usually review vocab at night.", "categoryId": "simple" },
      { "id": "i2", "text": "I am currently finishing the report.", "categoryId": "continuous" },
      { "id": "i3", "text": "She studies English every weekday.", "categoryId": "simple" },
      { "id": "i4", "text": "We are meeting at 3 p.m. today.", "categoryId": "continuous" },
      { "id": "i5", "text": "He always checks his schedule on Monday.", "categoryId": "simple" },
      { "id": "i6", "text": "I'm currently trying to build a better routine.", "categoryId": "continuous" },
      { "id": "i7", "text": "The deadline is on Friday.", "categoryId": "simple" },
      { "id": "i8", "text": "She is currently updating the plan.", "categoryId": "continuous" }
    ]
  }
}
```

---

### Block 6 | FILL_BLANK — Điền am/is/are + V-ing

```json
{
  "type": "FILL_BLANK",
  "title": "Fill: am/is/are + V-ing",
  "order": 6,
  "data": {
    "text": "1. I [blank:am currently finishing] the report. (finish)\n2. She [blank:is currently updating] the schedule. (update)\n3. We [blank:are currently waiting] for the client's reply. (wait)\n4. He [blank:is currently trying] to improve his presentation skills. (try)\n5. I [blank:am currently building] a new study routine. (build)"
  }
}
```

---

### Block 7 | FILL_BLANK — Transformation: Rung 4b — "We are going to meet"

> Cursor: Rung 4b từ Practice Ladder: "We will meet at 3 p.m." → "We are going to..."

```json
{
  "type": "FILL_BLANK",
  "title": "Transformation: will → are going to",
  "order": 7,
  "data": {
    "text": "Viết lại câu dùng 'going to':\n\n1. We will meet at 3 p.m. tomorrow. → We [blank:are going to meet] at 3 p.m. tomorrow.\n2. She will send the updated schedule after lunch. → She [blank:is going to send] the updated schedule after lunch.\n3. They will check in at 9 a.m. → They [blank:are going to check] in at 9 a.m."
  }
}
```

---

### Block 8 | SENTENCE_ORDERING — "I am currently focusing on speaking"

```json
{
  "type": "SENTENCE_ORDERING",
  "title": "Sắp xếp: Present Continuous sentence",
  "order": 8,
  "data": {
    "correctSentence": "I am currently focusing on speaking and work English .",
    "explanation": "Subject + am + currently + V-ing. 'Currently' đứng sau am/is/are và trước V-ing."
  }
}
```

---

### Block 9 | ERROR_IDENTIFICATION — "I current work from home"

```json
{
  "type": "ERROR_IDENTIFICATION",
  "title": "Spot: currently + sai form",
  "order": 9,
  "data": {
    "parts": [
      { "id": "p1", "text": "I", "isInteractive": false },
      { "id": "p2", "text": "current", "isInteractive": true, "isError": true, "correction": "am currently" },
      { "id": "p3", "text": "work", "isInteractive": true, "isError": true, "correction": "working" },
      { "id": "p4", "text": "from", "isInteractive": false },
      { "id": "p5", "text": "home", "isInteractive": false },
      { "id": "p6", "text": "this", "isInteractive": false },
      { "id": "p7", "text": "week", "isInteractive": false },
      { "id": "p8", "text": ".", "isInteractive": false }
    ]
  }
}
```

---

### Block 10 | WRITING_PROMPT — Viết 3 câu dùng currently

```json
{
  "type": "WRITING_PROMPT",
  "title": "Write: 3 câu với 'currently'",
  "order": 10,
  "data": {
    "text": "Viết 3 câu thật về bản thân, dùng 'currently' trong mỗi câu.\n\nGợi ý: đang học gì? đang làm dự án gì? đang cố thay đổi thói quen gì?\n\n✅ Nhớ: I am currently + V-ing / She is currently + V-ing"
  }
}
```

---
---

## 📚 LESSON 14 — Grammar: Prepositions ON / IN / AT

> Mục đích: Dùng đúng on/in/at với ngày, tháng, năm, giờ và các cụm thời gian.
> Blocks: GRAMMAR_NOTE ×1, AUDIO_DICTATION ×2, CATEGORIZATION ×1, FILL_BLANK ×2, SENTENCE_ORDERING ×2, ERROR_IDENTIFICATION ×2

---

### Block 1 | GRAMMAR_NOTE — ON / IN / AT: Quy tắc đầy đủ

```json
{
  "type": "GRAMMAR_NOTE",
  "title": "Time Prepositions: ON / IN / AT",
  "order": 1,
  "data": {
    "text": "<div class=\"space-y-3\"><div class=\"p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl\"><p class=\"text-blue-300 font-bold mb-2\">🗓️ ON — ngày cụ thể</p><p class=\"text-gray-300 text-sm\"><strong>on Monday</strong> · <strong>on weekdays</strong> · <strong>on Sunday evenings</strong> · <strong>on the weekend</strong> (AmE)<br/>→ Dùng khi nói về ngày trong tuần và buổi gắn với ngày</p></div><div class=\"p-4 bg-green-500/10 border border-green-500/20 rounded-xl\"><p class=\"text-green-300 font-bold mb-2\">📆 IN — khoảng thời gian dài</p><p class=\"text-gray-300 text-sm\"><strong>in January</strong> · <strong>in 2025</strong> · <strong>in the morning</strong> · <strong>in a fortnight</strong> · <strong>at the weekend</strong> (BrE)<br/>→ Dùng cho tháng, năm, mùa, buổi trong ngày (morning/afternoon/evening)</p></div><div class=\"p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl\"><p class=\"text-purple-300 font-bold mb-2\">⏰ AT — điểm thời gian chính xác</p><p class=\"text-gray-300 text-sm\"><strong>at 7:30</strong> · <strong>at midday</strong> · <strong>at midnight</strong> · <strong>at night</strong> · <strong>at the weekend</strong> (BrE)<br/>→ Dùng cho giờ cụ thể và các điểm thời gian đặc biệt</p></div><div class=\"p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl text-yellow-200 text-sm\"><p class=\"font-bold mb-2\">⚠️ Lỗi hay gặp:</p><p>❌ \"in Monday\" → ✅ \"<strong>on</strong> Monday\"<br/>❌ \"on July\" → ✅ \"<strong>in</strong> July\"<br/>❌ \"in 7:30\" → ✅ \"<strong>at</strong> 7:30\"<br/>❌ \"in night\" → ✅ \"<strong>at</strong> night\"</p></div></div>"
  }
}
```

---

### Block 2 | AUDIO_DICTATION — Preposition sentence 1

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: Preposition sentence 1",
  "order": 2,
  "data": {
    "correctText": "I have a meeting on Monday morning , and a deadline at midnight on Friday .",
    "ttsText": "I have a meeting on Monday morning, and a deadline at midnight on Friday."
  }
}
```

---

### Block 3 | AUDIO_DICTATION — Preposition sentence 2: "Are you available on Thursday afternoon?"

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe & Chép: Preposition sentence 2",
  "order": 3,
  "data": {
    "correctText": "Are you available on Thursday afternoon ?",
    "ttsText": "Are you available on Thursday afternoon?"
  }
}
```

---

### Block 4 | CATEGORIZATION — Sort by ON / IN / AT

> Cursor: 12 items — bài tập phân loại giới từ đầy đủ nhất.

```json
{
  "type": "CATEGORIZATION",
  "title": "Sort 12 items: ON / IN / AT",
  "order": 4,
  "data": {
    "categories": [
      { "id": "on", "name": "ON" },
      { "id": "in", "name": "IN" },
      { "id": "at", "name": "AT" }
    ],
    "items": [
      { "id": "i1", "text": "Monday", "categoryId": "on" },
      { "id": "i2", "text": "Tuesday evening", "categoryId": "on" },
      { "id": "i3", "text": "weekdays", "categoryId": "on" },
      { "id": "i4", "text": "Sunday morning", "categoryId": "on" },
      { "id": "i5", "text": "January", "categoryId": "in" },
      { "id": "i6", "text": "July", "categoryId": "in" },
      { "id": "i7", "text": "the morning", "categoryId": "in" },
      { "id": "i8", "text": "2025", "categoryId": "in" },
      { "id": "i9", "text": "7:30 p.m.", "categoryId": "at" },
      { "id": "i10", "text": "midday", "categoryId": "at" },
      { "id": "i11", "text": "midnight", "categoryId": "at" },
      { "id": "i12", "text": "night", "categoryId": "at" }
    ]
  }
}
```

---

### Block 5 | FILL_BLANK — Bài 4 Practice Set (đúng từ giáo trình)

> Cursor: "Bài 4. Chọn giới từ thời gian đúng" từ giáo trình.

```json
{
  "type": "FILL_BLANK",
  "title": "Bài 4 — Chọn giới từ đúng (Practice Set)",
  "order": 5,
  "data": {
    "text": "Điền on / in / at:\n\n1. I have a meeting [blank:on] Monday morning.\n2. We usually travel [blank:in] July.\n3. My class starts [blank:at] 7:30 p.m.\n4. I often review vocabulary [blank:at] night."
  }
}
```

---

### Block 6 | FILL_BLANK — Extended preposition practice

```json
{
  "type": "FILL_BLANK",
  "title": "Fill: Prepositions Extended",
  "order": 6,
  "data": {
    "text": "1. I wake up [blank:at] 6:30 [blank:on] weekdays.\n2. The deadline is [blank:at] midnight [blank:on] Friday.\n3. She usually travels [blank:in] the summer, often [blank:in] July or August.\n4. We have a team dinner [blank:on] the last Friday [blank:in] December.\n5. I'll have more free time [blank:in] a fortnight."
  }
}
```

---

### Block 7 | SENTENCE_ORDERING — "I have a meeting on Monday morning"

```json
{
  "type": "SENTENCE_ORDERING",
  "title": "Sắp xếp: on + day + time of day",
  "order": 7,
  "data": {
    "correctSentence": "I have a meeting on Monday morning .",
    "explanation": "have a meeting (không có mạo từ trước meeting khi nói chung). on Monday morning — on trước ngày, không cần giới từ thêm."
  }
}
```

---

### Block 8 | SENTENCE_ORDERING — "Please text me in advance if the plan changes" (Bài 3.4)

```json
{
  "type": "SENTENCE_ORDERING",
  "title": "Bài 3.4 — Sắp xếp: in advance",
  "order": 8,
  "data": {
    "correctSentence": "Please tell me about the change in advance .",
    "explanation": "'In advance' đứng cuối câu. Đây là cụm cố định — học thuộc lòng cả cụm."
  }
}
```

---

### Block 9 | ERROR_IDENTIFICATION — "in Monday" sai giới từ

```json
{
  "type": "ERROR_IDENTIFICATION",
  "title": "Spot: Sai giới từ — ngày trong tuần",
  "order": 9,
  "data": {
    "parts": [
      { "id": "p1", "text": "I", "isInteractive": false },
      { "id": "p2", "text": "have", "isInteractive": false },
      { "id": "p3", "text": "a", "isInteractive": false },
      { "id": "p4", "text": "meeting", "isInteractive": false },
      { "id": "p5", "text": "in", "isInteractive": true, "isError": true, "correction": "on" },
      { "id": "p6", "text": "Monday", "isInteractive": false },
      { "id": "p7", "text": "morning", "isInteractive": false },
      { "id": "p8", "text": ".", "isInteractive": false }
    ]
  }
}
```

---

### Block 10 | ERROR_IDENTIFICATION — "on July" sai giới từ

```json
{
  "type": "ERROR_IDENTIFICATION",
  "title": "Spot: Sai giới từ — tháng",
  "order": 10,
  "data": {
    "parts": [
      { "id": "p1", "text": "We", "isInteractive": false },
      { "id": "p2", "text": "usually", "isInteractive": false },
      { "id": "p3", "text": "travel", "isInteractive": false },
      { "id": "p4", "text": "on", "isInteractive": true, "isError": true, "correction": "in" },
      { "id": "p5", "text": "July", "isInteractive": false },
      { "id": "p6", "text": "every", "isInteractive": false },
      { "id": "p7", "text": "year", "isInteractive": false },
      { "id": "p8", "text": ".", "isInteractive": false }
    ]
  }
}
```

---
---

## 📚 LESSON 15 — Pronunciation Box

> Mục đích: Luyện word stress, final sounds, linking — 4 điểm trọng tâm từ giáo trình.
> Blocks: RICH_TEXT ×1, SPEAKING_PRONUNCIATION ×4, AUDIO_DICTATION ×2, GRAMMAR_NOTE ×1

---

### Block 1 | RICH_TEXT — Pronunciation Guide

> Cursor: Hiển thị toàn bộ nội dung "Pronunciation Box" từ giáo trình.

```json
{
  "type": "RICH_TEXT",
  "title": "Pronunciation Box",
  "order": 1,
  "data": {
    "text": "<div class=\"space-y-4\"><div class=\"p-4 bg-white/5 rounded-xl border border-white/10\"><p class=\"text-blue-300 font-bold mb-3\">🔊 Word Stress — nhấn đúng âm tiết</p><div class=\"grid grid-cols-2 gap-3 text-sm\"><div class=\"p-3 bg-black/20 rounded-lg text-center\"><p class=\"text-yellow-300 font-bold text-base\">SCHEdule</p><p class=\"text-gray-400 text-xs\">Nhấn âm đầu: SCHE-dule</p></div><div class=\"p-3 bg-black/20 rounded-lg text-center\"><p class=\"text-yellow-300 font-bold text-base\">aVAILable</p><p class=\"text-gray-400 text-xs\">Nhấn âm 2: a-VAIL-able</p></div><div class=\"p-3 bg-black/20 rounded-lg text-center\"><p class=\"text-yellow-300 font-bold text-base\">apPOINTment</p><p class=\"text-gray-400 text-xs\">Nhấn âm 2: ap-POINT-ment</p></div><div class=\"p-3 bg-black/20 rounded-lg text-center\"><p class=\"text-yellow-300 font-bold text-base\">CURrently</p><p class=\"text-gray-400 text-xs\">Nhấn âm đầu: CUR-rent-ly</p></div></div></div><div class=\"p-4 bg-white/5 rounded-xl border border-white/10\"><p class=\"text-green-300 font-bold mb-3\">🔈 Final Sounds — đừng nuốt âm cuối</p><div class=\"space-y-2 text-sm\"><div class=\"flex items-center gap-3\"><span class=\"text-yellow-300 font-bold w-28\">weekdays</span><span class=\"text-gray-300\">/z/ → \"week-dayz\" (có âm /z/ cuối)</span></div><div class=\"flex items-center gap-3\"><span class=\"text-yellow-300 font-bold w-28\">planned</span><span class=\"text-gray-300\">/d/ → \"plann-d\" (có âm /d/ cuối)</span></div><div class=\"flex items-center gap-3\"><span class=\"text-yellow-300 font-bold w-28\">booked</span><span class=\"text-gray-300\">/t/ → \"book-t\" (có âm /t/ cuối)</span></div></div></div><div class=\"p-4 bg-white/5 rounded-xl border border-white/10\"><p class=\"text-purple-300 font-bold mb-3\">🔗 Linking — nối âm cho tự nhiên</p><p class=\"text-gray-200 text-sm\">\"Are you <strong class=\"text-yellow-300\">available_on</strong> Thursday afternoon?\"<br/><span class=\"text-gray-400\">→ 'available' nối liền 'on': nghe như \"a-VAIL-able-on\"</span></p></div><div class=\"p-4 bg-white/5 rounded-xl border border-white/10\"><p class=\"text-orange-300 font-bold mb-3\">🆚 Contrast Pair</p><p class=\"text-gray-200 text-sm\"><strong class=\"text-yellow-300\">live</strong> /lɪv/ = sống · <strong class=\"text-yellow-300\">leave</strong> /liːv/ = rời đi<br/><span class=\"text-gray-400\">\"I live in Hanoi.\" vs \"I leave at 8 a.m.\"</span></p></div></div>"
  }
}
```

---

### Block 2 | SPEAKING_PRONUNCIATION — Luyện: "schedule"

> Cursor: AI chấm phát âm — nhấn vào SCHE.

```json
{
  "type": "SPEAKING_PRONUNCIATION",
  "title": "Speak: 'schedule' — word stress",
  "order": 2,
  "data": {
    "text": "My schedule is quite full this month.",
    "prompt": "Nhấn: SCHE-dule (không phải sche-DULE). Đọc câu này to 3 lần."
  }
}
```

---

### Block 3 | SPEAKING_PRONUNCIATION — Luyện: "available" + linking

> Cursor: Luyện linking "available on" — bài trong Pronunciation Box.

```json
{
  "type": "SPEAKING_PRONUNCIATION",
  "title": "Speak: 'available' + linking",
  "order": 3,
  "data": {
    "text": "Are you available on Thursday afternoon?",
    "prompt": "Nhấn: a-VAIL-able. Nối: 'available_on' nghe liền. Nhấn THURS-day."
  }
}
```

---

### Block 4 | SPEAKING_PRONUNCIATION — Luyện: "appointment" + "currently"

```json
{
  "type": "SPEAKING_PRONUNCIATION",
  "title": "Speak: 'appointment' và 'currently'",
  "order": 4,
  "data": {
    "text": "I have an appointment at 9 a.m. I am currently finishing the report.",
    "prompt": "Câu 1: ap-POINT-ment. Câu 2: CUR-rent-ly. Đọc 2 câu liên tiếp không dừng."
  }
}
```

---

### Block 5 | SPEAKING_PRONUNCIATION — Contrast pair: live vs leave

```json
{
  "type": "SPEAKING_PRONUNCIATION",
  "title": "Speak: live /lɪv/ vs leave /liːv/",
  "order": 5,
  "data": {
    "text": "I live in Hanoi. I usually leave at 8 a.m.",
    "prompt": "live /lɪv/ (âm ngắn) vs leave /liːv/ (âm dài). Đọc 2 câu, phân biệt rõ hai âm."
  }
}
```

---

### Block 6 | AUDIO_DICTATION — Final sounds practice

> Cursor: Nghe và chú ý âm cuối của weekdays, planned, booked.

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe: Final sounds — weekdays/planned/booked",
  "order": 6,
  "data": {
    "correctText": "I have already planned my weekdays and booked an appointment for Friday .",
    "ttsText": "I have already planned my weekdays and booked an appointment for Friday."
  }
}
```

---

### Block 7 | AUDIO_DICTATION — Linking practice sentence

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Nghe: Linking — available on",
  "order": 7,
  "data": {
    "correctText": "Are you available on Thursday afternoon ?",
    "ttsText": "Are you available on Thursday afternoon?"
  }
}
```

---

### Block 8 | GRAMMAR_NOTE — Pronunciation summary

```json
{
  "type": "GRAMMAR_NOTE",
  "title": "Pronunciation Quick Reference",
  "order": 8,
  "data": {
    "text": "<div class=\"space-y-3 text-sm\"><div class=\"p-3 bg-white/5 rounded-xl\"><p class=\"text-primary font-bold mb-2\">4 từ cần nhấn đúng:</p><ul class=\"space-y-1 text-gray-300\"><li>• <strong class=\"text-yellow-300\">SCHEdule</strong> — SCHE-dule</li><li>• <strong class=\"text-yellow-300\">aVAILable</strong> — a-VAIL-a-ble</li><li>• <strong class=\"text-yellow-300\">apPOINTment</strong> — ap-POINT-ment</li><li>• <strong class=\"text-yellow-300\">CURrently</strong> — CUR-rent-ly</li></ul></div><div class=\"p-3 bg-white/5 rounded-xl\"><p class=\"text-primary font-bold mb-2\">Quy tắc âm cuối:</p><ul class=\"space-y-1 text-gray-300\"><li>• -ed sau voiced consonant/vowel → /d/: planned /d/, reviewed /d/</li><li>• -ed sau voiceless consonant → /t/: booked /t/, checked /t/</li><li>• -s sau voiced → /z/: weekdays /z/, schedules /z/</li></ul></div></div>"
  }
}
```

---
---

## 📚 LESSON 16 — Practice Ladder: 6 Rungs

> Mục đích: Leo thang từ nhận diện → sản xuất — theo đúng 6 bậc trong giáo trình.
> Blocks: RICH_TEXT ×1, FILL_BLANK ×1, ERROR_IDENTIFICATION ×2, SENTENCE_ORDERING ×2, SPEAKING_PRONUNCIATION ×1, WRITING_PROMPT ×1

---

### Block 1 | RICH_TEXT — Giới thiệu Practice Ladder

> Cursor: Hiển thị "Move from recognition to production" intro từ giáo trình + 6 bậc.

```json
{
  "type": "RICH_TEXT",
  "title": "Practice Ladder — Từ nhận biết đến sản xuất",
  "order": 1,
  "data": {
    "text": "<div class=\"space-y-3\"><p class=\"text-gray-300 text-sm\">Do each rung quickly, then say the best answers aloud.</p><div class=\"space-y-2\"><div class=\"flex items-center gap-3 p-3 bg-green-500/10 border border-green-500/20 rounded-xl\"><span class=\"w-6 h-6 rounded-full bg-green-500 text-white text-xs font-bold flex items-center justify-center\">1</span><div><p class=\"text-green-300 font-semibold text-sm\">Recognition</p><p class=\"text-gray-400 text-xs\">Dịch nhanh: weekday / weekend / routine / schedule (không nhìn lại)</p></div></div><div class=\"flex items-center gap-3 p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl\"><span class=\"w-6 h-6 rounded-full bg-blue-500 text-white text-xs font-bold flex items-center justify-center\">2</span><div><p class=\"text-blue-300 font-semibold text-sm\">Fill the Gap</p><p class=\"text-gray-400 text-xs\">Điền 'available' vào hội thoại</p></div></div><div class=\"flex items-center gap-3 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl\"><span class=\"w-6 h-6 rounded-full bg-yellow-500 text-white text-xs font-bold flex items-center justify-center\">3</span><div><p class=\"text-yellow-300 font-semibold text-sm\">Fix the Mistake</p><p class=\"text-gray-400 text-xs\">Sửa câu dùng sai weekday & weekend</p></div></div><div class=\"flex items-center gap-3 p-3 bg-orange-500/10 border border-orange-500/20 rounded-xl\"><span class=\"w-6 h-6 rounded-full bg-orange-500 text-white text-xs font-bold flex items-center justify-center\">4</span><div><p class=\"text-orange-300 font-semibold text-sm\">Sentence Transformation</p><p class=\"text-gray-400 text-xs\">I study → I usually… · We will meet → We are going to…</p></div></div><div class=\"flex items-center gap-3 p-3 bg-purple-500/10 border border-purple-500/20 rounded-xl\"><span class=\"w-6 h-6 rounded-full bg-purple-500 text-white text-xs font-bold flex items-center justify-center\">5</span><div><p class=\"text-purple-300 font-semibold text-sm\">Mini Speaking</p><p class=\"text-gray-400 text-xs\">1 phút về weekday routine</p></div></div><div class=\"flex items-center gap-3 p-3 bg-red-500/10 border border-red-500/20 rounded-xl\"><span class=\"w-6 h-6 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center\">6</span><div><p class=\"text-red-300 font-semibold text-sm\">Mini Writing / Situation Task</p><p class=\"text-gray-400 text-xs\">Viết 3–4 câu báo dời lịch check-in</p></div></div></div></div>"
  }
}
```

---

### Block 2 | FILL_BLANK — Rung 2: Fill the gap (available)

> Cursor: Bậc 2 của Practice Ladder — đúng từ giáo trình.

```json
{
  "type": "FILL_BLANK",
  "title": "Rung 2 — Fill: 'available'",
  "order": 2,
  "data": {
    "text": "Linh: Are you free on Thursday evening?\nNam: I'm tied up until 7, but I'm [blank:available] after that.\nLinh: Great. Let's meet at 7:30 then.\nNam: Sounds good. Please text me in advance if the plan changes."
  }
}
```

---

### Block 3 | ERROR_IDENTIFICATION — Rung 3a: Fix weekday

> Cursor: Bậc 3a — "Rewrite using weekday correctly" = tìm giới từ sai.

```json
{
  "type": "ERROR_IDENTIFICATION",
  "title": "Rung 3a — Fix: weekday collocation",
  "order": 3,
  "data": {
    "parts": [
      { "id": "p1", "text": "I", "isInteractive": false },
      { "id": "p2", "text": "usually", "isInteractive": false },
      { "id": "p3", "text": "study", "isInteractive": false },
      { "id": "p4", "text": "English", "isInteractive": false },
      { "id": "p5", "text": "in", "isInteractive": true, "isError": true, "correction": "on" },
      { "id": "p6", "text": "weekdays", "isInteractive": false },
      { "id": "p7", "text": "after", "isInteractive": false },
      { "id": "p8", "text": "dinner", "isInteractive": false },
      { "id": "p9", "text": ".", "isInteractive": false }
    ]
  }
}
```

---

### Block 4 | ERROR_IDENTIFICATION — Rung 3b: Fix weekend

> Cursor: Bậc 3b — "Rewrite using weekend with natural collocation" = tìm giới từ sai.

```json
{
  "type": "ERROR_IDENTIFICATION",
  "title": "Rung 3b — Fix: weekend collocation",
  "order": 4,
  "data": {
    "parts": [
      { "id": "p1", "text": "In", "isInteractive": true, "isError": true, "correction": "At the" },
      { "id": "p2", "text": "weekend", "isInteractive": false },
      { "id": "p3", "text": ",", "isInteractive": false },
      { "id": "p4", "text": "I", "isInteractive": false },
      { "id": "p5", "text": "spend", "isInteractive": false },
      { "id": "p6", "text": "more", "isInteractive": false },
      { "id": "p7", "text": "time", "isInteractive": false },
      { "id": "p8", "text": "with", "isInteractive": false },
      { "id": "p9", "text": "my", "isInteractive": false },
      { "id": "p10", "text": "family", "isInteractive": false },
      { "id": "p11", "text": ".", "isInteractive": false }
    ]
  }
}
```

---

### Block 5 | SENTENCE_ORDERING — Rung 4a: Add "usually"

> Cursor: Bậc 4a — "I study English after dinner → I usually..."

```json
{
  "type": "SENTENCE_ORDERING",
  "title": "Rung 4a — Transformation: add 'usually'",
  "order": 5,
  "data": {
    "correctSentence": "I usually study English after dinner .",
    "explanation": "'Usually' vào sau subject (I) và trước main verb (study). Không dùng Present Continuous."
  }
}
```

---

### Block 6 | SENTENCE_ORDERING — Rung 4b: will → are going to

> Cursor: Bậc 4b — "We will meet at 3 p.m. tomorrow → We are going to..."

```json
{
  "type": "SENTENCE_ORDERING",
  "title": "Rung 4b — Transformation: are going to",
  "order": 6,
  "data": {
    "correctSentence": "We are going to meet at 3 p.m. tomorrow .",
    "explanation": "'Are going to' diễn tả kế hoạch đã có sắp xếp. Thay 'will' bằng 'are going to' + V (base form)."
  }
}
```

---

### Block 7 | SPEAKING_PRONUNCIATION — Rung 5: Mini Speaking

> Cursor: Bậc 5 từ giáo trình — nói 1 phút.

```json
{
  "type": "SPEAKING_PRONUNCIATION",
  "title": "Rung 5 — Mini Speaking: Weekday Routine",
  "order": 7,
  "data": {
    "text": "On weekdays I usually wake up at 6:30. My morning routine is simple. I am currently trying to build better study habits. My schedule is quite full this week.",
    "prompt": "Nói 1 phút về weekday routine của bạn: mốc giờ quan trọng + một thay đổi bạn đang cố duy trì tuần này. Dùng: weekday, schedule, usually, currently."
  }
}
```

---

### Block 8 | WRITING_PROMPT — Rung 6: Mini Writing Situation Task

> Cursor: Bậc 6 từ giáo trình — đúng tình huống trong Practice Ladder.

```json
{
  "type": "WRITING_PROMPT",
  "title": "Rung 6 — Mini Writing: Báo dời lịch check-in",
  "order": 8,
  "data": {
    "text": "Tình huống: Bạn đang trễ 20 phút và muốn dời lịch check-in sang 3 p.m.\n\nViết 3–4 câu nhắn cho đồng nghiệp.\n\n✅ Bắt buộc dùng: currently · delayed · schedule · in advance\n\nGợi ý mở đầu: \"Hi [name], I'm currently...\""
  }
}
```

---
---

## 📚 LESSON 17 — Retained Practice Set: Bài 1–5

> Mục đích: Hoàn thành toàn bộ 5 bài tập chính từ "Retained Practice from the Source Edition".
> Blocks: MATCHING_PAIRS ×1, FILL_BLANK ×1, SENTENCE_ORDERING ×4, CATEGORIZATION ×1, WRITING_PROMPT ×1, GRAMMAR_NOTE ×1

---

### Block 1 | MATCHING_PAIRS — Bài 1: Match 6 từ (đúng format giáo trình)

```json
{
  "type": "MATCHING_PAIRS",
  "title": "Bài 1 — Match nhanh: 6 từ khóa",
  "order": 1,
  "data": {
    "pairs": [
      { "id": "1", "left": "deadline", "right": "hạn chót" },
      { "id": "2", "left": "available", "right": "rảnh / sẵn sàng" },
      { "id": "3", "left": "routine", "right": "thói quen" },
      { "id": "4", "left": "appointment", "right": "cuộc hẹn" },
      { "id": "5", "left": "currently", "right": "hiện tại / lúc này" },
      { "id": "6", "left": "in advance", "right": "trước / báo trước" }
    ]
  }
}
```

---

### Block 2 | FILL_BLANK — Bài 2: Word bank (5 câu)

```json
{
  "type": "FILL_BLANK",
  "title": "Bài 2 — Điền từ vào chỗ trống",
  "order": 2,
  "data": {
    "text": "Word bank: schedule / available / usually / weekend / currently\n\n1. My [blank:schedule] is full on Tuesday, so I can only join after 4 p.m.\n2. I [blank:usually] go to bed before 11 p.m. on weekdays.\n3. Are you [blank:available] tomorrow morning?\n4. I am [blank:currently] reviewing old vocabulary before learning new words.\n5. At the [blank:weekend], I spend more time with my family."
  }
}
```

---

### Block 3 | SENTENCE_ORDERING — Bài 3.1: Sunday evenings

```json
{
  "type": "SENTENCE_ORDERING",
  "title": "Bài 3.1 — Sắp xếp câu",
  "order": 3,
  "data": {
    "correctSentence": "I usually study English on Sunday evenings .",
    "explanation": "Subject + usually + V + time. 'On Sunday evenings' — on vì là ngày + buổi cụ thể."
  }
}
```

---

### Block 4 | SENTENCE_ORDERING — Bài 3.2: appointment at 2 p.m.

```json
{
  "type": "SENTENCE_ORDERING",
  "title": "Bài 3.2 — Sắp xếp câu",
  "order": 4,
  "data": {
    "correctSentence": "I have an appointment at 2 p.m. .",
    "explanation": "have + an + appointment (mạo từ 'an' bắt buộc). at + giờ cụ thể."
  }
}
```

---

### Block 5 | SENTENCE_ORDERING — Bài 3.3: available on Thursday

```json
{
  "type": "SENTENCE_ORDERING",
  "title": "Bài 3.3 — Sắp xếp câu hỏi",
  "order": 5,
  "data": {
    "correctSentence": "Are you available on Thursday ?",
    "explanation": "Yes/No question: Are + you + adj + prep + day. Không viết 'you available?' — phải có 'Are'."
  }
}
```

---

### Block 6 | SENTENCE_ORDERING — Bài 3.4: in advance

```json
{
  "type": "SENTENCE_ORDERING",
  "title": "Bài 3.4 — Sắp xếp câu",
  "order": 6,
  "data": {
    "correctSentence": "Please tell me about the change in advance .",
    "explanation": "'In advance' đứng cuối. Đây là cụm cố định. Structure: Please + tell + me + about + object + in advance."
  }
}
```

---

### Block 7 | CATEGORIZATION — Bài 4: on/in/at prepositions (4 câu từ giáo trình)

```json
{
  "type": "CATEGORIZATION",
  "title": "Bài 4 — Phân loại giới từ: ON / IN / AT",
  "order": 7,
  "data": {
    "categories": [
      { "id": "on", "name": "ON" },
      { "id": "in", "name": "IN" },
      { "id": "at", "name": "AT" }
    ],
    "items": [
      { "id": "i1", "text": "Monday morning (meeting)", "categoryId": "on" },
      { "id": "i2", "text": "July (travel)", "categoryId": "in" },
      { "id": "i3", "text": "7:30 p.m. (class starts)", "categoryId": "at" },
      { "id": "i4", "text": "night (review vocab)", "categoryId": "at" }
    ]
  }
}
```

---

### Block 8 | WRITING_PROMPT — Bài 5: Mini mission (đúng từ giáo trình)

> Cursor: "Bài 5. Mini mission" — 6 từ bắt buộc + khung gợi ý.

```json
{
  "type": "WRITING_PROMPT",
  "title": "Bài 5 — Mini Mission: Viết về routine",
  "order": 8,
  "data": {
    "text": "Viết 6 câu về routine của bạn.\n\n✅ Bắt buộc dùng tất cả 6 từ: weekday · schedule · usually · currently · available · in advance\n\n📌 Gợi ý khung:\n→ When you wake up (dùng weekday + on)\n→ When you work/study (dùng usually hoặc currently)\n→ When you review English (dùng schedule)\n→ What time is convenient for you (dùng available + in advance)\n\n🎯 Viết tự nhiên — không dịch từng chữ."
  }
}
```

---

### Block 9 | GRAMMAR_NOTE — Đáp án Bài 1–4

> Cursor: "Retained answer key" từ giáo trình — hiển thị để học viên tự chấm.

```json
{
  "type": "GRAMMAR_NOTE",
  "title": "Đáp án & Cách tự chấm — Bài 1–4",
  "order": 9,
  "data": {
    "text": "<div class=\"space-y-3 text-sm\"><div class=\"p-3 bg-white/5 rounded-xl\"><p class=\"text-blue-300 font-bold mb-1\">Bài 1 (Match):</p><p class=\"text-gray-300\">1-d (hạn chót) · 2-e (rảnh) · 3-f (thói quen) · 4-a (cuộc hẹn) · 5-b (hiện tại) · 6-c (trước đó)</p></div><div class=\"p-3 bg-white/5 rounded-xl\"><p class=\"text-blue-300 font-bold mb-1\">Bài 2 (Fill blank):</p><p class=\"text-gray-300\">1. schedule · 2. usually · 3. available · 4. currently · 5. weekend</p></div><div class=\"p-3 bg-white/5 rounded-xl\"><p class=\"text-blue-300 font-bold mb-1\">Bài 3 (Sentence ordering):</p><p class=\"text-gray-300\">1. I usually study English on Sunday evenings.<br/>2. I have an appointment at 2 p.m.<br/>3. Are you available on Thursday?<br/>4. Please tell me about the change in advance.</p></div><div class=\"p-3 bg-white/5 rounded-xl\"><p class=\"text-blue-300 font-bold mb-1\">Bài 4 (Prepositions):</p><p class=\"text-gray-300\">1. on Monday · 2. in July · 3. at 7:30 p.m. · 4. at night</p></div><div class=\"p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl text-yellow-200\"><p class=\"font-bold mb-1\">Bài 5 (Writing) — cách chấm:</p><p>Chấp nhận câu trả lời cá nhân miễn dùng đúng 6 từ bắt buộc + đúng ngữ pháp thời gian + câu tự nhiên + không dịch word-by-word.</p></div></div>"
  }
}
```

---
---

## 📚 LESSON 18 — Boosters 1–3

> Mục đích: Mở rộng luyện tập — days, months, speaking và writing booster từ giáo trình.
> Blocks: MATCHING_PAIRS ×1, FILL_BLANK ×2, AUDIO_DICTATION ×1, SPEAKING_PRONUNCIATION ×1, WRITING_PROMPT ×1, GRAMMAR_NOTE ×1

---

### Block 1 | MATCHING_PAIRS — Booster 1: Days (8 cặp — đúng format giáo trình)

```json
{
  "type": "MATCHING_PAIRS",
  "title": "Booster 1 — Days Match (ôn lại)",
  "order": 1,
  "data": {
    "pairs": [
      { "id": "1", "left": "Monday", "right": "Thứ Hai" },
      { "id": "2", "left": "Tuesday", "right": "Thứ Ba" },
      { "id": "3", "left": "Wednesday", "right": "Thứ Tư" },
      { "id": "4", "left": "Thursday", "right": "Thứ Năm" },
      { "id": "5", "left": "Friday", "right": "Thứ Sáu" },
      { "id": "6", "left": "Saturday", "right": "Thứ Bảy" },
      { "id": "7", "left": "Sunday", "right": "Chủ Nhật" },
      { "id": "8", "left": "Weekdays", "right": "Các ngày trong tuần" }
    ]
  }
}
```

---

### Block 2 | FILL_BLANK — Booster 2: Quick phrase builder (6 items từ giáo trình)

```json
{
  "type": "FILL_BLANK",
  "title": "Booster 2 — Quick Phrase Builder (6 items)",
  "order": 2,
  "data": {
    "text": "Dịch nhanh sang tiếng Anh:\n\n1. Cuối tuần → [blank:weekend]\n2. Tháng Một → [blank:January]\n3. Tháng Hai → [blank:February]\n4. Tháng Ba → [blank:March]\n5. Tháng Tư → [blank:April]\n6. Tháng Năm → [blank:May]"
  }
}
```

---

### Block 3 | FILL_BLANK — Booster 2 extended: Months + Advanced phrases

```json
{
  "type": "FILL_BLANK",
  "title": "Booster 2 Extended — All months + phrases",
  "order": 3,
  "data": {
    "text": "7. Tháng Sáu → [blank:June]\n8. Tháng Bảy → [blank:July]\n9. Tháng Tám → [blank:August]\n10. Tháng Chín → [blank:September]\n11. Tháng Mười → [blank:October]\n12. Tháng Mười Một → [blank:November]\n13. Tháng Mười Hai → [blank:December]\n14. Giữa trưa → [blank:at midday]\n15. Nửa đêm → [blank:at midnight]\n16. Hai tuần → [blank:a fortnight]\n17. Ba lần mỗi tuần → [blank:three times per week]\n18. Toàn thời gian → [blank:full-time]\n19. Bán thời gian → [blank:part-time]\n20. Thiên niên kỷ → [blank:millennium]"
  }
}
```

---

### Block 4 | AUDIO_DICTATION — Booster review sentence

```json
{
  "type": "AUDIO_DICTATION",
  "title": "Booster Dictation: Days + Months",
  "order": 4,
  "data": {
    "correctText": "I usually review vocabulary on Monday , Wednesday , and Friday evenings in January and February .",
    "ttsText": "I usually review vocabulary on Monday, Wednesday, and Friday evenings in January and February."
  }
}
```

---

### Block 5 | SPEAKING_PRONUNCIATION — Booster 3: Mini Speaking Mission

> Cursor: "Booster 3. Mini mission" từ giáo trình — 45-60 giây, bắt buộc dùng 4 ngày.

```json
{
  "type": "SPEAKING_PRONUNCIATION",
  "title": "Booster 3 — Mini Speaking Mission",
  "order": 5,
  "data": {
    "text": "On Monday I usually check my schedule and plan the week. On Wednesday I have an English lesson. On Thursday I review vocabulary. On Friday my schedule is usually full.",
    "prompt": "Nói 45–60 giây về time, days, routine và schedule của bạn.\n\n✅ Bắt buộc dùng ít nhất 4 ngày: Monday, Tuesday, Wednesday, Thursday, Friday, hoặc Saturday.\n\n📌 Mẹo: mở đầu bằng bối cảnh → 2-3 câu thân bài → chốt bằng ý kiến/kế hoạch/kết quả."
  }
}
```

---

### Block 6 | WRITING_PROMPT — Booster 3: Mini Writing

```json
{
  "type": "WRITING_PROMPT",
  "title": "Booster 3 — Mini Writing Mission",
  "order": 6,
  "data": {
    "text": "Viết 5–7 câu về chủ đề: time, days, routine và schedule.\n\n✅ Bắt buộc dùng ít nhất 4 ngày trong số: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday.\n\n📌 Khung gợi ý:\n→ Mở đầu: bối cảnh (bạn làm gì vào các ngày trong tuần)\n→ Thân bài 2-3 câu: routine, schedule, kế hoạch\n→ Chốt: ý kiến / kế hoạch sắp tới / kết quả muốn đạt được\n\n🎯 Goal: Câu tự nhiên, không dịch word-by-word."
  }
}
```

---

### Block 7 | GRAMMAR_NOTE — Booster Answer Key

```json
{
  "type": "GRAMMAR_NOTE",
  "title": "Booster Answer Key",
  "order": 7,
  "data": {
    "text": "<div class=\"space-y-3 text-sm\"><div class=\"p-3 bg-white/5 rounded-xl\"><p class=\"text-blue-300 font-bold mb-1\">Booster 1 (Days Match):</p><p class=\"text-gray-300\">1-b (Thứ Hai) · 2-f (Thứ Ba) · 3-h (Thứ Tư) · 4-d (Thứ Năm) · 5-c (Thứ Sáu) · 6-g (Thứ Bảy) · 7-a (Chủ Nhật) · 8-e (Các ngày trong tuần)</p></div><div class=\"p-3 bg-white/5 rounded-xl\"><p class=\"text-blue-300 font-bold mb-1\">Booster 2 (Phrase Builder — 6 items chuẩn):</p><p class=\"text-gray-300\">1. Weekend · 2. January · 3. February · 4. March · 5. April · 6. May</p></div><div class=\"p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl text-yellow-200\"><p class=\"font-bold mb-1\">Booster 3 (Speaking/Writing) — cách chấm nhanh:</p><p>Đủ ý + dùng đúng ít nhất 4 ngày bắt buộc + câu tự nhiên + không dịch word-by-word.</p><p class=\"mt-1\">Đừng chỉ nhìn đáp án. Hãy nói to câu đúng ít nhất 2 lần.</p></div></div>"
  }
}
```

---
---

## 📚 LESSON 19 — Output Tasks (Final Production)

> Mục đích: Final output — speaking mission và writing mission từ "Output Tasks" trong giáo trình.
> Blocks: RICH_TEXT ×1, SPEAKING_PRONUNCIATION ×1, WRITING_PROMPT ×1

---

### Block 1 | RICH_TEXT — Output Tasks Intro

> Cursor: Giới thiệu 2 output tasks + goals từ giáo trình.

```json
{
  "type": "RICH_TEXT",
  "title": "Output Tasks — Final Production",
  "order": 1,
  "data": {
    "text": "<div class=\"space-y-4\"><p class=\"text-gray-300\">Đây là bài kiểm tra thực sự. Không phải để test kiến thức — mà để bạn thực sự dùng được những gì đã học.</p><div class=\"grid grid-cols-1 gap-4\"><div class=\"p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl\"><p class=\"text-purple-300 font-bold mb-2\">🎤 Speaking Mission</p><p class=\"text-gray-300 text-sm\">Nói 1 phút về weekday routine, mốc giờ quan trọng và một thay đổi bạn đang cố duy trì trong tuần này.</p><p class=\"text-purple-300 text-xs mt-2\">🎯 Goal: Speak without translating every word in your head.</p></div><div class=\"p-4 bg-red-500/10 border border-red-500/20 rounded-xl\"><p class=\"text-red-300 font-bold mb-2\">✍️ Writing Mission</p><p class=\"text-gray-300 text-sm\">Viết 8 câu mô tả một ngày điển hình của bạn và chèn ít nhất 2 mốc thời gian rõ ràng.</p><p class=\"text-red-300 text-xs mt-2\">🎯 Goal: Produce a short, clear output you could actually use.</p></div></div></div>"
  }
}
```

---

### Block 2 | SPEAKING_PRONUNCIATION — Speaking Mission (Final)

> Cursor: Output Task chính — nói 1 phút. Đúng từ "Output Tasks > Speaking mission".

```json
{
  "type": "SPEAKING_PRONUNCIATION",
  "title": "Speaking Mission — Final Output",
  "order": 2,
  "data": {
    "text": "My weekdays are usually quite busy, but I always try to study English for at least 30 minutes. I am currently trying to build a better morning routine. My schedule is quite full this week, so I plan my study time in advance.",
    "prompt": "Nói 1 phút về weekday routine của bạn:\n\n• Các mốc giờ quan trọng trong ngày (wake up, work, study, sleep)\n• Một thay đổi bạn đang cố duy trì trong tuần này\n\n🎯 Goal: Nói không dịch từng chữ trong đầu."
  }
}
```

---

### Block 3 | WRITING_PROMPT — Writing Mission (Final)

> Cursor: Output Task cuối — viết 8 câu, 2 mốc thời gian. Đúng từ "Output Tasks > Writing mission".

```json
{
  "type": "WRITING_PROMPT",
  "title": "Writing Mission — Final Output",
  "order": 3,
  "data": {
    "text": "Viết 8 câu mô tả một ngày điển hình của bạn.\n\n✅ Yêu cầu:\n• Chèn ít nhất 2 mốc thời gian rõ ràng (7 a.m. / at noon / on weekdays / in January...)\n• Dùng ít nhất 1 câu Present Simple (routine) và 1 câu Present Continuous (đang diễn ra)\n• Dùng ít nhất 4 từ từ module: weekday / schedule / usually / currently / available / in advance\n\n🎯 Goal: Viết ngắn, rõ, tự nhiên — câu bạn có thể thực sự nhắn cho đồng nghiệp hoặc bạn bè."
  }
}
```

---
---

## 📚 LESSON 20 — Quick Review, Checkpoint & Personal Error Log

> Mục đích: Ôn lại trước khi sang module mới. Self-check, checkpoint, answer key cuối cùng.
> Blocks: RICH_TEXT ×2, GRAMMAR_NOTE ×1, SPEAKING_PRONUNCIATION ×1

---

### Block 1 | RICH_TEXT — Quick Review Before Moving On

> Cursor: "Quick review before moving on" — 5 câu tự kiểm tra từ giáo trình.

```json
{
  "type": "RICH_TEXT",
  "title": "Quick Review — Tự kiểm tra trước khi sang bài mới",
  "order": 1,
  "data": {
    "text": "<div class=\"space-y-3\"><p class=\"text-gray-400 text-sm\">Làm nhanh — không nhìn lại bài học. Nếu trả lời được hết, bạn đã sẵn sàng tiếp tục.</p><div class=\"space-y-2\"><div class=\"p-3 bg-white/5 rounded-xl border-l-4 border-primary\"><p class=\"text-gray-200 text-sm\">🔹 Giải thích nhanh bằng tiếng Anh 3 từ: <strong class=\"text-yellow-300\">weekday</strong>, <strong class=\"text-yellow-300\">weekend</strong>, <strong class=\"text-yellow-300\">routine</strong>.</p></div><div class=\"p-3 bg-white/5 rounded-xl border-l-4 border-primary\"><p class=\"text-gray-200 text-sm\">🔹 Đặt 1 câu đời sống với <strong class=\"text-yellow-300\">schedule</strong> (dùng collocation đúng).</p></div><div class=\"p-3 bg-white/5 rounded-xl border-l-4 border-primary\"><p class=\"text-gray-200 text-sm\">🔹 Đặt 1 câu công việc với <strong class=\"text-yellow-300\">currently</strong> (dùng đúng am/is/are + V-ing).</p></div><div class=\"p-3 bg-white/5 rounded-xl border-l-4 border-primary\"><p class=\"text-gray-200 text-sm\">🔹 Nói to 1 câu mẫu có <strong class=\"text-yellow-300\">available</strong> và 1 collocation đi kèm.</p></div><div class=\"p-3 bg-white/5 rounded-xl border-l-4 border-primary\"><p class=\"text-gray-200 text-sm\">🔹 Tự hỏi: câu của mình đã tự nhiên hay vẫn là dịch từng chữ?</p></div></div></div>"
  }
}
```

---

### Block 2 | RICH_TEXT — Checkpoint (từ giáo trình)

> Cursor: "Checkpoint retained from the source edition" — 5 điểm từ giáo trình.

```json
{
  "type": "RICH_TEXT",
  "title": "Checkpoint — Bạn đã sẵn sàng nếu...",
  "order": 2,
  "data": {
    "text": "<div class=\"space-y-3\"><div class=\"p-4 bg-green-500/10 border border-green-500/20 rounded-2xl\"><p class=\"text-green-300 font-bold mb-3\">✅ Checkpoint</p><div class=\"space-y-2\"><div class=\"flex items-start gap-3\"><span class=\"text-green-400 mt-0.5\">☐</span><p class=\"text-gray-300 text-sm\">Tôi có thể nói hoặc viết ít nhất 5 câu về đúng chủ đề của chương mà không phải dịch từng chữ.</p></div><div class=\"flex items-start gap-3\"><span class=\"text-green-400 mt-0.5\">☐</span><p class=\"text-gray-300 text-sm\">Tôi nhớ được ít nhất 8–12 từ hoặc cụm của chương và dùng đúng trong câu.</p></div><div class=\"flex items-start gap-3\"><span class=\"text-green-400 mt-0.5\">☐</span><p class=\"text-gray-300 text-sm\">Tôi biết khi nào dùng Present Simple và khi nào dùng Present Continuous.</p></div><div class=\"flex items-start gap-3\"><span class=\"text-green-400 mt-0.5\">☐</span><p class=\"text-gray-300 text-sm\">Tôi dùng đúng on/in/at với days, months và clock time.</p></div></div></div><div class=\"p-4 bg-white/5 rounded-2xl border border-white/10\"><p class=\"text-yellow-300 font-bold mb-2\">💡 Study tips</p><div class=\"space-y-2 text-sm text-gray-300\"><p>• Đừng chỉ nhìn đáp án. Hãy nói to câu đúng ít nhất 2 lần.</p><p>• Từ nào khó nhớ, hãy gắn nó vào một tình huống thật của bạn thay vì học lẻ.</p></div></div></div>"
  }
}
```

---

### Block 3 | SPEAKING_PRONUNCIATION — Final: Quick Review Speaking

> Cursor: Nói to câu review — không nhìn sách.

```json
{
  "type": "SPEAKING_PRONUNCIATION",
  "title": "Quick Review Speaking — Không nhìn sách",
  "order": 3,
  "data": {
    "text": "My schedule is quite full on weekdays. I am currently building a better routine. I usually review English at night. Are you available on Thursday afternoon?",
    "prompt": "Nói to 4 câu này không nhìn sách:\n1. Câu với 'schedule' (Life lane)\n2. Câu với 'currently' (Work lane)\n3. Câu với 'usually'\n4. Câu hỏi với 'available'\n\nTự hỏi: nghe có tự nhiên không?"
  }
}
```

---

### Block 4 | GRAMMAR_NOTE — Personal Error Log

> Cursor: "Personal Error Log" từ giáo trình — bảng trống để ghi lỗi cá nhân.

```json
{
  "type": "GRAMMAR_NOTE",
  "title": "Personal Error Log — Ghi lỗi của bạn",
  "order": 4,
  "data": {
    "text": "<div class=\"space-y-3\"><p class=\"text-gray-400 text-sm\">Leave this page partly blank on purpose. The book becomes more useful when learners record their own recurring mistakes.</p><div class=\"overflow-x-auto rounded-xl border border-white/10\"><table class=\"min-w-full text-sm\"><thead><tr class=\"bg-white/5\"><th class=\"px-3 py-3 text-left text-gray-400 text-xs\">My usual mistake</th><th class=\"px-3 py-3 text-left text-gray-400 text-xs\">Better version</th><th class=\"px-3 py-3 text-left text-gray-400 text-xs\">Word I keep forgetting</th><th class=\"px-3 py-3 text-left text-gray-400 text-xs\">Sentence I want to keep</th></tr></thead><tbody class=\"divide-y divide-white/10\"><tr><td class=\"px-3 py-4 text-gray-600 italic text-xs\">Tự ghi...</td><td class=\"px-3 py-4 text-gray-600 italic text-xs\">Tự sửa...</td><td class=\"px-3 py-4 text-gray-600 italic text-xs\">Tự ghi...</td><td class=\"px-3 py-4 text-gray-600 italic text-xs\">Tự ghi...</td></tr><tr><td class=\"px-3 py-4\"></td><td class=\"px-3 py-4\"></td><td class=\"px-3 py-4\"></td><td class=\"px-3 py-4\"></td></tr><tr><td class=\"px-3 py-4\"></td><td class=\"px-3 py-4\"></td><td class=\"px-3 py-4\"></td><td class=\"px-3 py-4\"></td></tr><tr><td class=\"px-3 py-4\"></td><td class=\"px-3 py-4\"></td><td class=\"px-3 py-4\"></td><td class=\"px-3 py-4\"></td></tr></tbody></table></div><div class=\"mt-3 p-3 bg-primary/10 border border-primary/20 rounded-xl text-primary text-xs\">💡 Từ nào khó nhớ, hãy gắn nó vào một tình huống thật của bạn thay vì học lẻ.</div></div>"
  }
}
```

---

## 📊 MODULE SUMMARY — Full Block Count

```
Module: Everyday Foundation (Phase 1)
Total: 20 lessons | 143 blocks

LESSON BREAKDOWN:
├── Lesson 1:  Chapter Mission & Overview              (4 blocks)
├── Lesson 2:  Input First — Life Lane                 (5 blocks)
├── Lesson 3:  Input First — Work Lane                 (6 blocks)
├── Lesson 4:  Vocab: weekday · weekend · routine      (9 blocks)
├── Lesson 5:  Vocab: schedule · currently · available (9 blocks)
├── Lesson 6:  Vocab: appointment · deadline · in adv  (10 blocks)
├── Lesson 7:  Vocab Review — All 10 words             (5 blocks)
├── Lesson 8:  Expansion — Days of the Week            (7 blocks)
├── Lesson 9:  Expansion — Months                      (6 blocks)
├── Lesson 10: Expansion — Advanced Time Phrases       (7 blocks)
├── Lesson 11: Natural English & Collocations          (10 blocks)
├── Lesson 12: Grammar — Present Simple                (8 blocks)
├── Lesson 13: Grammar — Present Continuous            (10 blocks)
├── Lesson 14: Grammar — Prepositions ON/IN/AT         (10 blocks)
├── Lesson 15: Pronunciation Box                       (8 blocks)
├── Lesson 16: Practice Ladder (6 Rungs)               (8 blocks)
├── Lesson 17: Retained Practice Set (Bài 1–5)         (9 blocks)
├── Lesson 18: Boosters 1–3                            (7 blocks)
├── Lesson 19: Output Tasks (Final Production)         (3 blocks)
└── Lesson 20: Quick Review, Checkpoint, Error Log     (4 blocks)

BLOCK TYPE BREAKDOWN:
  RICH_TEXT              × 21   (theory, intros, vocab cards, collocation box)
  AUDIO_DICTATION        × 33   (every example sentence from curriculum, TTS only)
  FILL_BLANK             × 22   (word bank, gap fill, collocation, transformation)
  MATCHING_PAIRS         × 14   (vocab→meaning, days, months, collocations)
  SENTENCE_ORDERING      × 13   (all 4 sentences from Bài 3 + grammar practice)
  CATEGORIZATION         × 8    (on/in/at, tenses, weekday/weekend)
  ERROR_IDENTIFICATION   × 15   (grammar errors, preposition errors, collocation errors)
  SPEAKING_PRONUNCIATION × 10   (pronunciation drill, speaking missions, output)
  GRAMMAR_NOTE           × 6    (grammar theory, collocation notes, answer keys)
  WRITING_PROMPT         × 6    (situation tasks, mini missions, output)

⚠️  ZERO URL blocks used (AUDIO_CLIP / VIDEO_PLAYER removed completely)
✅  All AUDIO_DICTATION blocks use ttsText only (no audioUrl)
✅  All SPEAKING_PRONUNCIATION blocks use text + prompt only (no audioUrl)
```

---

> **📌 Ghi chú cho Cursor khi import:**
>
> **Thứ tự seed:**
> 1. Tạo module → lấy `moduleId`
> 2. Tạo lesson 1→20 theo thứ tự, gán `moduleId`, lấy `lessonId`
> 3. Tạo blocks theo từng lesson, dùng `order` field để sort
>
> **Lưu ý kỹ thuật:**
> - `RICH_TEXT`: trường `text` là HTML string với Tailwind CSS — app phải render HTML
> - `AUDIO_DICTATION`: không có `audioUrl` → tự động dùng Web Speech API/TTS từ `ttsText`
> - `SPEAKING_PRONUNCIATION`: trường `text` = câu mẫu TTS đọc; `prompt` = hướng dẫn hiển thị cho user
> - `ERROR_IDENTIFICATION`: `isError: true` + `correction: ""` = xóa từ đó; `correction: "..."` = thay thế bằng từ đúng
> - `CATEGORIZATION`: `categoryId` trong items phải khớp chính xác với `id` trong categories array
