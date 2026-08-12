import { Request, Response, NextFunction } from 'express';
import { sendError } from '../utils/apiResponse';

export function errorHandlerMiddleware(err: any, req: Request, res: Response, next: NextFunction) {
  console.error('[Error Middleware]:', err);
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';
  return sendError(res, message, err.toString(), status);
}
