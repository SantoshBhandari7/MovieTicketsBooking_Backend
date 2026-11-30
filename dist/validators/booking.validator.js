"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingQuerySchema = exports.getByIdBookingSchema = exports.deleteBookingSchema = exports.updateBookingSchema = exports.createBookingSchema = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const zod_1 = __importDefault(require("zod"));
exports.createBookingSchema = zod_1.default.object({
    body: zod_1.default.object({
        user: zod_1.default.string({
            error: (issue) => issue.input === null ? "user is required" : "user must be string",
        }),
        bookingNumber: zod_1.default.coerce
            .number({
            error: (issue) => issue.input === null
                ? "booking number is required"
                : "booking number should be number",
        })
            .min(0),
        seats: zod_1.default
            .string({
            error: (issue) => issue.input === null ? "seat is required" : "seats must be string",
        })
            .min(0),
    }),
    show: zod_1.default.string({
        error: (issue) => issue.input === null ? "show is required" : "show must be string",
    }),
    totalAmount: zod_1.default.coerce
        .number({
        error: (issue) => issue.input === null
            ? "total amount is required"
            : "amount must be in number",
    })
        .min(0)
        .int("number should be positive"),
});
exports.updateBookingSchema = zod_1.default.object({
    body: zod_1.default.object({
        bookingNumber: zod_1.default.coerce
            .number({
            error: "bookingNumber is must be number",
        })
            .min(0),
        user: zod_1.default.string({
            error: "user must be in number",
        }),
        seats: zod_1.default.string({
            error: "seats must be string",
        }),
        show: zod_1.default.string({
            error: "show must be string",
        }),
        totalAmount: zod_1.default.coerce.number({
            error: "amount must be number",
        }),
    }),
});
exports.deleteBookingSchema = zod_1.default.object({
    params: zod_1.default.object({
        id: zod_1.default
            .string()
            .refine((id) => mongoose_1.default.Types.ObjectId.isValid(id), "invalid id"),
    }),
});
exports.getByIdBookingSchema = zod_1.default.object({
    params: zod_1.default.object({
        id: zod_1.default
            .string()
            .refine((id) => mongoose_1.default.Types.ObjectId.isValid(id), "invalid id"),
    }),
});
exports.BookingQuerySchema = zod_1.default.object({
    query: zod_1.default.object({
        query: zod_1.default.string().optional(),
        order: zod_1.default.enum(["DESC", "ASC"]).default("DESC"),
        sortBy: zod_1.default.string().default("createdAt"),
    }),
});
