"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadDependencies = loadDependencies;
require("reflect-metadata");
const typedi_1 = require("typedi");
const emailService_1 = __importDefault(require("services/emailService"));
async function loadDependencies() {
    const logger = typedi_1.Container.get('logger');
    try {
        typedi_1.Container.set('emailService', new emailService_1.default(logger));
        logger.info('Dependency injection container set up successfully.');
    }
    catch (error) {
        logger.error(`Error setting up dependency injection container: ${error}`);
        throw error;
    }
}
//# sourceMappingURL=dependencyInjection.js.map