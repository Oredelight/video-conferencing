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
const typedi_1 = require("typedi");
const emailConfig_1 = require("config/emailConfig");
const winston_logger_1 = require("config/winston.logger");
let EmailService = class EmailService {
    constructor(logger) {
        this.logger = logger;
    }
    async sendVerificationEmail(recipientEmail, verificationCode) {
        try {
            return await emailConfig_1.transporter.sendMail({
                from: `video conferencing oau`,
                to: recipientEmail,
                subject: "Email Verification requested!",
                template: "verify-email",
                context: {
                    recipientEmail,
                    verificationCode,
                    subject: 'Verify Your Email',
                    year: new Date().getFullYear()
                }
            });
        }
        catch (error) {
            this.logger.error(error);
            throw error;
        }
    }
    async sendPasswordResetInitiationEmail(recipientEmail, verificationCode) {
        try {
            return await emailConfig_1.transporter.sendMail({
                from: `video conferencing oau`,
                to: recipientEmail,
                subject: "Reset Password!",
                template: "password-reset",
                context: {
                    recipientEmail,
                    verificationCode,
                    subject: 'Reset Password',
                    year: new Date().getFullYear()
                }
            });
        }
        catch (error) {
            this.logger.error(`Error sending reset password Email: ${error}`);
            throw error;
        }
    }
};
EmailService = __decorate([
    __param(0, (0, typedi_1.Inject)('logger')),
    __metadata("design:paramtypes", [winston_logger_1.LoggerService])
], EmailService);
exports.default = EmailService;
//# sourceMappingURL=emailService.js.map