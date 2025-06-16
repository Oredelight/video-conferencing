import { Service, Inject } from 'typedi';
import { Request, Response, NextFunction, Router } from 'express';
import { Logger } from 'winston';
import { AuthService } from 'services/authService';
import CustomResponse from 'utils/shared/CustomResponse';
import { UnauthorizedError } from 'utils/shared/customErrorClasses';
import { z } from 'zod';
import { CreateEmailDTO, CreateEmailSchema, LoginUserDTO, LoginUserSchema } from 'dtos/auth.dto';

@Service()
export class AuthController {
    constructor(
        @Inject('authService') private authService: AuthService,
        @Inject('logger') private logger: Logger,
    ) {}

    public login = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
        const customResponse = new CustomResponse(res);
        try {
            this.logger.info(
                `request path: ${req.path} hit with body: ${JSON.stringify(req.body)}`,
            );
            const validatedData: LoginUserDTO = LoginUserSchema.parse(req.body);
            const data = await this.authService.loginUser(req, validatedData);
            return customResponse.success(200, 'Login successful', data);
        } catch (error) {
            next(error);
        }
    };

    public register = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
        const customResponse = new CustomResponse(res);
        try {
            this.logger.info('Register endpoint hit');
            const validatedData: CreateEmailDTO = CreateEmailSchema.parse(req.body);
            const data = await this.authService.createUserEmail(req, validatedData);
            return customResponse.success(200, 'Register successful', { user: data });
        } catch (error) {
            next(error);
        }
    };
}
