import mongoose, { Schema, Document } from 'mongoose';

export enum QuestActionType {
  COMPLETE_LESSON = 'COMPLETE_LESSON',
  EARN_EXP = 'EARN_EXP',
  EARN_COINS = 'EARN_COINS',
  COMPLETE_QUIZ_PERFECT = 'COMPLETE_QUIZ_PERFECT'
}

export interface IQuestTemplate extends Document {
  title: string;
  description: string;
  actionType: QuestActionType;
  targetAmount: number;
  rewardType: 'EXP' | 'COINS';
  rewardAmount: number;
  isActive: boolean;
}

const questTemplateSchema = new Schema<IQuestTemplate>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    actionType: { type: String, enum: Object.values(QuestActionType), required: true },
    targetAmount: { type: Number, required: true, min: 1 },
    rewardType: { type: String, enum: ['EXP', 'COINS'], required: true },
    rewardAmount: { type: Number, required: true, min: 1 },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export const QuestTemplateModel = mongoose.model<IQuestTemplate>('QuestTemplate', questTemplateSchema);
