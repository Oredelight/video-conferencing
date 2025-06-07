import { CreateEmailDTO, LoginUserDTO, SetPasswordDTO, UpdateNameDTO } from "dtos/auth.dto";
import mongoose from 'mongoose';
import  { User ,IUser } from "models/User";
import { Service, Inject } from "typedi";
import {generateHash, VerifyPassword} from "utils/bcrypt";
import { LoggerService } from "config/winston.logger";

@Service('userRepository')
export class UserRepository{
    constructor(@Inject('logger') private logger : LoggerService) {
    }

    async findUserByEmail(email : string) : Promise<IUser | null> {
        try {
            const user : IUser | null = await User.findOne({email})
            return user;
        } catch (error) {
            this.logger.error(`Error fetching user from database : ${error}`)
            throw error;
        }
    }

    async findById(id: string | mongoose.Types.ObjectId): Promise<IUser | null> {
            try {
                return await User.findById(id);
            } catch (error) {
                this.logger.error(`Error finding user by ID: ${error}`);
                throw error;
            }
        }

    async createUserBasic(createEmailDto : CreateEmailDTO) : Promise<IUser> {
        try {
            const user : IUser = await User.create({email:createEmailDto.email});
            user.save();
            return user;
        } catch (error) {
            this.logger.error(`Error creating user: ${error}`);
            throw error;
        }
    }

    async createUserPassword(createPasswordDto : SetPasswordDTO) : Promise<void> {
        try{
            const user : IUser | null = await this.findUserByEmail(createPasswordDto.email);
            if (!user) {
                throw new Error("User not found");
            } 

            user.password = await generateHash(createPasswordDto.password);
            user.save();
            
        } catch (error) {
            this.logger.error(`Error creating password ${error}`)
            throw error;
        }
    }

    async updateUserName(updateUserName : UpdateNameDTO) : Promise<IUser | null> {
        try {
            const user : IUser | null = await this.findUserByEmail(updateUserName.email);

            if(!user) throw new Error("User not found");

            user.firstName = updateUserName.firstName;
            user.lastName = updateUserName.lastName;
            user.save();

            return user;
        } catch (error) {
            this.logger.error(`Something went wrong whilst updating name: ${error}`);
            throw error;
        }
    }

    async verifyUserPassword(loginRequestDTO: LoginUserDTO): Promise<boolean> {
        try {
            const user: IUser | null = await this.findUserByEmail(loginRequestDTO.email);

            if (!user) {
                throw new Error('User not found');
            }

            if (!user.password) {
                return false;
            }

            return await VerifyPassword(loginRequestDTO.password, user.password);

        } catch (error) {
            this.logger.error(`Password verification failed: ${error}`);
            throw error;
        }
    }

}

