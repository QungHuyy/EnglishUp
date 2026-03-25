import mongoose, { Schema, Document } from 'mongoose';
import { UserRole, UserStatus } from '@englishup/shared-types';

export interface IUser extends Document {
  role: UserRole;
  status: UserStatus;
  fullName: string;
  email: string;
  passwordHash: string;
  avatarUrl?: string;
  targetLevel?: string;
  enrollments?: Array<{
    courseId: mongoose.Types.ObjectId;
    enrolledAt: Date;
    status: 'ACTIVE' | 'COMPLETED' | 'DROPPED';
    lastLessonId?: mongoose.Types.ObjectId;
  }>;
  preferences?: {
    uiLanguage?: 'en' | 'vi';
    dailyGoalMinutes?: number;
    autoplay?: boolean;
    subtitleDefault?: boolean;
  };
  exp: number;
  coins: number;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate?: Date;
  unlockedItems?: string[];
  lastLoginAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const enrollmentSchema = new Schema(
  {
    courseId: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
    enrolledAt: { type: Date, default: Date.now },
    status: { type: String, enum: ['ACTIVE', 'COMPLETED', 'DROPPED'], default: 'ACTIVE' },
    lastLessonId: { type: Schema.Types.ObjectId, ref: 'Lesson' },
  },
  { _id: false }
);

const preferencesSchema = new Schema(
  {
    uiLanguage: { type: String, enum: ['en', 'vi'], default: 'vi' },
    dailyGoalMinutes: { type: Number, default: 15 },
    autoplay: { type: Boolean, default: true },
    subtitleDefault: { type: Boolean, default: true },
  },
  { _id: false }
);

const userSchema = new Schema<IUser>(
  {
    role: {
      type: String,
      enum: Object.values(UserRole),
      default: UserRole.USER,
      required: true,
    },
    status: {
      type: String,
      enum: Object.values(UserStatus),
      default: UserStatus.ACTIVE,
      required: true,
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: {
      type: String,
      required: true,
      select: false, // Don't return in queries by default
    },
    avatarUrl: String,
    targetLevel: String,
    enrollments: [enrollmentSchema],
    preferences: preferencesSchema,
    exp: { type: Number, default: 0 },
    coins: { type: Number, default: 0 },
    currentStreak: { type: Number, default: 0 },
    longestStreak: { type: Number, default: 0 },
    lastActiveDate: Date,
    unlockedItems: [{ type: String }],
    lastLoginAt: Date,
  },
  {
    timestamps: true,
  }
);

// Removed explicit email index to prevent Mongoose duplicate index warning

export const UserModel = mongoose.model<IUser>('User', userSchema);
