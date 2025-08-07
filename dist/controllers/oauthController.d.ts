import { Request, Response, NextFunction } from 'express';
import { Logger } from 'winston';
export declare class OauthController {
    private logger;
    constructor(logger: Logger);
    login: (req: Request, res: Response, next: NextFunction) => Promise<any>;
    redirect: (req: Request, res: Response, next: NextFunction) => Promise<any>;
}
