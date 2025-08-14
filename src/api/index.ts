import 'reflect-metadata';
import { Router, Request, Response } from 'express';
import authRouter from './routes/authRoutes/auth';
// import googleOauthRouter from './authRoutes/oauth';
import googleOauthRouter from './routes/authRoutes/oauth';
import { AuthMiddlewareHandler } from '../middlewares/authMiddleware';
import { Container } from 'typedi';

const app: Router = Router();
const securityMiddleware = Container.get(AuthMiddlewareHandler);
app.use('/auth', authRouter);
app.use('/auth', googleOauthRouter);
app.get('/testerPage', securityMiddleware.authMiddleware, (req: Request, res: Response) => {
    res.send("Successfully passed auth middleware")
})

export default app;
