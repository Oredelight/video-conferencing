"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const passport_1 = __importDefault(require("passport"));
const typedi_1 = __importDefault(require("typedi"));
require("../../../services/googleAuthService");
const oauthController_1 = require("../../../controllers/oauthController");
const googleOauthRouter = express_1.default.Router();
const oauthController = typedi_1.default.get(oauthController_1.OauthController);
googleOauthRouter.get('/google', oauthController.login, passport_1.default.authenticate('google', { failureRedirect: '/auth/login' }));
googleOauthRouter.get('/google/redirect', passport_1.default.authenticate('google', { failureRedirect: 'auth/login' }), oauthController.redirect);
exports.default = googleOauthRouter;
//# sourceMappingURL=oauth.js.map