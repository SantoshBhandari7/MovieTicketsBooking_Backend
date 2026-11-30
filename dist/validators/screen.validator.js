"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ScreenQuery = exports.getScreenByIdSchema = exports.deleteScreenSchema = exports.updateScreenSchema = exports.createScreenSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const enum_types_1 = require("../@types/enum.types");
const mongoose_1 = __importDefault(require("mongoose"));
exports.createScreenSchema = zod_1.default.object({
    body: zod_1.default.object({
        name: zod_1.default
            .string({
            error: (issue) => issue.input === null ? "name is required" : "name must be string",
        })
            .min(3, "at least  3 character in name")
            .max(100, "should not exceed than 100 character"),
        cinema: zod_1.default.string({
            error: (issue) => issue.input === null ? "cinema is required" : "cinema must be string",
        }),
        totalSeats: zod_1.default.object({
            seats: zod_1.default.array(zod_1.default.object({
                seatNumber: zod_1.default.coerce.number({
                    error: (issue) => issue.input === null
                        ? "seat number is required"
                        : "seatNumber must be number",
                }),
                row: zod_1.default.string({
                    error: (issue) => issue.input === null ? "row is required" : "row must be string",
                }),
                type: zod_1.default.enum(enum_types_1.Type, {
                    error: "seat type is invalid",
                }),
            })),
        }),
    }),
});
exports.updateScreenSchema = zod_1.default.object({
    body: zod_1.default.object({
        name: zod_1.default.string({
            error: "name must be string",
        }),
        cinema: zod_1.default.string({
            error: "cinema must be string",
        }),
        totalSeats: zod_1.default.object({
            seats: zod_1.default.array(zod_1.default.object({
                seatNumber: zod_1.default.coerce.number({
                    error: "seat number must be number",
                }),
                row: zod_1.default.string({
                    error: "row must be string",
                }),
                type: zod_1.default.enum(enum_types_1.Type, {
                    error: "Invalid type",
                }),
            })),
        }),
    }),
});
exports.deleteScreenSchema = zod_1.default.object({
    params: zod_1.default.object({
        id: zod_1.default
            .string()
            .refine((id) => mongoose_1.default.Types.ObjectId.isValid(id), "Invalid id"),
    }),
});
exports.getScreenByIdSchema = zod_1.default.object({
    params: zod_1.default.object({
        id: zod_1.default
            .string()
            .refine((id) => mongoose_1.default.Types.ObjectId.isValid(id), "Invalid id"),
    }),
});
exports.ScreenQuery = zod_1.default.object({
    query: zod_1.default.object({
        query: zod_1.default.string().optional(),
        order: zod_1.default.enum(["DESC", "ASC"]).default("DESC"),
        sortBy: zod_1.default.string().default("createdAt"),
    }),
});
