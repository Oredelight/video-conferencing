"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const typedi_1 = __importDefault(require("typedi"));
const authController_1 = require("controllers/authController");
const authRouter = (0, express_1.Router)();
const authController = typedi_1.default.get(authController_1.AuthController);
authRouter.post('/register', authController.register);
authRouter.post('/register/verify', authController.verifyEmail);
authRouter.post('/account/create', authController.createAccount);
authRouter.post('/login', authController.login);
authRouter.post('/password/reset/initiate', authController.initiatePasswordReset);
authRouter.post('/password/reset/verify', authController.verifyPasswordResetToken);
authRouter.post('/password/reset', authController.resetPassword);
exports.default = authRouter;
//# sourceMappingURL=auth.js.map