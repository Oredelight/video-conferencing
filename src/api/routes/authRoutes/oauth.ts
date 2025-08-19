import express from 'express';
import passport from 'passport';
import Container from 'typedi';
import '../../../services/googleAuthService';
import { OauthController } from '../../../controllers/oauthController';

const googleOauthRouter = express.Router();
const oauthController = Container.get(OauthController);

/**
 * @swagger
 * /auth/google:
 *   get:
 *     tags:
 *       - OAuth
 *     summary: Initiates Google OAuth login
 *     description: Redirects the user to the Google authentication screen. On success, it will return to the `/auth/google/redirect` endpoint.
 *     responses:
 *       302:
 *         description: Redirect to Google OAuth consent screen
 *       500:
 *         description: Internal server error
 */
googleOauthRouter.get(
    '/google',
    oauthController.login,
    passport.authenticate('google', { failureRedirect: '/login' }),
);

/**
 * @swagger
 * /auth/google/redirect:
 *   get:
 *     tags:
 *       - OAuth
 *     summary: Google OAuth callback endpoint
 *     description: Handles the Google OAuth callback. On success, returns the authenticated user data.
 *     responses:
 *       200:
 *         description: Successfully retrieved user data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Successfully retrieved user data
 *                 data:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                     email:
 *                       type: string
 *                       format: email
 *                     firstName:
 *                       type: string
 *                     lastName:
 *                       type: string
 *                     profileImageString:
 *                       type: string
 *                     accountType:
 *                       type: string
 *                       enum: [GOOGLE, EMAIL]
 *       302:
 *         description: Redirect (on failure)
 *       404:
 *         description: User not found
 */
googleOauthRouter.get(
    '/google/redirect',
    passport.authenticate('google', {session: false, failureRedirect: '/login' }),
    oauthController.redirectSuccess,
);

export default googleOauthRouter;
