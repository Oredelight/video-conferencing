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
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoggerService = void 0;
const winston_1 = require("winston");
const typedi_1 = require("typedi");
let LoggerService = class LoggerService {
    constructor() {
        const customTransports = [];
        if (process.env.NODE_ENV !== 'production') {
            customTransports.push(new winston_1.transports.Console({
                format: winston_1.format.combine(winston_1.format.colorize(), winston_1.format.timestamp(), winston_1.format.printf(({ timestamp, level, message }) => {
                    return `${timestamp} ${level}: ${message}`;
                })),
            }));
        }
        else {
            customTransports.push(new winston_1.transports.File({
                level: 'error',
                filename: 'error.log',
                format: winston_1.format.combine(winston_1.format.timestamp(), winston_1.format.json()),
            }));
            customTransports.push(new winston_1.transports.File({
                level: 'info',
                filename: 'application.log',
                format: winston_1.format.combine(winston_1.format.timestamp(), winston_1.format.json()),
            }));
        }
        this.logger = (0, winston_1.createLogger)({
            level: 'info',
            transports: customTransports,
        });
    }
    info(message) {
        this.logger.info(message);
    }
    error(message) {
        this.logger.error(message);
    }
    warn(message) {
        this.logger.warn(message);
    }
};
exports.LoggerService = LoggerService;
exports.LoggerService = LoggerService = __decorate([
    (0, typedi_1.Service)('logger'),
    __metadata("design:paramtypes", [])
], LoggerService);
//# sourceMappingURL=winston.logger.js.map