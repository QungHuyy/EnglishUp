import mongoose, { Schema, Document, Types } from 'mongoose';
import { Course, TargetLevel, CourseStatus, LearningPolicy, SkillTag } from '@englishup/shared-types';

export interface ICourse extends Omit<Course, '_id' | 'createdBy'>, Document {
  createdBy: Types.ObjectId;
}

const courseSchema = new Schema<ICourse>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    shortDescription: { type: String, required: true },
    description: { type: String },
    level: { 
      type: String, 
      enum: Object.values(TargetLevel),
      required: true 
    },
    skillTags: [{ 
      type: String, 
      enum: Object.values(SkillTag)
    }],
    learningObjectives: [{ type: String }],
    prerequisites: [{ type: String }],
    thumbnailUrl: { type: String },
    estimatedHours: { type: Number },
    learningPolicy: { 
      type: String, 
      enum: Object.values(LearningPolicy),
      default: LearningPolicy.FREE,
      required: true 
    },
    status: { 
      type: String, 
      enum: Object.values(CourseStatus),
      default: CourseStatus.DRAFT,
      required: true 
    },
    moduleCountCache: { type: Number, default: 0 },
    lessonCountCache: { type: Number, default: 0 },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    publishedAt: { type: Date }
  },
  {
    timestamps: true,
  }
);

// Indexes
courseSchema.index({ status: 1 });
courseSchema.index({ level: 1 });
courseSchema.index({ tags: 1 });

export const CourseModel = mongoose.model<ICourse>('Course', courseSchema);
