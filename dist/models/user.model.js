"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const enum_types_1 = require("../@types/enum.types");
const userSchema = new mongoose_1.default.Schema({
    full_name: {
        type: String,
        required: [true, "full name is required"],
    },
    email: {
        type: String,
        required: [true, "email is required"],
    },
    password: {
        type: String,
        required: [true, "password is required"],
    },
    role: {
        type: String,
        enum: Object.values(enum_types_1.Role),
        default: "USER",
    },
    phone: {
        type: String,
    },
    profile_image: {
        type: {
            path: {
                type: String,
                required: [true, "path is required"],
            },
            public_id: {
                type: String,
                required: [true, "path is required"],
            },
        },
        default: null,
    },
}, { timestamps: true });
const User = mongoose_1.default.model("user", userSchema);
exports.default = User;
