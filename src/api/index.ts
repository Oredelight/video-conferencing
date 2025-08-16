import 'reflect-metadata';
import { Router } from 'express';
import authRouter from './routes/authRoutes/auth';
// import roomRouter from './routes/roomRoutes/room';
import googleOauthRouter from './routes/authRoutes/oauth';
import { AuthMiddleware } from '../middlewares/authMiddleware';
import { Container } from 'typedi';


const app: Router = Router();
const authMiddleware = Container.get(AuthMiddleware);
app.use('/auth', authRouter);
app.use('/auth', googleOauthRouter);
app.get('/refresh-token', authMiddleware.refreshToken);

export default app;
