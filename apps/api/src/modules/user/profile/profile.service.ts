import { UserModel } from '../../../models/User';

export class UserProfileService {
  async getLeaderboard(limit: number = 20) {
    const topUsers = await UserModel.find({ status: 'ACTIVE' })
      .select('fullName avatarUrl exp coins currentStreak longestStreak targetLevel')
      .sort({ exp: -1 })
      .limit(limit)
      .lean();
    return topUsers;
  }
}

export const userProfileService = new UserProfileService();
