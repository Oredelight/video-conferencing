import { Router } from 'express';
import authRouter from './authRoutes/auth';
import googleOauthRouter from './authRoutes/oauth';

const app: Router = Router();
app.use('/auth', authRouter);
app.use('/auth', googleOauthRouter);

export default app;
