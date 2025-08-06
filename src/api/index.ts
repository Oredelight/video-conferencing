import { Router } from 'express';
import authRouter from './routes/authRoutes/auth';
// import googleOauthRouter from './authRoutes/oauth';
import googleOauthRouter from './routes/authRoutes/oauth';

const app: Router = Router();
app.use('/auth', authRouter);
app.use('/auth', googleOauthRouter);

export default app;
