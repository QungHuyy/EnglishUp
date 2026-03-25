import mongoose, { Schema, Document } from 'mongoose';
import { AiChatSession as IAiChatSession, AiChatMessage } from '@englishup/shared-types';

export interface AiChatSessionDocument extends Omit<IAiChatSession, '_id'>, Document {
  _id: mongoose.Types.ObjectId;
}

const AiChatMessageSchema = new Schema<AiChatMessage>({
  role: { type: String, enum: ['user', 'model'], required: true },
  content: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
}, { _id: false });

const aiChatSessionSchema = new Schema<AiChatSessionDocument>(
  {
    userId: { type: String, required: true, index: true },
    lessonId: { type: String, required: true, index: true },
    messages: { type: [AiChatMessageSchema], default: [] },
  },
  { timestamps: true }
);

// Composite index to quickly find a user's session for a specific lesson
aiChatSessionSchema.index({ userId: 1, lessonId: 1 }, { unique: true });

export const AiChatSession = mongoose.model<AiChatSessionDocument>('AiChatSession', aiChatSessionSchema);
