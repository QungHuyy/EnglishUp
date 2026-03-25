import { UserModel } from '../../../models/User';
import { StoreItemModel } from '../../../models/StoreItem';
import { AppError } from '../../../utils/appError';
import { ErrorCode } from '@englishup/shared-types';

export class StoreService {
  async getStoreItems(userId: string) {
    const user = await UserModel.findById(userId).select('unlockedItems coins');
    if (!user) throw new AppError('User not found', 404, ErrorCode.NOT_FOUND);

    const unlocked = user.unlockedItems || [];
    const STORE_ITEMS = await StoreItemModel.find({ isActive: true });
    
    return {
      coins: user.coins || 0,
      items: STORE_ITEMS.map((item: any) => ({
        id: item._id,
        type: item.type,
        title: item.title,
        description: item.description,
        imageUrl: item.imageUrl,
        price: item.price,
        isUnlocked: unlocked.includes(item._id.toString())
      }))
    };
  }

  async purchaseItem(userId: string, itemId: string) {
    const user = await UserModel.findById(userId);
    if (!user) throw new AppError('User not found', 404, ErrorCode.NOT_FOUND);

    const item = await StoreItemModel.findById(itemId);
    if (!item) throw new AppError('Item not found', 404, ErrorCode.NOT_FOUND);

    if (!user.unlockedItems) user.unlockedItems = [];
    if (user.unlockedItems.includes(itemId)) {
      throw new AppError('Item already unlocked', 400, ErrorCode.VALIDATION_ERROR);
    }

    if ((user.coins || 0) < item.price) {
      throw new AppError('Not enough coins', 400, ErrorCode.VALIDATION_ERROR);
    }

    user.coins -= item.price;
    user.unlockedItems.push(itemId);
    await user.save();

    return { success: true, newCoinBalance: user.coins };
  }
}

export const storeService = new StoreService();
