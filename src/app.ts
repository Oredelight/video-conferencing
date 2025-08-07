import express, { Request, Response, NextFunction } from 'express';
import session from 'express-session';
import passport from 'passport';
import swaggerUi from 'swagger-ui-express';

import { errorHandler } from './middlewares/errorHandlerMiddleware';
import { RouteNotFoundError } from './utils/shared/customErrorClasses';
import applicationRouter from './api/index';
import redisStore from './config/redisSessionStore';
import { SESSION_SECRET } from './config/env';
import { swaggerSpec } from './config/swaggerConfig';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use(
    session({
        store: redisStore,
        secret: SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        cookie: {
            secure: process.env.NODE_ENV === 'production',
            httpOnly: true,
            maxAge: 24 * 60 * 60 * 1000, // 1 day
        },
    })
);


app.use(passport.initialize());
app.use(passport.session());


app.use('/api/v1', applicationRouter);


app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));


app.use((req: Request, _res: Response, next: NextFunction) => {
    const error: RouteNotFoundError = new RouteNotFoundError(req);
    next(error);
});


app.use(errorHandler);

export default app;
