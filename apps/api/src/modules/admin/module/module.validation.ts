import { z } from 'zod';
import { CourseStatus, LearningPolicy } from '@englishup/shared-types';

export const createModuleSchema = z.object({
  body: z.object({
    courseId: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid course ID'),
    title: z.string().min(3, 'Title must be at least 3 characters'),
    description: z.string().optional(),
    orderIndex: z.number().int().min(0).optional(),
    learningPolicy: z.nativeEnum(LearningPolicy).optional(),
    status: z.nativeEnum(CourseStatus).default(CourseStatus.DRAFT),
  }),
});

export const updateModuleSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid module ID'),
  }),
  body: z.object({
    title: z.string().min(3).optional(),
    description: z.string().optional(),
    learningPolicy: z.nativeEnum(LearningPolicy).optional(),
    status: z.nativeEnum(CourseStatus).optional(),
  }).refine(data => Object.keys(data).length > 0, 'No updates provided'),
});

export const moduleIdSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid module ID'),
  }),
});

export const reorderModulesSchema = z.object({
  body: z.object({
    courseId: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid course ID'),
    orderedIds: z.array(z.string().regex(/^[0-9a-fA-F]{24}$/)).nonempty('Must provide at least one module ID'),
  }),
});
