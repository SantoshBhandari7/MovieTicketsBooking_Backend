"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.showQuery = exports.getByIdShowSchema = exports.deleteShowSchema = exports.updateShowSchema = exports.createShowSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const enum_types_1 = require("../@types/enum.types");
const mongoose_1 = __importDefault(require("mongoose"));
exports.createShowSchema = zod_1.default.object({
    body: zod_1.default.object({
        movie: zod_1.default
            .string({
            error: (issue) => issue.input === null ? "movie is required" : "movie must be string",
        })
            .min(3, "at least 3 character long")
            .max(100, "should not exceed than 100 character"),
        screen: zod_1.default.string({
            error: (issue) => issue.input === null ? "screen is required" : "screen must be required",
        }),
        startTime: zod_1.default.date({
            error: (issue) => issue.input === null
                ? "start time is required"
                : "start time must be date",
        }),
        endTime: zod_1.default.date({
            error: (issue) => issue.input === null
                ? "start time is required"
                : "start time must be date",
        }),
        ticketPrice: zod_1.default.coerce
            .number({
            error: (issue) => issue.input === null
                ? "ticketPrice is required"
                : "ticketPrice must be number",
        })
            .min(0),
        status: zod_1.default.enum(enum_types_1.Status, {
            error: "Invalid status",
        }),
    }),
});
exports.updateShowSchema = zod_1.default.object({
    body: zod_1.default.object({
        movie: zod_1.default.string({
            error: "movie is required",
        }),
        screen: zod_1.default.string({
            error: "screen is required",
        }),
        startTime: zod_1.default.date({
            error: "startTime must be date",
        }),
        endTime: zod_1.default.date({
            error: "endDate must be date",
        }),
        ticketPrice: zod_1.default.coerce.number({
            error: "ticketPrice must be number",
        }),
    }),
});
exports.deleteShowSchema = zod_1.default.object({
    params: zod_1.default.object({
        id: zod_1.default
            .string()
            .refine((id) => mongoose_1.default.Types.ObjectId.isValid(id), "invalid id"),
    }),
});
exports.getByIdShowSchema = zod_1.default.object({
    params: zod_1.default.object({
        id: zod_1.default
            .string()
            .refine((id) => mongoose_1.default.Types.ObjectId.isValid(id), "invalid id"),
    }),
});
exports.showQuery = zod_1.default.object({
    query: zod_1.default.object({
        query: zod_1.default.string().optional(),
        order: zod_1.default.enum(["DESC", "ASC"]).default("DESC"),
        sortBy: zod_1.default.string().default("createdAt"),
    }),
});
