"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class CustomResponse {
    constructor(response) {
        this.response = response;
    }
    baseResponse(statusCode, message, data) {
        return this.response.status(statusCode).json({
            status: statusCode >= 200 && statusCode < 300 ? true : false,
            statusCode: statusCode,
            message: message,
            data: data,
        });
    }
    success(statusCode = 200, message = 'success', data) {
        return this.baseResponse(statusCode, message, data);
    }
    created(statusCode = 201, message = 'Resources Created', data) {
        return this.baseResponse(statusCode, message, data);
    }
    notFound(statusCode = 404, message = 'Not Found', data) {
        return this.baseResponse(statusCode, message, data);
    }
    badRequest(statusCode = 400, message = 'Bad Request', data) {
        return this.baseResponse(statusCode, message, data);
    }
    unauthorized(statusCode = 401, message = 'Unauthorized', data) {
        return this.baseResponse(statusCode, message, data);
    }
    forbidden(statusCode = 403, message = 'Forbidden', data) {
        return this.baseResponse(statusCode, message, data);
    }
    internalServerError(statusCode = 500, message = 'Internal Server Error', data) {
        return this.baseResponse(statusCode, message, data);
    }
}
exports.default = CustomResponse;
//# sourceMappingURL=CustomResponse.js.map