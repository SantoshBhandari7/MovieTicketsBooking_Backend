"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendEmail = void 0;
const Env_config_1 = __importDefault(require("../config/Env.config"));
const nodeMailer_config_1 = __importDefault(require("../config/nodeMailer.config"));
const sendEmail = async (mailOptions) => {
    const { to, html, subject, cc, bcc, attachments } = mailOptions;
    try {
        const options = {
            to,
            from: Env_config_1.default.smtp_mail_from,
            html,
            subject,
        };
        if (bcc) {
            options["bcc"] = bcc;
        }
        if (cc) {
            options["cc"] = cc;
        }
        if (attachments) {
            options["attachments"] = attachments;
        }
        await nodeMailer_config_1.default.sendMail(options);
        console.log("mail sent to:", to);
    }
    catch (error) {
        console.log(error);
        throw error;
    }
};
exports.sendEmail = sendEmail;
