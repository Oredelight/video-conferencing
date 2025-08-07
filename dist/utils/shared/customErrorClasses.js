"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BadRequestError = exports.UnauthorizedError = exports.MeetingNotFoundError = exports.UserNotFoundError = exports.RouteNotFoundError = exports.NotFoundError = exports.CustomError = void 0;
class CustomError extends Error {
    constructor(request, statusCode, message, details) {
        super(message);
        this.statusCode = statusCode;
        this.details = details;
        this.name = this.constructor.name;
        this.request = request;
        Error.captureStackTrace(this, this.constructor);
    }
    errorToJson() {
        return {
            name: this.name,
            message: this.message,
            statusCode: this.statusCode,
            path: this.request?.path,
            method: this.request?.method,
            ...(this.details && { details: this.details }),
        };
    }
}
exports.CustomError = CustomError;
class NotFoundError extends CustomError {
    constructor(request, message = 'Not Found') {
        super(request, 404, message);
    }
}
exports.NotFoundError = NotFoundError;
class RouteNotFoundError extends NotFoundError {
    constructor(request, message = 'Route Not Found') {
        super(request, message);
    }
}
exports.RouteNotFoundError = RouteNotFoundError;
class UserNotFoundError extends NotFoundError {
    constructor(request, message = 'User Not Found') {
        super(request, message);
    }
}
exports.UserNotFoundError = UserNotFoundError;
class MeetingNotFoundError extends NotFoundError {
    constructor(request, message = 'Meeting Not Found') {
        super(request, message);
    }
}
exports.MeetingNotFoundError = MeetingNotFoundError;
class UnauthorizedError extends CustomError {
    constructor(request, message = 'Unauthorized') {
        super(request, 401, message);
    }
}
exports.UnauthorizedError = UnauthorizedError;
class BadRequestError extends CustomError {
    constructor(request, message = 'Bad Request') {
        super(request, 400, message);
    }
}
exports.BadRequestError = BadRequestError;
//# sourceMappingURL=customErrorClasses.js.map