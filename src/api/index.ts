import { Router } from 'express';
import authRouter from './authRoutes/auth';

const app: Router = Router();
app.use('/auth', authRouter);

export default app;
