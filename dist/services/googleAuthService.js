"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const passport_google_oauth20_1 = require("passport-google-oauth20");
const passport_1 = __importDefault(require("passport"));
const User_1 = require("../models/User");
const winston_1 = require("winston");
const typedi_1 = __importDefault(require("typedi"));
const env_1 = require("config/env");
passport_1.default.use(new passport_google_oauth20_1.Strategy({
    clientID: env_1.GOOGLE_CLIENT_ID,
    clientSecret: env_1.GOOGLE_CLIENT_SECRET,
    callbackURL: '/auth/google/redirect',
    scope: ['profile', 'email'],
}, async (accessToken, refreshToken, profile, done) => {
    const logger = typedi_1.default.get(winston_1.Logger);
    try {
        if (!profile.emails || !profile.emails.length || !profile.emails[0].value) {
            return done(new Error('No email found in Google profile'), false);
        }
        else {
            const userExistence = await User_1.User.findOne({
                email: profile.emails[0].value,
            });
            if (!userExistence) {
                const newUser = new User_1.User({
                    email: profile.emails[0].value,
                    firstName: profile.name?.givenName,
                    lastName: profile.name?.familyName,
                    profileImageString: profile.photos ? profile.photos[0].value : '',
                    accountType: User_1.AccountType.GOOGLE,
                });
                await newUser.save();
                logger.info('User has been successfully added to database');
                return done(null, newUser);
            }
            else {
                logger.info('User already exists');
                return done(null, userExistence);
            }
        }
    }
    catch (error) {
        logger.error('Error occurred while retrieving user data from google:', error);
        return done(error, false);
    }
}));
passport_1.default.serializeUser((user, done) => {
    const userId = user;
    done(null, userId.id);
});
passport_1.default.deserializeUser(async (id, done) => {
    const logger = typedi_1.default.get(winston_1.Logger);
    try {
        const user = await User_1.User.findById(id);
        if (!user) {
            logger.error('No user data was found');
            return done(new Error('No user is found'), false);
        }
        else {
            return done(null, user);
        }
    }
    catch (error) {
        logger.error('Error occurred while deserializing user:', error);
        return done(error, false);
    }
});
//# sourceMappingURL=googleAuthService.js.map