import mongoose, { Schema, Document, Types } from 'mongoose';
import { CourseStatus, LearningPolicy } from '@englishup/shared-types';

export interface IModule extends Document {
  courseId: Types.ObjectId;
  title: string;
  description?: string;
  orderIndex: number;
  learningPolicy?: LearningPolicy;
  status: CourseStatus;
  createdAt: string;
  updatedAt: string;
}

const moduleSchema = new Schema<IModule>(
  {
    courseId: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
    title: { type: String, required: true },
    description: { type: String },
    orderIndex: { type: Number, required: true },
    learningPolicy: { 
      type: String, 
      enum: Object.values(LearningPolicy),
      default: LearningPolicy.FREE
    },
    status: { 
      type: String, 
      enum: Object.values(CourseStatus),
      default: CourseStatus.DRAFT,
      required: true 
    }
  },
  {
    timestamps: true,
  }
);

// Indexes
moduleSchema.index({ courseId: 1, orderIndex: 1 });

export const ModuleModel = mongoose.model<IModule>('Module', moduleSchema);
