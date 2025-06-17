import { Strategy as GoogleStrategy, Profile, VerifyCallback } from 'passport-google-oauth20';
import passport from 'passport';
import dotenv from 'dotenv';
import { User, IUser, AccountType } from '../../../models/User';
import { Logger } from 'winston';
import Container from 'typedi';
dotenv.config({ path: '../../../../.env' });

passport.use(
    new GoogleStrategy(
        {
            clientID: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
            callbackURL: '/auth/google/redirect',
            scope: ['profile', 'email'],
        },
        async (
            accessToken: string,
            refreshToken: string,
            profile: Profile,
            done: VerifyCallback,
        ) => {
            const logger: Logger = Container.get(Logger);
            try {
                if (!profile.emails || !profile.emails.length || !profile.emails[0].value) {
                    // If no email is found, return an error
                    return done(new Error('No email found in Google profile'), false);
                } else {
                    const userExistence = await User.findOne({
                        email: profile.emails[0].value,
                    });
                    if (!userExistence) {
                        const newUser: IUser = new User({
                            email: profile.emails[0].value,
                            firstName: profile.name?.givenName,
                            lastName: profile.name?.familyName,
                            profileImageString: profile.photos ? profile.photos[0].value : '',
                            accountType: AccountType.GOOGLE,
                        });
                        await newUser.save();
                        logger.info('User has been successfully added to database');
                        return done(null, newUser);
                    } else {
                        // User already exists
                        logger.info('User already exists');
                        return done(null, userExistence);
                    }
                }
            } catch (error) {
                logger.error('Error occurred while retrieving user data from google:', error);
                return done(error, false);
            }
        },
    ),
);

passport.serializeUser((user: Express.User, done) => {
    // Store only the user id in the session
    const userId = user as IUser;
    done(null, userId.id);
});

passport.deserializeUser(async (id: string, done) => {
    const logger: Logger = Container.get(Logger);
    try {
        const user = await User.findById(id);
        if (!user) {
            logger.error('No user data was found');
            return done(new Error('No user is found'), false);
        } else {
            return done(null, user);
        }
    } catch (error) {
        logger.error('Error occurred while deserializing user:', error);
        return done(error, false);
    }
});
