"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JwtService = void 0;
const jsonwebtoken_1 = __importStar(require("jsonwebtoken"));
const env_1 = require("config/env");
const typedi_1 = require("typedi");
let JwtService = class JwtService {
    constructor() {
        this.generateToken = async (payload, expiresIn = this.expiresIn) => {
            return jsonwebtoken_1.default.sign(payload.toObject(), this.secret, {
                algorithm: 'HS256',
                subject: payload.email,
                expiresIn: expiresIn,
            });
        };
        this.generateRefreshToken = async (payload) => {
            return await this.generateToken(payload, this.refreshExpiresIn);
        };
        this.extractPayload = async (token) => {
            return jsonwebtoken_1.default.verify(token, this.secret);
        };
        this.extractSubject = async (token) => {
            const data = await this.extractPayload(token);
            if (typeof data === 'string' || !data.sub) {
                throw new jsonwebtoken_1.JsonWebTokenError('Invalid token payload: no subject');
            }
            return data.sub;
        };
        this.extractExpirationDate = async (token) => {
            const data = await this.extractPayload(token);
            if (typeof data === 'string' || !data.exp) {
                throw new jsonwebtoken_1.JsonWebTokenError('Invalid token payload: no subject');
            }
            return new Date(data.exp * 1000);
        };
        this.isTokenExpired = async (token) => {
            return (await this.extractExpirationDate(token)) < new Date();
        };
        this.isTokenValid = async (token, user) => {
            const userEmail = await this.extractSubject(token);
            return userEmail === user.email && !(await this.isTokenExpired(token));
        };
        this.secret = env_1.JWT_SECRET;
        this.expiresIn = env_1.JWT_EXPIRATION;
        this.refreshExpiresIn = env_1.REFRESH_TOKEN_EXPIRATION;
    }
};
exports.JwtService = JwtService;
exports.JwtService = JwtService = __decorate([
    (0, typedi_1.Service)('jwtService'),
    __metadata("design:paramtypes", [])
], JwtService);
//# sourceMappingURL=jwtService.js.map