import { Response } from 'express';
export default class CustomResponse {
    response: Response;
    constructor(response: Response);
    private baseResponse;
    success(statusCode?: number, message?: string, data?: any): Response<any, Record<string, any>>;
    created(statusCode?: number, message?: string, data?: any): Response<any, Record<string, any>>;
    notFound(statusCode?: number, message?: string, data?: any): Response<any, Record<string, any>>;
    badRequest(statusCode?: number, message?: string, data?: any): Response<any, Record<string, any>>;
    unauthorized(statusCode?: number, message?: string, data?: any): Response<any, Record<string, any>>;
    forbidden(statusCode?: number, message?: string, data?: any): Response<any, Record<string, any>>;
    internalServerError(statusCode?: number, message?: string, data?: any): Response<any, Record<string, any>>;
}
