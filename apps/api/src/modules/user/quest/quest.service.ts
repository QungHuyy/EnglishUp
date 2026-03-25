import { QuestModel } from '../../../models/Quest';
import { UserModel } from '../../../models/User';
import { QuestTemplateModel } from '../../../models/QuestTemplate';
import { AppError } from '../../../utils/appError';
import { ErrorCode } from '@englishup/shared-types';

export class QuestService {
  private getTodayString(): string {
     return new Date().toISOString().split('T')[0];
  }

  async getDailyQuests(userId: string) {
     const today = this.getTodayString();
     let questDoc = await QuestModel.findOne({ userId, dateString: today });
     
     if (!questDoc) {
        // Generate new daily quests from QuestTemplateModel
        const templates = await QuestTemplateModel.find({ isActive: true }).limit(3);
        const quests = templates.map((t: any) => ({
           id: t.actionType,
           title: t.title,
           description: t.description,
           target: t.targetAmount,
           progress: 0,
           isCompleted: false,
           hasClaimedReward: false,
           rewardCoins: t.rewardType === 'COINS' ? t.rewardAmount : 0,
           rewardExp: t.rewardType === 'EXP' ? t.rewardAmount : 0
        }));

        if (quests.length === 0) {
           // Fallback if no templates exist
           quests.push(
               { id: 'COMPLETE_LESSON', title: 'Học một bài học mới', description: 'Hoàn thành 1 bài học bất kỳ trong hôm nay.', target: 1, progress: 0, isCompleted: false, hasClaimedReward: false, rewardCoins: 5, rewardExp: 10 },
               { id: 'EARN_EXP', title: 'Thợ săn kinh nghiệm', description: 'Tích luỹ 50 EXP qua các hoạt động học tập.', target: 50, progress: 0, isCompleted: false, hasClaimedReward: false, rewardCoins: 10, rewardExp: 0 },
               { id: 'COMPLETE_QUIZ_PERFECT', title: 'Chuẩn không điểm trừ', description: 'Đạt điểm tuyệt đối 100% trong một bài học.', target: 1, progress: 0, isCompleted: false, hasClaimedReward: false, rewardCoins: 15, rewardExp: 20 }
           );
        }
        
        questDoc = new QuestModel({
           userId,
           dateString: today,
           quests,
           hasClaimedMysteryBox: false
        });
        await questDoc.save();
     }
     
     return questDoc;
  }

  // Hook to incrementally update progress for a specific quest constraint
  async updateProgress(userId: string, questType: string, amount: number = 1) {
     const today = this.getTodayString();
     const questDoc = await QuestModel.findOne({ userId, dateString: today });
     if (!questDoc) return; // Silent return if they haven't generated today's quests

     let isDirty = false;
     for (const q of questDoc.quests) {
         if (q.id === questType && !q.isCompleted) {
             q.progress += amount;
             if (q.progress >= q.target) {
                 q.progress = q.target;
                 q.isCompleted = true;
             }
             isDirty = true;
         }
     }
     if (isDirty) await questDoc.save();
  }

  async claimQuestReward(userId: string, questId: string) {
     const today = this.getTodayString();
     const questDoc = await QuestModel.findOne({ userId, dateString: today });
     if (!questDoc) throw new AppError('Quests not found', 404, ErrorCode.NOT_FOUND);

     const quest = questDoc.quests.find(q => q.id === questId);
     if (!quest) throw new AppError('Quest not found', 404, ErrorCode.NOT_FOUND);
     if (!quest.isCompleted) throw new AppError('Quest not completed', 400, ErrorCode.VALIDATION_ERROR);
     if (quest.hasClaimedReward) throw new AppError('Reward already claimed', 400, ErrorCode.VALIDATION_ERROR);

     // Mark claimed
     quest.hasClaimedReward = true;
     await questDoc.save();

     // Grant EXP/Coins
     await UserModel.findByIdAndUpdate(userId, {
         $inc: { exp: quest.rewardExp, coins: quest.rewardCoins }
     });

     return { expAwarded: quest.rewardExp, coinsAwarded: quest.rewardCoins };
  }

  async claimMysteryBox(userId: string) {
     const today = this.getTodayString();
     const questDoc = await QuestModel.findOne({ userId, dateString: today });
     if (!questDoc) throw new AppError('Quests not found', 404, ErrorCode.NOT_FOUND);

     const allCompleted = questDoc.quests.every(q => q.isCompleted);
     if (!allCompleted) throw new AppError('Finish all quests to open mystery box', 400, ErrorCode.VALIDATION_ERROR);
     if (questDoc.hasClaimedMysteryBox) throw new AppError('Mystery box already claimed', 400, ErrorCode.VALIDATION_ERROR);

     questDoc.hasClaimedMysteryBox = true;
     await questDoc.save();

     // Random reward for Mystery Box
     const bonusCoins = Math.floor(Math.random() * 30) + 20; // 20-50 coins
     const bonusExp = Math.floor(Math.random() * 50) + 50; // 50-100 exp

     await UserModel.findByIdAndUpdate(userId, {
         $inc: { exp: bonusExp, coins: bonusCoins }
     });

     return { bonusCoins, bonusExp };
  }
}

export const questService = new QuestService();
