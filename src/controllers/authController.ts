import { Service, Inject } from 'typedi';
import { Request, Response, NextFunction, Router } from 'express';
import { Logger } from 'winston';
import { AuthService } from 'services/authService';
import CustomResponse from 'utils/shared/CustomResponse';
import { UnauthorizedError } from 'utils/shared/customErrorClasses';

@Service()
export class AuthController {
  constructor(
    @Inject('authService') private authService: AuthService,
    @Inject('logger') private logger: Logger
  ) {}

  public login = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
    const customResponse = new CustomResponse(res);
    try {
      this.logger.info(`request path: ${req.path} hit with body: ${JSON.stringify(req.body)}`);
      throw new UnauthorizedError(req, 'Unauthorized access');
    } catch (error) {
      next(error);
    }
  };

  public register = async (req: Request, res: Response, next: NextFunction): Promise<any> => {
    const customResponse = new CustomResponse(res);
    try {
      this.logger.info('Register endpoint hit');
      const data = await this.authService.createUserEmail(req, req.body);
      return customResponse.success(200, 'Register successful', { user: data });
    } catch (error) {
      next(error);
    }
  };
}