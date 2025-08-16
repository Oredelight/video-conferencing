import 'reflect-metadata';
import { Request, Response, NextFunction } from 'express';
import { Service, Inject } from 'typedi';
import { Logger } from 'winston';
import { UserDataSchema, UserData } from 'dtos/auth.dto';
import { JwtService } from 'services/jwtService';
import { UserNotFoundError } from 'utils/shared/customErrorClasses';
import { IUser } from 'models/User';
import { NODE_ENV, REFRESH_TOKEN_EXPIRATION } from '@/config/env';

@Service()
export class OauthController {
    constructor(
        @Inject('logger') private logger: Logger,
        @Inject('jwtService') private jwtService: JwtService
    ) {}

    public login = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
        try {
            this.logger.info('Google oauth endpoint hit');
            next();
        } catch (error) {
            next(error);
        }
    };

    public redirectSuccess = async (request: Request, response: Response, next: NextFunction): Promise<any> => {
        try {
            if(!request.user){
                throw new UserNotFoundError(
                    request,
                    'User data not received'
                )
            }
            const userData: UserData = UserDataSchema.parse(request.user);
            const token = await this.jwtService.generateToken(request.user as IUser);
            const refreshToken = await this.jwtService.generateRefreshToken(request.user as IUser);
            response.cookie('jwt', refreshToken, {
                        httpOnly: true,
                        secure: NODE_ENV === 'production',
                        sameSite: 'none',
                        maxAge: REFRESH_TOKEN_EXPIRATION * 1000 //in milliseconds
                });

            this.logger.info('Successfully logged in user');
            return {
                token,
                userData
            };

        } catch (error) {
            next(error);
        }
    };
}
