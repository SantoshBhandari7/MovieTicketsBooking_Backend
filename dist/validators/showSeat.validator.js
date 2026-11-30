"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShowSeatsQuery = exports.getByIdShowSeatsSchema = exports.deleteShowSeatsSchema = exports.updateShowSeatsSchema = exports.createShowSeatsSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const enum_types_1 = require("../@types/enum.types");
const mongoose_1 = __importDefault(require("mongoose"));
exports.createShowSeatsSchema = zod_1.default.object({
    body: zod_1.default.object({
        seatNumber: zod_1.default.coerce
            .number({
            error: (issue) => issue.input === null
                ? "seatNumber is required"
                : "seatNumber must be number",
        })
            .default(0),
        show: zod_1.default.string({
            error: (issue) => issue.input === null ? "show is required" : "show must be string",
        }),
        seatType: zod_1.default.enum(enum_types_1.Type, {
            error: (issue) => issue.input === null ? "type is required" : "type must be valid",
        }),
        price: zod_1.default.coerce
            .number({
            error: (issue) => issue.input === null ? "price is required" : "price must be number",
        })
            .default(0),
        booking: zod_1.default.string({
            error: (issue) => issue.input === null ? "booking is required" : "booking must be string",
        }),
    }),
});
exports.updateShowSeatsSchema = zod_1.default.object({
    body: zod_1.default.object({
        seatNumber: zod_1.default.coerce.number({
            error: "seatNumber must be number",
        }),
        show: zod_1.default.string({
            error: "show must be string",
        }),
        seatType: zod_1.default.enum(enum_types_1.Type, {
            error: "seatType must be valid",
        }),
        price: zod_1.default.coerce.number({
            error: "price must be string",
        }),
    }),
});
exports.deleteShowSeatsSchema = zod_1.default.object({
    params: zod_1.default.object({
        id: zod_1.default
            .string()
            .refine((id) => mongoose_1.default.Types.ObjectId.isValid(id), "invalid id"),
    }),
});
exports.getByIdShowSeatsSchema = zod_1.default.object({
    params: zod_1.default.object({
        id: zod_1.default
            .string()
            .refine((id) => mongoose_1.default.Types.ObjectId.isValid(id), "invalid id"),
    }),
});
exports.ShowSeatsQuery = zod_1.default.object({
    query: zod_1.default.object({
        query: zod_1.default.string().optional(),
        order: zod_1.default.enum(["DESC", "ASC"]).default("DESC"),
        sortBy: zod_1.default.string().default("createdAt"),
    }),
});
