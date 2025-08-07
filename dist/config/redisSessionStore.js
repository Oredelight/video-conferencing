"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const redis_1 = require("redis");
const connect_redis_1 = require("connect-redis");
const typedi_1 = require("typedi");
const env_1 = require("./env");
const logger = typedi_1.Container.get('logger');
const redisClient = (0, redis_1.createClient)({ url: env_1.REDIS_URL || 'redis://localhost:6379' });
redisClient.connect().catch((err) => logger.error(`Redis connection error: ${err}`));
const redisStore = new connect_redis_1.RedisStore({
    client: redisClient,
    prefix: 'oakpark:',
});
exports.default = redisStore;
//# sourceMappingURL=redisSessionStore.js.map