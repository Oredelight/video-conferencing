import 'reflect-metadata';
import { Request, Response, NextFunction } from 'express';
import { Service, Container, Inject } from 'typedi';
import { Logger } from 'winston';
import { JwtService } from 'services/jwtService';
import { UserNotFoundError } from 'utils/shared/customErrorClasses';
import { NODE_ENV, REFRESH_TOKEN_EXPIRATION } from '@/config/env';
import CustomResponse from '@/utils/shared/CustomResponse';
import { IAuthToken } from '@/models/AuthToken';
import { UserRepository } from '@/repositories/userRepository';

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
            const authToken = (request.user as IAuthToken).token;
            this.logger.info('Successfully logged in user');
            return response.redirect(`http://localhost:5174/auth/google/callback?code=${authToken}`);

        } catch (error) {
            next(error);
        }
    };

    public fetchUserData = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
        const customResponse = new CustomResponse(res);
        const userRepository = Container.get(UserRepository);
        try{
            const authToken = req.body;
            if(!authToken){
                throw new UserNotFoundError(
                    req,
                    'Auth token not found'
                )
            }
            const userData = await userRepository.findById((authToken as IAuthToken).userId);
            if( !userData){
                throw new UserNotFoundError(
                    req,
                    'User not found'
                )
            }
            const refreshToken = await this.jwtService.generateRefreshToken(userData);
            const token = await this.jwtService.generateToken(userData);
            res.cookie('jwt', refreshToken, {
                        httpOnly: true,
                        secure: NODE_ENV === 'production',
                        sameSite: 'none',
                        maxAge: REFRESH_TOKEN_EXPIRATION * 1000 //in milliseconds
            });

            return customResponse.success(200, 'User data fetched successfully', {
                accessToken: token,
                userData: {
                    id: userData.id,
                    firstName: userData.firstName,
                    lastName: userData.lastName,
                    email: userData.email,
                }
            })
        }catch(error){
            next(error);
        }
    }
}
