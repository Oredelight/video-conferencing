"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoginUserDataSchema = exports.UserDataSchema = exports.VerifyEmailSchema = exports.ResetPasswordSchema = exports.LoginUserSchema = exports.UpdateNameSchema = exports.CreateUserSchema = exports.CreateEmailSchema = void 0;
const zod_1 = require("zod");
exports.CreateEmailSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
});
exports.CreateUserSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    firstName: zod_1.z.string().min(1),
    lastName: zod_1.z.string().min(1),
    password: zod_1.z.string().min(8)
});
exports.UpdateNameSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    firstName: zod_1.z.string().min(1),
    lastName: zod_1.z.string().min(1),
});
exports.LoginUserSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string(),
});
exports.ResetPasswordSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string().min(8),
    rePassword: zod_1.z.string().min(8),
});
exports.VerifyEmailSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    token: zod_1.z.string().min(6).max(6),
});
exports.UserDataSchema = zod_1.z.object({
    id: zod_1.z.number(),
    firstName: zod_1.z.string().min(1).optional(),
    lastName: zod_1.z.string().min(1).optional(),
    email: zod_1.z.string().email()
});
exports.LoginUserDataSchema = zod_1.z.object({
    token: zod_1.z.string(),
    refreshToken: zod_1.z.string(),
    userData: exports.UserDataSchema,
});
//# sourceMappingURL=auth.dto.js.map