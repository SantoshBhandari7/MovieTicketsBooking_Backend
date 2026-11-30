"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cloudinary_1 = require("cloudinary");
const Env_config_1 = __importDefault(require("./Env.config"));
cloudinary_1.v2.config({
    cloud_name: Env_config_1.default.cloud_name,
    api_key: Env_config_1.default.cloudinary_api_key,
    api_secrete: Env_config_1.default.cloudinary_api_secrete,
});
exports.default = cloudinary_1.v2;
