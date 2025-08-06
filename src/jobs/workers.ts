import { Worker, Job } from 'bullmq';
import { redisInstance } from 'config/redisConnection';
import { IUser } from 'models/User';
import { IAuthToken } from 'models/AuthToken';
import { LoggerService } from 'config/winston.logger';
import EmailService from 'services/emailService';

const logger: LoggerService = new LoggerService();
const emailService = new EmailService(logger);


// Utility to register common events
const registerWorkerEvents = (worker: Worker, name: string) => {
    worker.on('completed', (job: Job) => {
        logger.info(`[${name}] ✅ Job ${job.id} completed`);
    });

    worker.on('failed', (job: Job | undefined, err: Error) => {
        logger.error(`[${name}] ❌ Job ${job?.id} failed: ${err}`);
    });

    worker.on('active', (job: Job) => {
        logger.info(`[${name}] 🚀 Job ${job.id} is now active`);
    });

    worker.on('error', (err: Error) => {
        logger.error(`[${name}] 🛑 Worker error: ${err}`);
    });
};


// Worker for user sign-up verification emails
const userSignedUpWorker = new Worker(
    'userSignedUp',
    async (job: Job) => {
        try {
            const user: IUser = job.data?.newUser;
            const token: IAuthToken = job.data?.token;
            await emailService.sendVerificationEmail(user.email, token.token);
        } catch (error) {
            logger.error(`[userSignedUp] Error sending verification email: ${error}`);
            throw error;
        }
    },
    { connection: redisInstance }
);

// Worker for password reset initiation emails
// const passwordResetInitiatedWorker = new Worker(
//     'resetPassword',
//     async (job: Job) => {
//             // const emailService = Container.get<EmailService>('emailService');        
//         try {
//             const user: IUser = job.data?.user;
//             const token: IAuthToken = job.data?.token;
//             await emailService.sendPasswordResetInitiationEmail(user.email, token.token);
//         } catch (error) {
//             logger.error(`[passwordReset] Error sending password reset email: ${error}`);
//             throw error;
//         }
//     },
//     { connection: redisInstance }
// );

const resetPasswordWorker : Worker = new Worker(
    'forgotPassword', async(job : Job) => {
        try {
            const user : IUser = job.data.user;
            const token : IAuthToken = job.data.token;

            logger.info(user.email);
            logger.info(token.token);

            await emailService.sendPasswordResetInitiationEmail(user.email, token.token);

        } catch (error) {
            logger.error(`Error sending password Reset email: ${error}`);
            throw error;
        }
    }, 
    {
        connection: redisInstance
    }
);

// Register event handlers
registerWorkerEvents(userSignedUpWorker, 'userSignedUp');
// registerWorkerEvents(passwordResetInitiatedWorker, 'resetPassword');
registerWorkerEvents(resetPasswordWorker, "forgotPassword");

export {
    userSignedUpWorker,
    // passwordResetInitiatedWorker
};











