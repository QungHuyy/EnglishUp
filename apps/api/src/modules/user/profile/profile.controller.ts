import { Request, Response, NextFunction } from 'express';
import { userProfileService } from './profile.service';

export const getLeaderboard = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const limit = parseInt(req.query.limit as string) || 20;
    const leaderboard = await userProfileService.getLeaderboard(limit);
    
    res.status(200).json({
      success: true,
      data: leaderboard,
      meta: {
        timestamp: new Date().toISOString(),
        requestId: (req as any).requestId,
      },
    });
  } catch (err) {
    next(err);
  }
};
