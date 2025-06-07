import { Router } from 'express';
import Container from 'typedi';
import { AuthController } from 'controllers/AuthController';

const authRouter: Router = Router();
const authController = Container.get(AuthController);

authRouter.post('/login', authController.login);
authRouter.post('/register', authController.register);

export default authRouter;
