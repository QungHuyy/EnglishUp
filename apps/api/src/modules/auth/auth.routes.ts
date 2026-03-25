import { Router } from 'express';
import { authController } from './auth.controller';
import { authenticate, checkAccountStatus } from '../../middleware/auth';

const router = Router();

// Public routes
router.post('/register', (req, res, next) => authController.register(req, res, next));
router.post('/login', (req, res, next) => authController.login(req, res, next));
router.post('/refresh', (req, res, next) => authController.refresh(req, res, next));

// Protected routes
router.post('/logout', authenticate, (req, res, next) => authController.logout(req, res, next));
router.get('/me', authenticate, checkAccountStatus, (req, res, next) => authController.getMe(req, res, next));
router.post('/change-password', authenticate, checkAccountStatus, (req, res, next) => authController.changePassword(req, res, next));

export default router;
