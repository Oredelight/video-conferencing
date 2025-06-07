import 'reflect-metadata';
import { Request } from 'express';
import { CreateEmailDTO } from 'dtos/auth.dto';
import {UserRepository} from 'repositories/userRepository';
import {Inject, Service } from "typedi";
import { IUser } from 'models/User';
import { BadRequestError } from 'utils/shared/customErrorClasses';
import { LoggerService } from 'config/winston.logger';

@Service('authService')
export class AuthService {

    constructor(@Inject('userRepository') private userRepository : UserRepository,
                @Inject('logger') private logger : LoggerService) {
    }

    //Test method
    async createUserEmail(request : Request, createEmailDto : CreateEmailDTO) {
        try {
            const user : IUser | null = await this.userRepository.findUserByEmail(createEmailDto.email);

            if(user) {
                throw new BadRequestError(request, `User with email ${createEmailDto.email} already exists.`);
            }

            //send verification email

            return createEmailDto.email;

        } catch (error) {
            this.logger.error(`Error creating user: ${error}`)
        }
    }
}


