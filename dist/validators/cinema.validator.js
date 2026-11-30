"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.cinemaQuery = exports.deleteCinemaSchema = exports.cinemaByIdSchema = exports.updateCinemaSchema = exports.createCinemaSchema = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const zod_1 = __importDefault(require("zod"));
exports.createCinemaSchema = zod_1.default.object({
    body: zod_1.default.object({
        name: zod_1.default
            .string({
            error: (issue) => issue.input === null ? "name is required" : "name must be string",
        })
            .min(3, "cinema name should be at least 3 character long")
            .max(100, "cinema name should not be exceed than 100 characters"),
    }),
    location: zod_1.default.string({
        error: (issue) => issue.input === null ? "location is required" : "location must be string",
    }),
    phone: zod_1.default
        .string({
        error: (issue) => issue.input === null ? "phone is required" : "phone must be string",
    })
        .regex(/^[0-9]{10}$/, "phone should be exact 10 digit number"),
    isActive: zod_1.default.boolean({
        error: (issue) => issue.input === null
            ? "isActive is required"
            : "is Active should be in boolean",
    }),
});
exports.updateCinemaSchema = zod_1.default.object({
    body: zod_1.default.object({
        name: zod_1.default.string({
            error: "name must be string",
        }),
        location: zod_1.default.string({
            error: "location should be string",
        }),
        phone: zod_1.default.string({
            error: "phone should be string",
        }),
        isActive: zod_1.default.boolean({
            error: "isActive should be boolean",
        }),
    }),
});
exports.cinemaByIdSchema = zod_1.default.object({
    params: zod_1.default.object({
        id: zod_1.default
            .string()
            .refine((id) => mongoose_1.default.Types.ObjectId.isValid(id), "invalid id"),
    }),
});
exports.deleteCinemaSchema = zod_1.default.object({
    params: zod_1.default.object({
        id: zod_1.default
            .string()
            .refine((id) => mongoose_1.default.Types.ObjectId.isValid(id), "invalid id"),
    }),
});
exports.cinemaQuery = zod_1.default.object({
    query: zod_1.default.object({
        query: zod_1.default.string().optional(),
        order: zod_1.default.enum(["DESC", "ASC"]).default("DESC"),
        sortBy: zod_1.default.string().default("createdAt"),
    }),
});
