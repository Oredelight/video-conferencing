"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepository = void 0;
const User_1 = require("models/User");
const typedi_1 = require("typedi");
const winston_logger_1 = require("config/winston.logger");
const bcrypt_1 = __importDefault(require("utils/bcrypt"));
let UserRepository = class UserRepository {
    constructor(logger, bcrypt) {
        this.logger = logger;
        this.bcrypt = bcrypt;
    }
    async findUserByEmail(email) {
        try {
            const user = await User_1.User.findOne({ email });
            return user;
        }
        catch (error) {
            this.logger.error(`Error fetching user from database : ${error}`);
            throw error;
        }
    }
    async findById(id) {
        try {
            return await User_1.User.findById(id);
        }
        catch (error) {
            this.logger.error(`Error finding user by ID: ${error}`);
            throw error;
        }
    }
    async createUserBasic(createEmailDto) {
        try {
            const user = await User_1.User.create({ email: createEmailDto.email });
            user.save();
            return user;
        }
        catch (error) {
            this.logger.error(`Error creating user: ${error}`);
            throw error;
        }
    }
    async updateUserName(updateUserName) {
        try {
            const user = await this.findUserByEmail(updateUserName.email);
            if (!user)
                throw new Error('User not found');
            user.firstName = updateUserName.firstName;
            user.lastName = updateUserName.lastName;
            user.save();
            return user;
        }
        catch (error) {
            this.logger.error(`Something went wrong whilst updating name: ${error}`);
            throw error;
        }
    }
    async verifyUserPassword(loginRequestDTO) {
        try {
            const user = await this.findUserByEmail(loginRequestDTO.email);
            if (!user) {
                throw new Error('User not found');
            }
            if (!user.password) {
                return false;
            }
            const status = await this.bcrypt.verifyPassword(loginRequestDTO.password, user.password);
            this.logger.info(`status: ${status}`);
            return status;
        }
        catch (error) {
            this.logger.error(`Password verification failed: ${error}`);
            throw error;
        }
    }
    getUserDetails(user) {
        return {
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email
        };
    }
};
exports.UserRepository = UserRepository;
exports.UserRepository = UserRepository = __decorate([
    (0, typedi_1.Service)('userRepository'),
    __param(0, (0, typedi_1.Inject)('logger')),
    __param(1, (0, typedi_1.Inject)('bcrypt')),
    __metadata("design:paramtypes", [winston_logger_1.LoggerService,
        bcrypt_1.default])
], UserRepository);
//# sourceMappingURL=userRepository.js.map