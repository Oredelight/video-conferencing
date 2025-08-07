"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const zod_1 = require("zod");
const customErrorClasses_1 = require("../utils/shared/customErrorClasses");
const typedi_1 = require("typedi");
const CustomResponse_1 = __importDefault(require("../utils/shared/CustomResponse"));
const jsonwebtoken_1 = require("jsonwebtoken");
const errorHandler = (error, req, res, _next) => {
    const logger = typedi_1.Container.get('logger');
    const customResponse = new CustomResponse_1.default(res);
    let errorDetails = {};
    if (error instanceof customErrorClasses_1.CustomError) {
        errorDetails = error.errorToJson();
    }
    else if (error instanceof jsonwebtoken_1.JsonWebTokenError) {
        errorDetails = {
            name: error.name || 'jsonWebTokenError',
            message: error.message || 'Error parsing token',
            stack: error.stack,
            path: req?.path,
            statusCode: 400,
        };
    }
    else if (error instanceof zod_1.ZodError) {
        errorDetails = {
            name: 'ValidationError',
            message: 'Input validation failed',
            issues: error.issues,
            path: req?.path,
            method: req?.method,
            statusCode: 400,
        };
    }
    else {
        errorDetails = {
            name: error?.name,
            message: error?.message,
            stack: error?.stack,
            path: req?.path,
            method: req?.method,
            statusCode: 500,
        };
    }
    logger.error(`Error details: ${JSON.stringify(errorDetails, null, 2)}`);
    if (error instanceof zod_1.ZodError) {
        customResponse.badRequest(400, errorDetails.message, errorDetails);
        return;
    }
    if (error instanceof jsonwebtoken_1.JsonWebTokenError) {
        customResponse.badRequest(400, errorDetails.message, errorDetails);
    }
    if (error instanceof customErrorClasses_1.CustomError) {
        switch (error.statusCode) {
            case 400:
                customResponse.badRequest(error.statusCode, errorDetails.message, errorDetails);
                break;
            case 401:
                customResponse.unauthorized(error.statusCode, errorDetails.message, errorDetails);
                break;
            case 403:
                customResponse.forbidden(error.statusCode, errorDetails.message, errorDetails);
                break;
            case 404:
                customResponse.notFound(error.statusCode, errorDetails.message, errorDetails);
                break;
            default:
                customResponse.internalServerError(error.statusCode, errorDetails.message, errorDetails);
        }
        return;
    }
    res.status(500).json({
        status: 'error',
        message: 'Internal Server Error',
        path: req?.path,
        method: req?.method,
    });
};
exports.errorHandler = errorHandler;
//# sourceMappingURL=errorHandlerMiddleware.js.map