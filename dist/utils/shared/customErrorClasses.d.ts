import { Request } from 'express';
export declare class CustomError extends Error {
    statusCode: number;
    details?: any;
    request?: Request;
    constructor(request: Request, statusCode: number, message: string, details?: any);
    errorToJson(): any;
}
export declare class NotFoundError extends CustomError {
    constructor(request: Request, message?: string);
}
export declare class RouteNotFoundError extends NotFoundError {
    constructor(request: Request, message?: string);
}
export declare class UserNotFoundError extends NotFoundError {
    constructor(request: Request, message?: string);
}
export declare class MeetingNotFoundError extends NotFoundError {
    constructor(request: Request, message?: string);
}
export declare class UnauthorizedError extends CustomError {
    constructor(request: Request, message?: string);
}
export declare class BadRequestError extends CustomError {
    constructor(request: Request, message?: string);
}
