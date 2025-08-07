"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const errorHandlerMiddleware_1 = require("./middlewares/errorHandlerMiddleware");
const customErrorClasses_1 = require("./utils/shared/customErrorClasses");
const index_1 = __importDefault(require("./api/index"));
const express_session_1 = __importDefault(require("express-session"));
const passport_1 = __importDefault(require("passport"));
const redisSessionStore_1 = __importDefault(require("config/redisSessionStore"));
const env_1 = require("config/env");
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const swaggerConfig_1 = require("./config/swaggerConfig");
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use((0, express_session_1.default)({
    store: redisSessionStore_1.default,
    secret: env_1.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: process.env.NODE_ENV === 'production',
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000,
    },
}));
app.use(passport_1.default.initialize());
app.use(passport_1.default.session());
app.use((0, express_session_1.default)({
    secret: process.env.SESSION_SECRET || 'development_secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: process.env.NODE_ENV === 'production',
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000,
    },
}));
app.use(passport_1.default.initialize());
app.use(passport_1.default.session());
app.use(express_1.default.urlencoded({ extended: true }));
app.use('/api/v1', index_1.default);
app.use('/docs', swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swaggerConfig_1.swaggerSpec));
app.use((req, _res, next) => {
    const error = new customErrorClasses_1.RouteNotFoundError(req);
    next(error);
});
app.use(errorHandlerMiddleware_1.errorHandler);
exports.default = app;
//# sourceMappingURL=app.js.map