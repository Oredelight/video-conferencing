import { Request, Response, NextFunction } from 'express';


export const tempAuthBypass = (req: Request, res: Response, next: NextFunction) => {
  
  (req as any).user = {
    _id: '507f1f77bcf86cd799439011', 
    email: 'test@example.com',
    firstName: 'Test',
    lastName: 'User',
    accountType: 'basic',
    isActivated: true
  };
  
  next();
};