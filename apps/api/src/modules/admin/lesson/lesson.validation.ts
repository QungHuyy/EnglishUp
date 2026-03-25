import { z } from 'zod';
import { LessonType, LessonStatus, BlockType, CompletionConditionType } from '@englishup/shared-types';

const contentBlockSchema = z.object({
  blockId: z.string().min(1),
  type: z.nativeEnum(BlockType),
  orderIndex: z.number().int().min(0),
  required: z.boolean().default(true),
  title: z.string().optional(),
  data: z.record(z.unknown()).default({}),
  mediaRefs: z.array(z.string()).optional()
});

const completionConditionSchema = z.object({
  type: z.nativeEnum(CompletionConditionType),
  value: z.number().optional()
});

const aiConfigSchema = z.object({
  chatbotEnabled: z.boolean().optional(),
  speakingEnabled: z.boolean().optional(),
  writingFeedbackEnabled: z.boolean().optional(),
  suggestedPrompts: z.array(z.string()).optional(),
  systemPrompt: z.string().optional(),
  scenarioRefs: z.array(z.string()).optional()
});

export const createLessonSchema = z.object({
  body: z.object({
    moduleId: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid module ID'),
    courseId: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid course ID'),
    title: z.string().min(3, 'Title must be at least 3 characters'),
    type: z.nativeEnum(LessonType),
    orderIndex: z.number().int().min(0).optional(),
    status: z.nativeEnum(LessonStatus).default(LessonStatus.DRAFT),
    blocks: z.array(contentBlockSchema).optional(),
    completionPolicy: z.object({
      mode: z.enum(['ALL_REQUIRED', 'ANY']).default('ALL_REQUIRED'),
      conditions: z.array(completionConditionSchema)
    }).optional(),
    aiConfig: aiConfigSchema.optional()
  })
});

export const updateLessonSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid lesson ID'),
  }),
  body: z.object({
    title: z.string().min(3).optional(),
    type: z.nativeEnum(LessonType).optional(),
    status: z.nativeEnum(LessonStatus).optional(),
    blocks: z.array(contentBlockSchema).optional(),
    completionPolicy: z.object({
      mode: z.enum(['ALL_REQUIRED', 'ANY']),
      conditions: z.array(completionConditionSchema)
    }).optional(),
    aiConfig: aiConfigSchema.optional()
  }).refine(data => Object.keys(data).length > 0, 'No updates provided')
});

export const lessonIdSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid lesson ID'),
  }),
});

export const reorderLessonsSchema = z.object({
  body: z.object({
    moduleId: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid module ID'),
    orderedIds: z.array(z.string().regex(/^[0-9a-fA-F]{24}$/)).nonempty('Must provide at least one lesson ID'),
  }),
});
