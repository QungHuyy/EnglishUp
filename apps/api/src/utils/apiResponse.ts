import { Response } from 'express';
import { ApiResponse } from '@englishup/shared-types';

export function sendSuccess<T>(
  res: Response,
  data: T,
  message?: string,
  statusCode = 200
): void {
  const response: ApiResponse<T> = {
    success: true,
    message: message || undefined,
    data,
    errorCode: null,
    meta: {
      requestId: (res.req as any).requestId || 'unknown',
      timestamp: new Date().toISOString(),
    },
  };
  res.status(statusCode).json(response);
}

export function sendError(
  res: Response,
  message: string,
  errorCode: string,
  statusCode = 400
): void {
  const response: ApiResponse<null> = {
    success: false,
    message,
    data: null as any,
    errorCode,
    meta: {
      requestId: (res.req as any).requestId || 'unknown',
      timestamp: new Date().toISOString(),
    },
  };
  res.status(statusCode).json(response);
}
