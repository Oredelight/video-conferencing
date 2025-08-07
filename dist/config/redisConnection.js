"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.redisInstance = void 0;
exports.getNewRedisInstance = getNewRedisInstance;
const ioredis_1 = __importDefault(require("ioredis"));
const env_1 = require("config/env");
const options = {
    password: env_1.REDIS_PASSWORD,
    host: env_1.REDIS_HOST,
    port: env_1.REDIS_PORT,
    maxRetriesPerRequest: null
};
function getNewRedisInstance() {
    return new ioredis_1.default(options);
}
exports.redisInstance = new ioredis_1.default(options);
//# sourceMappingURL=redisConnection.js.map