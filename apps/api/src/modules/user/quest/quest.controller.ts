import { Request, Response, NextFunction } from 'express';
import { questService } from './quest.service';

export const getDailyQuests = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.userId;
    const quests = await questService.getDailyQuests(userId);
    res.status(200).json({ success: true, data: quests });
  } catch (err) { next(err); }
};

export const claimQuestReward = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.userId;
    const questId = req.params.questId as string;
    const reward = await questService.claimQuestReward(userId, questId);
    res.status(200).json({ success: true, data: reward });
  } catch (err) { next(err); }
};

export const claimMysteryBox = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.userId;
    const reward = await questService.claimMysteryBox(userId);
    res.status(200).json({ success: true, data: reward });
  } catch (err) { next(err); }
};
