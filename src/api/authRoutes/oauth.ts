import express from 'express';
import passport from 'passport';
import Container from 'typedi';
import './strategies/passport-setup';
import { OauthController } from '../../controllers/oauthController';

const googleOauthRouter = express.Router();
const oauthController = Container.get(OauthController);

googleOauthRouter.get(
    '/google',
    oauthController.login,
    passport.authenticate('google', { failureRedirect: '/auth/login' }),
);

googleOauthRouter.get(
    '/google/redirect',
    passport.authenticate('google', { failureRedirect: 'auth/login' }),
    oauthController.redirect,
);

export default googleOauthRouter;
