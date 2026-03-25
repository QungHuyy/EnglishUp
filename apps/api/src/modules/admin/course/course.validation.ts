import { z } from 'zod';
import { TargetLevel, CourseStatus, LearningPolicy, SkillTag } from '@englishup/shared-types';

export const createCourseSchema = z.object({
  body: z.object({
    title: z.string().min(3, 'Title must be at least 3 characters'),
    shortDescription: z.string().min(10, 'Short description is required'),
    description: z.string().optional(),
    level: z.nativeEnum(TargetLevel),
    skillTags: z.array(z.nativeEnum(SkillTag)).optional(),
    learningObjectives: z.array(z.string()).optional(),
    prerequisites: z.array(z.string()).optional(),
    estimatedHours: z.number().positive().optional(),
    learningPolicy: z.nativeEnum(LearningPolicy).default(LearningPolicy.FREE),
    status: z.nativeEnum(CourseStatus).default(CourseStatus.DRAFT),
  }),
});

export const updateCourseSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid course ID'),
  }),
  body: z.object({
    title: z.string().min(3).optional(),
    shortDescription: z.string().min(10).optional(),
    description: z.string().optional(),
    level: z.nativeEnum(TargetLevel).optional(),
    skillTags: z.array(z.nativeEnum(SkillTag)).optional(),
    learningObjectives: z.array(z.string()).optional(),
    prerequisites: z.array(z.string()).optional(),
    estimatedHours: z.number().positive().optional(),
    learningPolicy: z.nativeEnum(LearningPolicy).optional(),
    status: z.nativeEnum(CourseStatus).optional(),
    thumbnailUrl: z.string().url().optional(),
  }).refine(data => Object.keys(data).length > 0, 'No updates provided'),
});

export const courseIdSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid course ID'),
  }),
});
