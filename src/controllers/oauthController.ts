import 'reflect-metadata';
import { Request, Response, NextFunction } from 'express';
import { Service, Inject } from 'typedi';
import { Logger } from 'winston';
import CustomResponse from '../utils/shared/CustomResponse';
import { UserDataSchema, UserData } from 'dtos/auth.dto';
import { JwtService } from 'services/jwtService';
import { Container } from 'typedi';
import { UserNotFoundError } from 'utils/shared/customErrorClasses';
import { IUser } from 'models/User';

@Service()
export class OauthController {
    constructor(@Inject('logger') private logger: Logger) {}

    public login = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
        try {
            this.logger.info('Google oauth endpoint hit');
            next();
        } catch (error) {
            next(error);
        }
    };

    public redirectSuccess = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
        const customResponse = new CustomResponse(res);
        const jwtService = Container.get(JwtService);
        try {
            if(!req.user){
                throw new UserNotFoundError(
                    req,
                    'User data not received'
                )
            }
            const userData: UserData = UserDataSchema.parse(req.user);
            const token = jwtService.generateToken(req.user as IUser);
            const refreshToken = jwtService.generateRefreshToken(req.user as IUser);
            const response = {
                token,
                refreshToken,
                userData
            };

             this.logger.info('Successfully logged in user');
            return customResponse.success(200, 'Successfully saved and retrieved user data', response);

        } catch (error) {
            next(error);
        }
    };
}
