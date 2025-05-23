import { Router, Request, Response, NextFunction } from 'express';
import { Container } from 'typedi';
import { Logger } from 'winston';
import CustomResponse from '../../utils/shared/CustomResponse';
import { UnauthorizedError } from '../../utils/shared/customErrorClasses';

const authRouter: Router = Router();

/*
 * @route POST /api/auth/login
 * @desc Login user
 * @access Public
 */
authRouter.post('/login', async (req: Request, res: Response, next: NextFunction): Promise<any> => {
    const customResponse = new CustomResponse(res);
    const logger: Logger = Container.get('logger');
    try {
        logger.info(`request path: ${req.path} hit with body: ${JSON.stringify(req.body)}`);
        throw new UnauthorizedError(req, 'Unauthorized access');
        return customResponse.success(200, 'Login successful', { user: 'placeholderUser' });
    } catch (error) {
        next(error);
    }
});

/*
 * @route POST /api/auth/register
 * @desc Register user
 * @access Public
 */

authRouter.post(
    '/register',
    async (req: Request, res: Response, next: NextFunction): Promise<any> => {
        const customResponse = new CustomResponse(res);
        const logger: Logger = Container.get('logger');
        try {
            logger.info('Register endpoint hit');

            return customResponse.success(200, 'Register successful', { user: 'placeholderUser' });
        } catch (error) {
            next(error);
        }
    },
);

export default authRouter;
