import { JwtPayload } from 'jsonwebtoken';
import { IUser } from 'models/User';
export declare class JwtService {
    secret: string;
    expiresIn: number;
    refreshExpiresIn: number;
    constructor();
    generateToken: (payload: IUser, expiresIn?: number) => Promise<string>;
    generateRefreshToken: (payload: IUser) => Promise<string>;
    extractPayload: (token: string) => Promise<JwtPayload | string>;
    extractSubject: (token: string) => Promise<string>;
    extractExpirationDate: (token: string) => Promise<Date>;
    isTokenExpired: (token: string) => Promise<boolean>;
    isTokenValid: (token: string, user: IUser) => Promise<boolean>;
}
