import mongoose, { Schema, Document } from 'mongoose';

export interface IQuest extends Document {
  userId: mongoose.Types.ObjectId;
  dateString: string; // "YYYY-MM-DD" format
  quests: Array<{
    id: string; // e.g., 'COMPLETE_1_LESSON'
    title: string;
    description: string;
    target: number;
    progress: number;
    isCompleted: boolean;
    hasClaimedReward: boolean;
    rewardCoins: number;
    rewardExp: number;
  }>;
  hasClaimedMysteryBox: boolean;
}

const questItemSchema = new Schema({
  id: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  target: { type: Number, required: true },
  progress: { type: Number, default: 0 },
  isCompleted: { type: Boolean, default: false },
  hasClaimedReward: { type: Boolean, default: false },
  rewardCoins: { type: Number, default: 0 },
  rewardExp: { type: Number, default: 0 },
}, { _id: false });

const questSchema = new Schema<IQuest>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  dateString: { type: String, required: true, index: true },
  quests: [questItemSchema],
  hasClaimedMysteryBox: { type: Boolean, default: false }
}, { timestamps: true });

questSchema.index({ userId: 1, dateString: 1 }, { unique: true });

export const QuestModel = mongoose.model<IQuest>('Quest', questSchema);
