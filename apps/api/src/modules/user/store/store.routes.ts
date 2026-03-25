import { Router } from 'express';
import { authenticate } from '../../../middleware/auth';
import * as storeController from './store.controller';

const router = Router();
router.use(authenticate);

router.get('/', storeController.getStoreItems);
router.post('/:itemId/purchase', storeController.purchaseItem);

export { router as userStoreRoutes };
