import { LessonModel } from '../../../models/Lesson';
import { Progress } from '../../../models/Progress';
import { questService } from '../quest/quest.service';
import { UserModel } from '../../../models/User';
import { SystemSettingModel } from '../../../models/SystemSetting';
import { AppError } from '../../../utils/appError';
import { ErrorCode, ProgressStatus, BlockType } from '@englishup/shared-types';

export class UserLessonService {
  async getLesson(lessonId: string, userId: string) {
    const lesson = await LessonModel.findOne({ _id: lessonId, status: 'PUBLISHED' }).lean();
    if (!lesson) {
      throw new AppError('Lesson not found', 404, ErrorCode.NOT_FOUND);
    }

    let progress = await Progress.findOne({ userId, lessonId }).lean();
    if (!progress) {
      const newProgress = new Progress({
        userId,
        lessonId,
        courseId: lesson.courseId,
        status: ProgressStatus.IN_PROGRESS,
        metrics: {},
        passedBlocks: [],
        startedAt: new Date(),
        lastAccessedAt: new Date()
      });
      await newProgress.save();
      progress = newProgress.toObject() as any;
    } else {
      // Update lastAccessedAt
      await Progress.updateOne({ _id: progress._id }, { lastAccessedAt: new Date() });
    }

    return { lesson, progress };
  }

  async processEvent(lessonId: string, userId: string, eventType: string, data: any) {
     const progress = await Progress.findOne({ userId, lessonId });
     if (!progress) throw new AppError('Progress not found', 404, ErrorCode.NOT_FOUND);

     if (eventType === 'BLOCK_COMPLETED' && data.blockId) {
        // Use the model's passedBlocks field (top-level array)
        if (!progress.passedBlocks) progress.passedBlocks = [];
        if (!progress.passedBlocks.includes(data.blockId)) {
            progress.passedBlocks.push(data.blockId);
        }
     } else if (eventType === 'COMPLETE_LESSON') {
         if (progress.status !== ProgressStatus.COMPLETED) {
             progress.status = ProgressStatus.COMPLETED;
             progress.completedAt = new Date();

             // Gamification: Award EXP, Coins and update Streaks
             const user = await UserModel.findById(userId);
             if (user) {
                 const expSetting = await SystemSettingModel.findOne({ key: 'exp_per_lesson' });
                 const coinsSetting = await SystemSettingModel.findOne({ key: 'coins_per_perfect_quiz' });
                 
                 const EXP_REWARD = expSetting?.value || 10;
                 const COIN_REWARD = coinsSetting?.value || 5;

                 user.exp = (user.exp || 0) + EXP_REWARD;
                 
                 const today = new Date();
                 const lastActive = user.lastActiveDate;
                 
                 if (!lastActive) {
                     user.currentStreak = 1;
                 } else {
                     const getStartOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
                     const todayStart = getStartOfDay(today);
                     const lastActiveStart = getStartOfDay(new Date(lastActive));
                     const diffDays = Math.round((todayStart.getTime() - lastActiveStart.getTime()) / (1000 * 60 * 60 * 24));
                     
                     if (diffDays === 1) {
                         user.currentStreak = (user.currentStreak || 0) + 1;
                     } else if (diffDays > 1) {
                         user.currentStreak = 1; // Reset streak
                     }
                 }
                 user.longestStreak = Math.max(user.longestStreak || 0, user.currentStreak || 0);
                 user.lastActiveDate = today;
                 
                 if (data.isPerfect) {
                     user.coins = (user.coins || 0) + COIN_REWARD;
                     await questService.updateProgress(userId, 'COMPLETE_QUIZ_PERFECT', 1);
                 }
                 
                 await user.save();
                 
                 // Update quest progresses
                 await questService.updateProgress(userId, 'COMPLETE_LESSON', 1);
                 await questService.updateProgress(userId, 'EARN_EXP', EXP_REWARD);
             }
         }
     } else if (eventType === 'VIDEO_WATCHED' || eventType === 'AUDIO_LISTENED') {
         if (data.blockId) {
           if (!progress.passedBlocks) progress.passedBlocks = [];
           if (!progress.passedBlocks.includes(data.blockId)) {
               progress.passedBlocks.push(data.blockId);
           }
         }
     }

     progress.lastAccessedAt = new Date();
     await progress.save();
     return progress;
  }
}

export const userLessonService = new UserLessonService();
