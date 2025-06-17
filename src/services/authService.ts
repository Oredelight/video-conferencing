import 'reflect-metadata';
import { Request } from 'express';
import { CreateEmailDTO, LoginUserDTO } from 'dtos/auth.dto';
import { UserRepository } from 'repositories/userRepository';
import { Inject, Service } from 'typedi';
import { IUser } from 'models/User';
import { BadRequestError } from 'utils/shared/customErrorClasses';
import { LoggerService } from 'config/winston.logger';
import { JwtService } from './jwtService';

@Service('authService')
export class AuthService {
    constructor(
        @Inject('userRepository') private userRepository: UserRepository,
        @Inject('logger') private logger: LoggerService,
        @Inject('jwtService') private jwtService: JwtService,
    ) {}

    //Test method
    async createUserEmail(request: Request, createEmailDto: CreateEmailDTO) {
        try {
            const user: IUser | null = await this.userRepository.findUserByEmail(
                createEmailDto.email,
            );

            if (user) {
                throw new BadRequestError(
                    request,
                    `User with email ${createEmailDto.email} already exists.`,
                );
            }

            //send verification email
            return `Please check your email ${createEmailDto.email} for the verification code`;
        } catch (error) {
            this.logger.error(`Error creating user: ${error}`);
            throw error;
        }
    }

    async loginUser(request: Request, loginUserDto: LoginUserDTO) {
        try {
            const user: IUser | null = await this.userRepository.findUserByEmail(
                loginUserDto.email,
            );
            if (!user)
                throw new BadRequestError(
                    request,
                    `User with email ${loginUserDto.email} does not exist.`,
                );
            const token: string = await this.jwtService.generateToken(user);
            return token;
        } catch (error) {
            this.logger.error(`Error signing in user: ${error}`);
            throw error;
        }
    }
}
