import { CreateEmailDTO, LoginUserDTO, UpdateNameDTO, UserData } from 'dtos/auth.dto';
import mongoose from 'mongoose';
import { IUser } from 'models/User';
import { LoggerService } from 'config/winston.logger';
import BCrypt from 'utils/bcrypt';
export declare class UserRepository {
    private logger;
    private bcrypt;
    constructor(logger: LoggerService, bcrypt: BCrypt);
    findUserByEmail(email: string): Promise<IUser | null>;
    findById(id: string | mongoose.Types.ObjectId): Promise<IUser | null>;
    createUserBasic(createEmailDto: CreateEmailDTO): Promise<IUser>;
    updateUserName(updateUserName: UpdateNameDTO): Promise<IUser | null>;
    verifyUserPassword(loginRequestDTO: LoginUserDTO): Promise<boolean>;
    getUserDetails(user: IUser): UserData;
}
