import 'reflect-metadata';
import { UserRepository } from '@/repositories/userRepository';
import { LoginUserDataSchema, LoginUserData } from '@/dtos/auth.dto';
import { Request, Response, NextFunction } from 'express';
import { UnauthorizedError, UserNotFoundError } from '@/utils/shared/customErrorClasses';
import { JwtService } from '@/services/jwtService';
import { Container } from 'typedi';

export const authMiddleware = async (request: Request, response: Response, next: NextFunction) => {
    const jwtService = Container.get(JwtService);
    const userRepository = Container.get(UserRepository);

    try {
        const token = request.headers.authorization;

        if (!token) {
            throw new UnauthorizedError(
                request,
                `Unauthorized access into path: ${request.path}. No token found`,
            );
        }

        const validatedData: LoginUserData = LoginUserDataSchema.parse(token);
        const user = await userRepository.findUserByEmail(validatedData.userData.email);

        if (!user) {
            throw new UserNotFoundError(request, 'User not found with email');
        }

        const tokenValidity = await jwtService.isTokenValid(validatedData.token, user);
        const refreshTokenValidity = await jwtService.isTokenValid(
            validatedData.refreshToken,
            user,
        );

        if (tokenValidity || refreshTokenValidity) {
            next();
        } else {
            throw new UnauthorizedError(
                request,
                `Unauthorized access into path: ${request.path}. Token Expired`,
            );
        }
    } catch (error) {
        next(error);
    }
};
