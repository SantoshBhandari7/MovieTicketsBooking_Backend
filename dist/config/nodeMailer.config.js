"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifySMTPConnection = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const Env_config_1 = __importDefault(require("./Env.config"));
const transporter = nodemailer_1.default.createTransport({
    host: Env_config_1.default.smtp_host,
    service: Env_config_1.default.smtp_service,
    port: Env_config_1.default.smtp_port,
    secure: Env_config_1.default.smtp_port === "465",
    auth: {
        user: Env_config_1.default.smtp_user,
        pass: Env_config_1.default.smtp_pass,
    },
});
const verifySMTPConnection = async () => {
    try {
        await transporter.verify();
        console.log("SMTP Server Connected");
    }
    catch (error) {
        console.log("verification failed:", error);
    }
};
exports.verifySMTPConnection = verifySMTPConnection;
exports.default = transporter;
