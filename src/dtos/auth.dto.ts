import { z } from 'zod';

export const CreateEmailSchema = z.object({
    email: z.string().email(),
});
export type CreateEmailDTO = z.infer<typeof CreateEmailSchema>;

export const VerifyEmailSchema = z.object({
    email: z.string().email(),
    code: z.string().length(6),
});
export type VerifyEmailDTO = z.infer<typeof VerifyEmailSchema>;

export const SetPasswordSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});
export type SetPasswordDTO = z.infer<typeof SetPasswordSchema>;

export const UpdateNameSchema = z.object({
    email: z.string().email(),
    firstName: z.string().min(1),
    lastName: z.string().min(1),
});
export type UpdateNameDTO = z.infer<typeof UpdateNameSchema>;

export const LoginUserSchema = z.object({
    email: z.string().email(),
    password: z.string(),
});
export type LoginUserDTO = z.infer<typeof LoginUserSchema>;
