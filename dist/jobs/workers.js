"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userSignedUpWorker = void 0;
const bullmq_1 = require("bullmq");
const redisConnection_1 = require("config/redisConnection");
const winston_logger_1 = require("config/winston.logger");
const emailService_1 = __importDefault(require("services/emailService"));
const logger = new winston_logger_1.LoggerService();
const emailService = new emailService_1.default(logger);
const registerWorkerEvents = (worker, name) => {
    worker.on('completed', (job) => {
        logger.info(`[${name}] ✅ Job ${job.id} completed`);
    });
    worker.on('failed', (job, err) => {
        logger.error(`[${name}] ❌ Job ${job?.id} failed: ${err}`);
    });
    worker.on('active', (job) => {
        logger.info(`[${name}] 🚀 Job ${job.id} is now active`);
    });
    worker.on('error', (err) => {
        logger.error(`[${name}] 🛑 Worker error: ${err}`);
    });
};
const userSignedUpWorker = new bullmq_1.Worker('userSignedUp', async (job) => {
    try {
        const user = job.data?.newUser;
        const token = job.data?.token;
        await emailService.sendVerificationEmail(user.email, token.token);
    }
    catch (error) {
        logger.error(`[userSignedUp] Error sending verification email: ${error}`);
        throw error;
    }
}, { connection: redisConnection_1.redisInstance });
exports.userSignedUpWorker = userSignedUpWorker;
const resetPasswordWorker = new bullmq_1.Worker('forgotPassword', async (job) => {
    try {
        const user = job.data.user;
        const token = job.data.token;
        logger.info(user.email);
        logger.info(token.token);
        await emailService.sendPasswordResetInitiationEmail(user.email, token.token);
    }
    catch (error) {
        logger.error(`Error sending password Reset email: ${error}`);
        throw error;
    }
}, {
    connection: redisConnection_1.redisInstance
});
registerWorkerEvents(userSignedUpWorker, 'userSignedUp');
registerWorkerEvents(resetPasswordWorker, "forgotPassword");
//# sourceMappingURL=workers.js.map