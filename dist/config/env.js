"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SESSION_SECRET = exports.GOOGLE_CLIENT_SECRET = exports.GOOGLE_CLIENT_ID = exports.GMAIL_USERNAME = exports.GMAIL_PASSWORD = exports.REDIS_PORT = exports.REDIS_HOST = exports.REDIS_PASSWORD = exports.REDIS_URL = exports.REFRESH_TOKEN_EXPIRATION = exports.JWT_EXPIRATION = exports.JWT_SECRET = exports.DB_NAME = exports.DB_URL = exports.PORT = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
exports.PORT = process.env.BACKEND_SERVER_PORT;
exports.DB_URL = process.env.DB_URL;
exports.DB_NAME = process.env.DB_NAME;
exports.JWT_SECRET = process.env.SECRET_KEY;
exports.JWT_EXPIRATION = Number(process.env.ACCESS_TOKEN_EXPIRE_MINUTES);
exports.REFRESH_TOKEN_EXPIRATION = Number(process.env.REFRESH_TOKEN_EXPIRE_DAYS);
exports.REDIS_URL = process.env.REDIS_URL;
exports.REDIS_PASSWORD = process.env.REDIS_PASSWORD;
exports.REDIS_HOST = process.env.REDIS_HOST;
exports.REDIS_PORT = Number(process.env.REDIS_PORT);
exports.GMAIL_PASSWORD = process.env.GMAIL_PASSWORD;
exports.GMAIL_USERNAME = process.env.GMAIL_USERNAME;
exports.GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
exports.GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
exports.SESSION_SECRET = process.env.SESSION_SECRET;
//# sourceMappingURL=env.js.map