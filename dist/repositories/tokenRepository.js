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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthTokenRepository = void 0;
const typedi_1 = require("typedi");
const winston_logger_1 = require("config/winston.logger");
const AuthToken_1 = require("models/AuthToken");
const codeGenerator_1 = require("utils/codeGenerator");
let AuthTokenRepository = class AuthTokenRepository {
    constructor(logger) {
        this.logger = logger;
    }
    async findTokenByUserId(userId) {
        try {
            const token = await AuthToken_1.AuthToken.findOne({ userId });
            return token;
        }
        catch (error) {
            this.logger.error(`Error finding token by user ID: ${error}`);
            throw error;
        }
    }
    async findByToken(token) {
        try {
            return AuthToken_1.AuthToken.findOne({ token, isValid: true });
        }
        catch (error) {
            this.logger.error(`Error finding token by user ID: ${error}`);
            throw error;
        }
    }
    async createToken(user) {
        try {
            return AuthToken_1.AuthToken.create({
                userId: user.id,
                token: (0, codeGenerator_1.generateVerificationCode)(6),
                expiresAt: new Date(Date.now() + 60 * 60 * 1000),
                isValid: true,
            });
        }
        catch (error) {
            this.logger.error(`Error signing token: ${error}`);
            throw error;
        }
    }
    async invalidateToken(token) {
        try {
            await AuthToken_1.AuthToken.updateOne({ token }, { isValid: false });
        }
        catch (error) {
            this.logger.error(`Something went wrong whilst invalidating token: ${error}`);
            throw error;
        }
    }
    async validateToken(token, user) {
        try {
            if (user.id != token.userId)
                return false;
            if (!token.isValid || token.expiresAt < new Date())
                return false;
            return true;
        }
        catch (error) {
            this.logger.error(`Something went wrong whilst validating token: ${error}`);
            throw error;
        }
    }
};
exports.AuthTokenRepository = AuthTokenRepository;
exports.AuthTokenRepository = AuthTokenRepository = __decorate([
    (0, typedi_1.Service)('authTokenRepository'),
    __param(0, (0, typedi_1.Inject)('logger')),
    __metadata("design:paramtypes", [winston_logger_1.LoggerService])
], AuthTokenRepository);
//# sourceMappingURL=tokenRepository.js.map