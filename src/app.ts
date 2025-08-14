import express, { Request, Response, NextFunction } from 'express';
import passport from 'passport';
import swaggerUi from 'swagger-ui-express';
import { errorHandler } from './middlewares/errorHandlerMiddleware';
import { RouteNotFoundError } from './utils/shared/customErrorClasses';
import applicationRouter from './api/index';
import { swaggerSpec } from './config/swaggerConfig';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(passport.initialize());

app.use('/api/v1', applicationRouter);

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use((req: Request, _res: Response, next: NextFunction) => {
    const error: RouteNotFoundError = new RouteNotFoundError(req);
    next(error);
});

app.use(errorHandler);

export default app;
