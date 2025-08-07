import { LoggerService } from 'config/winston.logger';
import { IAuthToken } from "models/AuthToken";
import { Types } from 'mongoose';
import { IUser } from "models/User";
export declare class AuthTokenRepository {
    private logger;
    constructor(logger: LoggerService);
    findTokenByUserId(userId: Types.ObjectId): Promise<IAuthToken | null>;
    findByToken(token: string): Promise<IAuthToken | null>;
    createToken(user: IUser): Promise<IAuthToken>;
    invalidateToken(token: string): Promise<void>;
    validateToken(token: IAuthToken, user: IUser): Promise<boolean>;
}
