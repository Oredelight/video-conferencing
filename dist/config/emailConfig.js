"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.transporter = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const nodemailer_express_handlebars_1 = __importDefault(require("nodemailer-express-handlebars"));
const path_1 = __importDefault(require("path"));
const env_1 = require("./env");
const transporter = nodemailer_1.default.createTransport({
    service: 'gmail',
    auth: {
        user: env_1.GMAIL_USERNAME,
        pass: env_1.GMAIL_PASSWORD,
    },
});
exports.transporter = transporter;
const handleBarsOptions = {
    viewEngine: {
        partialsDir: path_1.default.resolve(__dirname, '..templates'),
        layoutsDir: path_1.default.resolve(__dirname, '../templates/layouts'),
        defaultLayout: 'main',
        extname: '.handlebars'
    },
    viewPath: path_1.default.resolve(__dirname, '../templates'),
    extName: '.handlebars',
};
transporter.use('compile', (0, nodemailer_express_handlebars_1.default)(handleBarsOptions));
//# sourceMappingURL=emailConfig.js.map