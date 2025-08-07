"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = __importDefault(require("./routes/authRoutes/auth"));
const oauth_1 = __importDefault(require("./routes/authRoutes/oauth"));
const app = (0, express_1.Router)();
app.use('/auth', auth_1.default);
app.use('/auth', oauth_1.default);
exports.default = app;
//# sourceMappingURL=index.js.map