import mongoose, { Schema, Document, Types } from 'mongoose';
import { LessonType, LessonStatus, BlockType, CompletionConditionType } from '@englishup/shared-types';

// We define raw interfaces matching shared-types to avoid complex Omit mapping with mongoose Document
export interface ILesson extends Document {
  moduleId: Types.ObjectId;
  courseId: Types.ObjectId;
  title: string;
  type: LessonType;
  orderIndex: number;
  status: LessonStatus;
  blocks: any[]; // Defined loosely for now, validated in code/schema below
  completionPolicy: {
    mode: 'ALL_REQUIRED' | 'ANY';
    conditions: {
      type: CompletionConditionType;
      value?: number;
    }[];
  };
  aiConfig: {
    chatbotEnabled?: boolean;
    speakingEnabled?: boolean;
    writingFeedbackEnabled?: boolean;
    suggestedPrompts?: string[];
    systemPrompt?: string;
    scenarioRefs?: string[];
  };
  createdAt: string;
  updatedAt: string;
}

const contentBlockSchema = new Schema({
  blockId: { type: String, required: true },
  type: { type: String, enum: Object.values(BlockType), required: true },
  orderIndex: { type: Number, required: true },
  required: { type: Boolean, default: true },
  title: { type: String },
  data: { type: Schema.Types.Mixed, default: {} },
  mediaRefs: [{ type: String }]
}, { _id: false });

const lessonSchema = new Schema<ILesson>(
  {
    moduleId: { type: Schema.Types.ObjectId, ref: 'Module', required: true },
    courseId: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
    title: { type: String, required: true },
    type: { 
      type: String, 
      enum: Object.values(LessonType),
      required: true 
    },
    orderIndex: { type: Number, required: true },
    status: { 
      type: String, 
      enum: Object.values(LessonStatus),
      default: LessonStatus.DRAFT,
      required: true 
    },
    blocks: [contentBlockSchema],
    completionPolicy: {
      mode: { type: String, enum: ['ALL_REQUIRED', 'ANY'], default: 'ALL_REQUIRED' },
      conditions: [{
        type: { type: String, enum: Object.values(CompletionConditionType) },
        value: { type: Number }
      }]
    },
    aiConfig: {
      chatbotEnabled: { type: Boolean, default: false },
      speakingEnabled: { type: Boolean, default: false },
      writingFeedbackEnabled: { type: Boolean, default: false },
      suggestedPrompts: [{ type: String }],
      systemPrompt: { type: String },
      scenarioRefs: [{ type: String }]
    }
  },
  {
    timestamps: true,
  }
);

// Indexes
lessonSchema.index({ moduleId: 1, orderIndex: 1 });
lessonSchema.index({ courseId: 1 });

export const LessonModel = mongoose.model<ILesson>('Lesson', lessonSchema);
