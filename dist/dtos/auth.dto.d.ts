import { z } from 'zod';
export declare const CreateEmailSchema: z.ZodObject<{
    email: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
}, {
    email: string;
}>;
export type CreateEmailDTO = z.infer<typeof CreateEmailSchema>;
export declare const CreateUserSchema: z.ZodObject<{
    email: z.ZodString;
    firstName: z.ZodString;
    lastName: z.ZodString;
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
    firstName: string;
    lastName: string;
    password: string;
}, {
    email: string;
    firstName: string;
    lastName: string;
    password: string;
}>;
export type CreateUserDTO = z.infer<typeof CreateUserSchema>;
export declare const UpdateNameSchema: z.ZodObject<{
    email: z.ZodString;
    firstName: z.ZodString;
    lastName: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
    firstName: string;
    lastName: string;
}, {
    email: string;
    firstName: string;
    lastName: string;
}>;
export type UpdateNameDTO = z.infer<typeof UpdateNameSchema>;
export declare const LoginUserSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
    password: string;
}, {
    email: string;
    password: string;
}>;
export type LoginUserDTO = z.infer<typeof LoginUserSchema>;
export declare const ResetPasswordSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
    rePassword: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
    password: string;
    rePassword: string;
}, {
    email: string;
    password: string;
    rePassword: string;
}>;
export type ResetPasswordDto = z.infer<typeof ResetPasswordSchema>;
export declare const VerifyEmailSchema: z.ZodObject<{
    email: z.ZodString;
    token: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
    token: string;
}, {
    email: string;
    token: string;
}>;
export type VerifyEmailDTO = z.infer<typeof VerifyEmailSchema>;
export declare const UserDataSchema: z.ZodObject<{
    id: z.ZodNumber;
    firstName: z.ZodOptional<z.ZodString>;
    lastName: z.ZodOptional<z.ZodString>;
    email: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
    id: number;
    firstName?: string | undefined;
    lastName?: string | undefined;
}, {
    email: string;
    id: number;
    firstName?: string | undefined;
    lastName?: string | undefined;
}>;
export type UserData = z.infer<typeof UserDataSchema>;
export declare const LoginUserDataSchema: z.ZodObject<{
    token: z.ZodString;
    refreshToken: z.ZodString;
    userData: z.ZodObject<{
        id: z.ZodNumber;
        firstName: z.ZodOptional<z.ZodString>;
        lastName: z.ZodOptional<z.ZodString>;
        email: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        email: string;
        id: number;
        firstName?: string | undefined;
        lastName?: string | undefined;
    }, {
        email: string;
        id: number;
        firstName?: string | undefined;
        lastName?: string | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    token: string;
    refreshToken: string;
    userData: {
        email: string;
        id: number;
        firstName?: string | undefined;
        lastName?: string | undefined;
    };
}, {
    token: string;
    refreshToken: string;
    userData: {
        email: string;
        id: number;
        firstName?: string | undefined;
        lastName?: string | undefined;
    };
}>;
export type LoginUserData = z.infer<typeof LoginUserDataSchema>;
