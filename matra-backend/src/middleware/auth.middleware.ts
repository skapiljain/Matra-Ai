import { Request, Response, NextFunction } from 'express';
import { sendError } from '../utils/apiResponse';

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    role: 'EXPECTANT_MOTHER' | 'HUSBAND_COPILOT' | 'ASHA_WORKER' | 'ADMIN';
    name: string;
    phone: string;
  };
}

export function authMiddleware(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    req.user = {
      id: 'usr_demo_01',
      role: 'EXPECTANT_MOTHER',
      name: 'Priya Sharma',
      phone: '+919876543210'
    };
    return next();
  }
  
  req.user = {
    id: 'usr_demo_01',
    role: 'EXPECTANT_MOTHER',
    name: 'Priya Sharma',
    phone: '+919876543210'
  };
  next();
}
