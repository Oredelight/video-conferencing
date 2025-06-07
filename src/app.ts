import express from 'express';
import { Request, Response, NextFunction } from 'express';
import { errorHandler } from './middlewares/errorHandlerMiddleware';
import { RouteNotFoundError } from './utils/shared/customErrorClasses';
import applicationRouter from './api/index';

const app = express();

app.use(express.json());

app.use(express.urlencoded({ extended: true }));
app.use('/api/v1', applicationRouter);

app.use((req: Request, _res: Response, next: NextFunction) => {
    const error: RouteNotFoundError = new RouteNotFoundError(req);
    next(error);
});
app.use(errorHandler);

export default app;
