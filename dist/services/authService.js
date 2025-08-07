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
exports.AuthService = void 0;
require("reflect-metadata");
const userRepository_1 = require("repositories/userRepository");
const typedi_1 = require("typedi");
const customErrorClasses_1 = require("utils/shared/customErrorClasses");
const jwtService_1 = require("./jwtService");
const bcrypt_1 = __importDefault(require("utils/bcrypt"));
const tokenRepository_1 = require("repositories/tokenRepository");
const queue_1 = require("jobs/queue");
let AuthService = class AuthService {
    constructor(userRepository, authTokenRepository, jwtService, bycrypt) {
        this.userRepository = userRepository;
        this.authTokenRepository = authTokenRepository;
        this.jwtService = jwtService;
        this.bycrypt = bycrypt;
    }
    async createUserEmail(request, createEmailDto) {
        const user = await this.userRepository.findUserByEmail(createEmailDto.email);
        if (user) {
            throw new customErrorClasses_1.BadRequestError(request, `User with email ${createEmailDto.email} already exists.`);
        }
        const newUser = await this.userRepository.createUserBasic(createEmailDto);
        const token = await this.authTokenRepository.createToken(newUser);
        await queue_1.userSignedUpQueue.add('send-verification-email', { newUser, token });
        return `Please check your email ${createEmailDto.email} for the verification code`;
    }
    async verifyEmail(request, verifyUserEmailDTO) {
        const user = await this.userRepository.findUserByEmail(verifyUserEmailDTO.email);
        if (!user) {
            throw new customErrorClasses_1.BadRequestError(request, `User with email ${verifyUserEmailDTO.email} does not exist!`);
        }
        const token = await this.authTokenRepository.findByToken(verifyUserEmailDTO.token);
        if (!token || !(await this.authTokenRepository.validateToken(token, user)))
            throw new customErrorClasses_1.BadRequestError(request, "Invalid token!");
        user.isActivated = true;
        await user.save();
        await this.authTokenRepository.invalidateToken(token.token);
        return "User email verified successfully!";
    }
    async createUserAccount(request, createUserDTO) {
        const user = await this.userRepository.findUserByEmail(createUserDTO.email);
        if (!user)
            throw new customErrorClasses_1.BadRequestError(request, `User with email ${createUserDTO.email} does not exist.`);
        if (!user.isActivated)
            throw new customErrorClasses_1.BadRequestError(request, "Please verify your email before proceeding!");
        user.firstName = createUserDTO.firstName;
        user.lastName = createUserDTO.lastName;
        user.password = await this.bycrypt.generateHash(createUserDTO.password);
        await user.save();
        const userData = this.userRepository.getUserDetails(user);
        return userData;
    }
    async login(request, loginUserDto) {
        const user = await this.userRepository.findUserByEmail(loginUserDto.email);
        if (!user)
            throw new customErrorClasses_1.BadRequestError(request, `User with email ${loginUserDto.email} does not exist.`);
        if (!(await this.userRepository.verifyUserPassword(loginUserDto)))
            throw new customErrorClasses_1.BadRequestError(request, "Invalid Password or Email, please try again!");
        return {
            token: await this.jwtService.generateToken(user),
            refreshToken: await this.jwtService.generateRefreshToken(user),
            userData: {
                id: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email
            }
        };
    }
    async initiatePasswordReset(request, email) {
        const user = await this.userRepository.findUserByEmail(email);
        if (!user)
            throw new customErrorClasses_1.BadRequestError(request, `User with email ${email} does not exist!`);
        const token = await this.authTokenRepository.createToken(user);
        await queue_1.resetPasswordEmailQueue.add('initiatePasswordReset', { user, token });
        return "Password reset email sent successfully!";
    }
    async verifyPasswordResetToken(request, verifyPasswordResetDTO) {
        const user = await this.userRepository.findUserByEmail(verifyPasswordResetDTO.email);
        if (!user) {
            throw new customErrorClasses_1.BadRequestError(request, `User with email ${verifyPasswordResetDTO.email} does not exist!`);
        }
        const token = await this.authTokenRepository.findByToken(verifyPasswordResetDTO.token);
        if (!token || !(await this.authTokenRepository.validateToken(token, user)))
            throw new customErrorClasses_1.BadRequestError(request, "Invalid token!");
        await this.authTokenRepository.invalidateToken(token.token);
        return "Token verified successfully!";
    }
    async resetPassword(request, resetPasswordDTO) {
        const user = await this.userRepository.findUserByEmail(resetPasswordDTO.email);
        if (!user) {
            throw new customErrorClasses_1.BadRequestError(request, `User with email ${resetPasswordDTO.email} does not exist!`);
        }
        if (resetPasswordDTO.password != resetPasswordDTO.rePassword)
            throw new customErrorClasses_1.BadRequestError(request, `Password and rePassword must match!`);
        user.password = await this.bycrypt.generateHash(resetPasswordDTO.password);
        await user.save();
        return "Password updated successfully!";
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, typedi_1.Service)('authService'),
    __param(0, (0, typedi_1.Inject)('userRepository')),
    __param(1, (0, typedi_1.Inject)('authTokenRepository')),
    __param(2, (0, typedi_1.Inject)('jwtService')),
    __param(3, (0, typedi_1.Inject)('bcrypt')),
    __metadata("design:paramtypes", [userRepository_1.UserRepository,
        tokenRepository_1.AuthTokenRepository,
        jwtService_1.JwtService,
        bcrypt_1.default])
], AuthService);
//# sourceMappingURL=authService.js.map