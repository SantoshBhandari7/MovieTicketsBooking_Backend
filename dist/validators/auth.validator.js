"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginSchema = exports.userRegisterSchema = void 0;
const zod_1 = __importDefault(require("zod"));
exports.userRegisterSchema = zod_1.default.object({
    body: zod_1.default.object({
        full_name: zod_1.default
            .string({
            error: (issue) => issue.input === null
                ? "fullname is required"
                : "fullname must be string",
        })
            .min(3, "fullname must be 3 character long")
            .max(100, "fullname must not exceed 100 character"),
        password: zod_1.default.string({
            error: (issue) => issue.input === null
                ? "password is required"
                : "password must be string",
        }),
        email: zod_1.default.string({
            error: (issue) => issue.input === undefined
                ? "email is required"
                : "Invalid email format",
        }),
        // phone:z.string()
    }),
    params: zod_1.default.object({}).default({}),
    query: zod_1.default.object({}).default({}),
});
exports.loginSchema = zod_1.default.object({
    body: zod_1.default.object({
        email: zod_1.default.string({
            error: (issue) => issue.input === undefined
                ? "email is required"
                : "Invalid email format",
        }),
        password: zod_1.default.string({
            error: (issue) => issue.input === null
                ? "password is required"
                : "password must be string",
        }),
    }),
});
