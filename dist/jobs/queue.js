"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resetPasswordEmailQueue = exports.userSignedUpQueue = void 0;
const bullmq_1 = require("bullmq");
const redisConnection_1 = require("config/redisConnection");
const userSignedUpQueue = new bullmq_1.Queue('userSignedUp', {
    connection: redisConnection_1.redisInstance
});
exports.userSignedUpQueue = userSignedUpQueue;
const resetPasswordEmailQueue = new bullmq_1.Queue('forgotPassword', {
    connection: redisConnection_1.redisInstance
});
exports.resetPasswordEmailQueue = resetPasswordEmailQueue;
//# sourceMappingURL=queue.js.map