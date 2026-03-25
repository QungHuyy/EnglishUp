import { Request, Response, NextFunction } from 'express';
import { storeService } from './store.service';

export const getStoreItems = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.userId;
    const data = await storeService.getStoreItems(userId);
    res.status(200).json({ success: true, data });
  } catch (err) { next(err); }
};

export const purchaseItem = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user!.userId;
    const itemId = req.params.itemId as string;
    const result = await storeService.purchaseItem(userId, itemId);
    res.status(200).json({ success: true, data: result });
  } catch (err) { next(err); }
};
