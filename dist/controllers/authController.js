"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const typedi_1 = require("typedi");
const winston_1 = require("winston");
const authService_1 = require("services/authService");
const CustomResponse_1 = __importDefault(require("utils/shared/CustomResponse"));
const auth_dto_1 = require("dtos/auth.dto");
const customErrorClasses_1 = require("utils/shared/customErrorClasses");
let AuthController = class AuthController {
    constructor(authService, logger) {
        this.authService = authService;
        this.logger = logger;
        this.login = async (req, res, next) => {
            const customResponse = new CustomResponse_1.default(res);
            try {
                this.logger.info(`request path: ${req.path} hit with body: ${JSON.stringify(req.body)}`);
                const validatedData = auth_dto_1.LoginUserSchema.parse(req.body);
                const data = await this.authService.login(req, validatedData);
                return customResponse.success(200, 'Login successful', data);
            }
            catch (error) {
                next(error);
            }
        };
        this.register = async (req, res, next) => {
            const customResponse = new CustomResponse_1.default(res);
            try {
                this.logger.info(`request path: ${req.path} hit with body: ${JSON.stringify(req.body)}`);
                const validatedData = auth_dto_1.CreateEmailSchema.parse(req.body);
                const message = await this.authService.createUserEmail(req, validatedData);
                return customResponse.success(200, message || 'Registration successful');
            }
            catch (error) {
                next(error);
            }
        };
        this.verifyEmail = async (req, res, next) => {
            const customResponse = new CustomResponse_1.default(res);
            try {
                this.logger.info(`request path: ${req.path} hit with body: ${JSON.stringify(req.body)}`);
                const validatedData = auth_dto_1.VerifyEmailSchema.parse(req.body);
                const data = await this.authService.verifyEmail(req, validatedData);
                return customResponse.success(200, data);
            }
            catch (error) {
                next(error);
            }
        };
        this.createAccount = async (req, res, next) => {
            const customResponse = new CustomResponse_1.default(res);
            try {
                this.logger.info(`request path: ${req.path} hit with body: ${JSON.stringify(req.body)}`);
                const validatedData = auth_dto_1.CreateUserSchema.parse(req.body);
                const data = await this.authService.createUserAccount(req, validatedData);
                return customResponse.success(200, "User account Created Successfully!", data);
            }
            catch (error) {
                next(error);
            }
        };
        this.initiatePasswordReset = async (req, res, next) => {
            const customResponse = new CustomResponse_1.default(res);
            try {
                this.logger.info(`request path: ${req.path} hit with body: ${JSON.stringify(req.body)}`);
                const userEmail = req.body?.email;
                if (!userEmail) {
                    throw new customErrorClasses_1.BadRequestError(req, `Email field is required`);
                }
                const message = await this.authService.initiatePasswordReset(req, userEmail);
                return customResponse.success(200, message);
            }
            catch (error) {
                next(error);
            }
        };
        this.verifyPasswordResetToken = async (req, res, next) => {
            const customResponse = new CustomResponse_1.default(res);
            try {
                this.logger.info(`request path: ${req.path} hit with body: ${JSON.stringify(req.body)}`);
                const validatedData = auth_dto_1.VerifyEmailSchema.parse(req.body);
                const message = await this.authService.verifyPasswordResetToken(req, validatedData);
                return customResponse.success(200, message);
            }
            catch (error) {
                next(error);
            }
        };
        this.resetPassword = async (req, res, next) => {
            const customResponse = new CustomResponse_1.default(res);
            try {
                this.logger.info(`request path: ${req.path} hit with body: ${JSON.stringify(req.body)}`);
                const validatedData = auth_dto_1.ResetPasswordSchema.parse(req.body);
                const message = await this.authService.resetPassword(req, validatedData);
                return customResponse.success(200, message);
            }
            catch (error) {
                next(error);
            }
        };
    }
};
exports.AuthController = AuthController;
exports.AuthController = AuthController = __decorate([
    (0, typedi_1.Service)(),
    __param(0, (0, typedi_1.Inject)('authService')),
    __param(1, (0, typedi_1.Inject)('logger')),
    __metadata("design:paramtypes", [authService_1.AuthService,
        winston_1.Logger])
], AuthController);
//# sourceMappingURL=authController.js.map