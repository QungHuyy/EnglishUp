import { z } from 'zod';

export const getLessonSchema = z.object({
  params: z.object({
    lessonId: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid Lesson ID'),
  }),
});

export const lessonEventSchema = z.object({
  params: z.object({
    lessonId: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid Lesson ID'),
  }),
  body: z.object({
    eventType: z.enum([
      'VIDEO_WATCHED', 
      'AUDIO_LISTENED', 
      'BLOCK_COMPLETED', 
      'SCROLL_DEPTH',
      'TIME_SPENT',
      'COMPLETE_LESSON'
    ]),
    data: z.record(z.any()),
  })
});
