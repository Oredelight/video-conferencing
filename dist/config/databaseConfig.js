"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const env_1 = require("./env");
exports.default = async (logger) => {
    try {
        return await mongoose_1.default.connect(`${env_1.DB_URL}/${env_1.DB_NAME}?authSource=admin`);
    }
    catch (error) {
        logger.error(`Database failed to connect: ${error}`);
        throw error;
    }
};
//# sourceMappingURL=databaseConfig.js.map