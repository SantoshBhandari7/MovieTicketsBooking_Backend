"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyJwtToken = exports.generateJwtToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const Env_config_1 = __importDefault(require("../config/Env.config"));
const generateJwtToken = (payload) => {
    try {
        return jsonwebtoken_1.default.sign(payload, Env_config_1.default.jwt_secrete, {
            expiresIn: Env_config_1.default.jwt_expiries_in ?? "7d",
        });
    }
    catch (error) {
        console.log(error);
        throw error;
    }
};
exports.generateJwtToken = generateJwtToken;
const verifyJwtToken = (token) => {
    try {
        return jsonwebtoken_1.default.verify(token, Env_config_1.default.jwt_secrete);
    }
    catch (error) {
        console.log(error);
        throw error;
    }
};
exports.verifyJwtToken = verifyJwtToken;
