"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProfile = exports.Login = exports.register = void 0;
const user_model_1 = __importDefault(require("../models/user.model"));
const apiError_utils_1 = require("../utils/apiError.utils");
const bcrypt_util_1 = require("../utils/bcrypt.util");
const cloudinary_utils_1 = require("../utils/cloudinary.utils");
const Env_config_1 = __importDefault(require("../config/Env.config"));
const emailService_util_1 = require("../utils/emailService.util");
const emailTemplate_util_1 = require("../utils/emailTemplate.util");
const jwt_utils_1 = require("../utils/jwt.utils");
const uploadFolders = "/profiles";
const register = async (req, res, next) => {
    try {
        const { full_name, email, password, phone } = req.body;
        const profile_image = req.file;
        const user = await user_model_1.default.findOne(email, full_name);
        if (user) {
            throw new apiError_utils_1.ApiError("user already exists", 404);
            return;
        }
        const newUser = new user_model_1.default({ full_name, email, phone });
        const hashPass = await (0, bcrypt_util_1.hash)(password);
        newUser.password = hashPass;
        if (profile_image) {
            const { path, public_id } = await (0, cloudinary_utils_1.upload)(profile_image, uploadFolders);
            newUser.profile_image = {
                path,
                public_id,
            };
        }
        await newUser.save();
        (0, emailService_util_1.sendEmail)({
            to: newUser.email,
            subject: "Account Created",
            html: (0, emailTemplate_util_1.registerEmailTemplate)({
                full_name: newUser.full_name,
                email: newUser.email,
                createdAt: newUser.createdAt,
            }),
        });
        res.status(201).json({
            message: "User Register Successfully",
            data: newUser,
            status: "success",
            success: true,
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.register = register;
const Login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        if (!email) {
            throw new apiError_utils_1.ApiError("Email is required", 404);
            return;
        }
        if (!password) {
            throw new apiError_utils_1.ApiError("password is required", 404);
            return;
        }
        const user = await user_model_1.default.findOne({ email }).select("+password");
        if (!user) {
            throw new apiError_utils_1.ApiError("Invalid Credential", 404);
            return;
        }
        const isPasswordMatch = await (0, bcrypt_util_1.compare)(password, user.password);
        if (!isPasswordMatch) {
            throw new apiError_utils_1.ApiError("Invalid Credential", 404);
            return;
        }
        const access_token = (0, jwt_utils_1.generateJwtToken)({
            _id: user._id,
            email: user.email,
            role: user.role,
            full_name: user.full_name,
        });
        const loginDate = new Date();
        (0, emailService_util_1.sendEmail)({
            to: user.email,
            subject: "Login Success",
            html: (0, emailTemplate_util_1.loginEmailTemplate)({
                full_name: user.full_name,
                email: user.email,
                loginDate,
            }),
        });
        res.cookie("access_token", access_token, {
            httpOnly: Env_config_1.default.node_env === "development" ? false : true,
            maxAge: Number(Env_config_1.default.cookie_expiry ?? "7") * 24 * 60 * 1000,
            sameSite: Env_config_1.default.node_env === "development" ? "lax" : "none",
            secure: Env_config_1.default.node_env === "development" ? false : true,
        });
        res.status(201).json({
            message: "Login successfully",
            data: {
                data: user,
                access_token,
            },
            status: "success",
            success: true,
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.Login = Login;
const getProfile = async (req, res, next) => {
    try {
        const { id } = req.params;
        const user = await user_model_1.default.findOne({ id });
        if (!user) {
            throw new apiError_utils_1.ApiError("user not found", 404);
        }
        res.status(200).json({
            message: "user profiles fetched",
            data: user,
            success: true,
            status: "success",
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.getProfile = getProfile;
const Logout = async (req, res, next) => {
    try {
        res.clearCookie("access_token", {
            httpOnly: Env_config_1.default.node_env === "development" ? false : true,
            maxAge: Date.now(),
            sameSite: Env_config_1.default.node_env === "development" ? "lax" : "none",
            secure: Env_config_1.default.node_env === "development" ? false : true,
        });
        res.status(200).json({
            message: "logout successfully",
            data: null,
            success: true,
            status: "success",
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
// export const forgetPassword = async (
//   req: Request,
//   res: Response,
//   next: NextFunction,
// ) => {
//   try {
//     const { email } = req.body;
//   } catch (error) {
//     console.log(error);
//     next(error);
//   }
// };
