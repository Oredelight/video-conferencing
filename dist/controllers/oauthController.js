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
exports.OauthController = void 0;
const typedi_1 = require("typedi");
const winston_1 = require("winston");
const CustomResponse_1 = __importDefault(require("../utils/shared/CustomResponse"));
let OauthController = class OauthController {
    constructor(logger) {
        this.logger = logger;
        this.login = async (req, res, next) => {
            try {
                this.logger.info('Google oauth endpoint hit');
                next();
            }
            catch (error) {
                next(error);
            }
        };
        this.redirect = async (req, res, next) => {
            const customResponse = new CustomResponse_1.default(res);
            try {
                if (!req.user) {
                    this.logger.error('Req.user body does not exist');
                    return customResponse.notFound(404, 'User data not found');
                }
                else {
                    this.logger.info('Successfully logged in user');
                    return customResponse.success(200, 'Successfully retrieved user data', req.user);
                }
            }
            catch (error) {
                next(error);
            }
        };
    }
};
exports.OauthController = OauthController;
exports.OauthController = OauthController = __decorate([
    (0, typedi_1.Service)(),
    __param(0, (0, typedi_1.Inject)('logger')),
    __metadata("design:paramtypes", [winston_1.Logger])
], OauthController);
//# sourceMappingURL=oauthController.js.map