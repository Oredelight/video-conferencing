import { Request, Response, NextFunction } from 'express';
import { CustomError } from '../utils/shared/customErrorClasses';
import { Container } from 'typedi';
import CustomResponse from '../utils/shared/CustomResponse';
import { LoggerService } from 'config/winston.logger';

export const errorHandler = (
    error: Error,
    req: Request,
    res: Response,
    _next: NextFunction,
): void => {
    const logger: LoggerService = Container.get('logger');
    const customResponse: CustomResponse = new CustomResponse(res);

    let errorDetails: any = {};

    if (error instanceof CustomError  ) {
        errorDetails = error.errorToJson();
    } else {
        errorDetails = {
            name: error?.name,
            message: error?.message,
            stack: error?.stack,
            path: req?.path,
            method: req?.method,
            statusCode: 500,
        };
    }

    logger.error(`Error details: ${errorDetails}`);

    // Handle known custom errors
    if (error instanceof CustomError) {
        switch (error.statusCode) {
            case 400:
                customResponse.badRequest(error.statusCode, error.message, errorDetails);
                break;
            case 401:
                customResponse.unauthorized(error.statusCode, error.message, errorDetails);
                break;
            case 403:
                customResponse.forbidden(error.statusCode, error.message, errorDetails);
                break;
            case 404:
                customResponse.notFound(error.statusCode, error.message, errorDetails);
                break;
            default:
                customResponse.internalServerError(error.statusCode, error.message, errorDetails);
        }
        return;
    }

    // Fallback for unknown/unexpected errors
    res.status(500).json({
        status: 'error',
        message: 'Internal Server Error',
    });
};
