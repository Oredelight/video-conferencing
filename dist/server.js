"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const app_1 = __importDefault(require("./app"));
const dependencyInjection_1 = require("./config/dependencyInjection");
const databaseConfig_1 = __importDefault(require("./config/databaseConfig"));
const mongoose_1 = __importDefault(require("mongoose"));
const env_1 = require("./config/env");
const typedi_1 = require("typedi");
const emailConfig_1 = require("config/emailConfig");
const emailService_1 = __importDefault(require("services/emailService"));
let connection;
const logger = typedi_1.Container.get('logger');
const emailService = new emailService_1.default(logger);
async function startServer() {
    try {
        await (0, dependencyInjection_1.loadDependencies)();
        logger.info('Dependencies loaded successfully.');
        connection = await (0, databaseConfig_1.default)(logger);
        logger.info('Database connected successfully.');
        if (await emailConfig_1.transporter.verify()) {
            logger.info("Email transporter successfully initialized!");
        }
        else {
            logger.info("Email Transporter failed initialization failed!");
            process.exit(1);
        }
        app_1.default.listen(env_1.PORT, () => {
            logger.info(`Server is running on port ${env_1.PORT}`);
        });
    }
    catch (error) {
        logger.error(`Error during startup: ${error}`);
        process.exit(1);
    }
}
startServer();
process.on('SIGINT', async () => {
    logger.info('SIGINT received. Closing MongoDB connection.');
    await mongoose_1.default.connection.close();
    logger.info('MongoDB connection closed. Exiting process.');
    process.exit(0);
});
process.on('SIGTERM', async () => {
    logger.info('SIGTERM received. Closing MongoDB connection.');
    await mongoose_1.default.connection.close();
    logger.info('MongoDB connection closed. Exiting process.');
    process.exit(0);
});
//# sourceMappingURL=server.js.map