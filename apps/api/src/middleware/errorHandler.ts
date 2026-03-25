import { Request, Response, NextFunction } from 'express';
import { ErrorCode } from '@englishup/shared-types';
import { AppError } from '../utils/appError';
import { sendError } from '../utils/apiResponse';
import { ZodError } from 'zod';

export function errorHandler(err: Error, req: Request, res: Response, _next: NextFunction): void {
  console.error(`[${req.requestId}] Error:`, err.message);

  // Zod validation errors
  if (err instanceof ZodError) {
    const message = err.errors.map((e) => `${e.path.join('.')}: ${e.message}`).join('; ');
    sendError(res, message, ErrorCode.VALIDATION_ERROR, 400);
    return;
  }

  // Custom AppError
  if (err instanceof AppError) {
    sendError(res, err.message, err.errorCode, err.statusCode);
    return;
  }

  // MongoDB duplicate key error
  if ((err as any).code === 11000) {
    const field = Object.keys((err as any).keyPattern || {})[0] || 'field';
    sendError(res, `${field} already exists`, ErrorCode.VALIDATION_ERROR, 409);
    return;
  }

  // Default / unknown error
  sendError(
    res,
    process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message,
    ErrorCode.INTERNAL_ERROR,
    500
  );
}
