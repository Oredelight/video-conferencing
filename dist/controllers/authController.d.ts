import { Request, Response, NextFunction } from 'express';
import { Logger } from 'winston';
import { AuthService } from 'services/authService';
export declare class AuthController {
    private authService;
    private logger;
    constructor(authService: AuthService, logger: Logger);
    login: (req: Request, res: Response, next: NextFunction) => Promise<any>;
    register: (req: Request, res: Response, next: NextFunction) => Promise<any>;
    verifyEmail: (req: Request, res: Response, next: NextFunction) => Promise<any>;
    createAccount: (req: Request, res: Response, next: NextFunction) => Promise<any>;
    initiatePasswordReset: (req: Request, res: Response, next: NextFunction) => Promise<any>;
    verifyPasswordResetToken: (req: Request, res: Response, next: NextFunction) => Promise<any>;
    resetPassword: (req: Request, res: Response, next: NextFunction) => Promise<any>;
}
