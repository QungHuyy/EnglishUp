import mongoose, { Document, Schema } from 'mongoose';
import { ProgressStatus } from '@englishup/shared-types';

export interface IProgress extends Document {
  userId: mongoose.Types.ObjectId;
  courseId: mongoose.Types.ObjectId;
  moduleId?: mongoose.Types.ObjectId;
  lessonId?: mongoose.Types.ObjectId;
  status: ProgressStatus;
  completionPercent: number;
  metrics: {
    readPercent?: number;
    watchPercent?: number;
    audioPercent?: number;
    requiredBlocksCompleted?: number;
    requiredBlocksTotal?: number;
    speakingSeconds?: number;
    writingSubmitted?: number;
    studySeconds?: number;
  };
  passedBlocks?: string[];
  resumeState?: {
    videoTime?: number;
    audioTime?: number;
    scrollAnchor?: string;
    lastBlockId?: string;
  };
  eventVersion: number;
  startedAt?: Date;
  completedAt?: Date;
  lastAccessedAt?: Date;
}

const progressSchema = new Schema<IProgress>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    courseId: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
    moduleId: { type: Schema.Types.ObjectId, ref: 'Module' },
    lessonId: { type: Schema.Types.ObjectId, ref: 'Lesson' },
    status: {
      type: String,
      enum: Object.values(ProgressStatus),
      default: ProgressStatus.NOT_STARTED,
      required: true,
    },
    completionPercent: { type: Number, default: 0, min: 0, max: 100 },
    metrics: {
      readPercent: { type: Number, default: 0 },
      watchPercent: { type: Number, default: 0 },
      audioPercent: { type: Number, default: 0 },
      requiredBlocksCompleted: { type: Number, default: 0 },
      requiredBlocksTotal: { type: Number, default: 0 },
      speakingSeconds: { type: Number, default: 0 },
      writingSubmitted: { type: Number, default: 0 },
      studySeconds: { type: Number, default: 0 },
    },
    passedBlocks: [{ type: String }],
    resumeState: {
      videoTime: Number,
      audioTime: Number,
      scrollAnchor: String,
      lastBlockId: String,
    },
    eventVersion: { type: Number, default: 0 },
    startedAt: Date,
    completedAt: Date,
    lastAccessedAt: Date,
  },
  {
    timestamps: true,
  }
);

// Indexes for fast querying
progressSchema.index({ userId: 1, lessonId: 1 }, { unique: true, partialFilterExpression: { lessonId: { $type: "objectId" } } });
progressSchema.index({ userId: 1, courseId: 1, status: 1 });
progressSchema.index({ lastAccessedAt: -1 });

export const Progress = mongoose.model<IProgress>('Progress', progressSchema);
