import { Request, Response, NextFunction } from 'express';
import { ErrorCode, UserRole } from '@englishup/shared-types';
import { verifyAccessToken } from '../utils/jwt';
import { sendError } from '../utils/apiResponse';
import { UserModel } from '../models/User';

declare global {
  namespace Express {
    interface Request {
      user?: {
        userId: string;
        role: string;
      };
    }
  }
}

export function authenticate(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    sendError(res, 'Access token is required', ErrorCode.AUTH_UNAUTHORIZED, 401);
    return;
  }

  const token = authHeader.split(' ')[1];

  try {
    const payload = verifyAccessToken(token);
    req.user = payload;
    next();
  } catch (error: any) {
    if (error.name === 'TokenExpiredError') {
      sendError(res, 'Access token has expired', ErrorCode.AUTH_TOKEN_EXPIRED, 401);
    } else {
      sendError(res, 'Invalid access token', ErrorCode.AUTH_TOKEN_INVALID, 401);
    }
  }
}

export function optionalAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next();
  }

  const token = authHeader.split(' ')[1];

  try {
    const payload = verifyAccessToken(token);
    req.user = payload;
  } catch (error) {
    // Ignore error for optional auth, treat as guest
  }
  next();
}

export function authorize(...roles: UserRole[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      sendError(res, 'Authentication required', ErrorCode.AUTH_UNAUTHORIZED, 401);
      return;
    }

    if (!roles.includes(req.user.role as UserRole)) {
      sendError(res, 'You do not have permission to access this resource', ErrorCode.AUTH_FORBIDDEN, 403);
      return;
    }

    next();
  };
}

export async function checkAccountStatus(req: Request, res: Response, next: NextFunction): Promise<void> {
  if (!req.user) {
    next();
    return;
  }

  try {
    const user = await UserModel.findById(req.user.userId).select('status').lean();
    if (!user) {
      sendError(res, 'User not found', ErrorCode.NOT_FOUND, 404);
      return;
    }

    if (user.status === 'SUSPENDED') {
      sendError(res, 'Your account has been suspended', ErrorCode.AUTH_ACCOUNT_SUSPENDED, 403);
      return;
    }

    next();
  } catch (error) {
    next(error);
  }
}
