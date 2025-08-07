import 'reflect-metadata';
import { Request } from 'express';
import { CreateEmailDTO, LoginUserData, LoginUserDTO, CreateUserDTO, UserData, VerifyEmailDTO, ResetPasswordDto } from 'dtos/auth.dto';
import { UserRepository } from 'repositories/userRepository';
import { JwtService } from './jwtService';
import BCrypt from 'utils/bcrypt';
import { AuthTokenRepository } from 'repositories/tokenRepository';
export declare class AuthService {
    private userRepository;
    private authTokenRepository;
    private jwtService;
    private bycrypt;
    constructor(userRepository: UserRepository, authTokenRepository: AuthTokenRepository, jwtService: JwtService, bycrypt: BCrypt);
    createUserEmail(request: Request, createEmailDto: CreateEmailDTO): Promise<string>;
    verifyEmail(request: Request, verifyUserEmailDTO: VerifyEmailDTO): Promise<string>;
    createUserAccount(request: Request, createUserDTO: CreateUserDTO): Promise<UserData>;
    login(request: Request, loginUserDto: LoginUserDTO): Promise<LoginUserData>;
    initiatePasswordReset(request: Request, email: string): Promise<string>;
    verifyPasswordResetToken(request: Request, verifyPasswordResetDTO: VerifyEmailDTO): Promise<string>;
    resetPassword(request: Request, resetPasswordDTO: ResetPasswordDto): Promise<string>;
}
