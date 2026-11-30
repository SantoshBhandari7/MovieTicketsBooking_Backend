"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.paymentQuery = exports.getByIdPaymentSchema = exports.deletePaymentSchema = exports.updatePaymentSchema = exports.createPaymentSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const enum_types_1 = require("../@types/enum.types");
const mongoose_1 = __importDefault(require("mongoose"));
exports.createPaymentSchema = zod_1.default.object({
    body: zod_1.default.object({
        booking: zod_1.default.string({
            error: (issue) => issue.input === null ? "booking is required" : "booking must be string",
        }),
        user: zod_1.default.string({
            error: (issue) => issue.input === null ? "user is required" : " user must be string",
        }),
        amount: zod_1.default.coerce.number({
            error: (issue) => issue.input === null ? "amount is required" : "amount must be number",
        }),
        provider: zod_1.default.enum(enum_types_1.Provider, {
            error: (issue) => issue.input === null
                ? "provider is required"
                : "provider must be valid",
        }),
        transactionId: zod_1.default.string({
            error: "transactionId must be string",
        }),
    }),
});
exports.updatePaymentSchema = zod_1.default.object({
    body: zod_1.default.object({
        booking: zod_1.default.string({
            error: "booking must be string",
        }),
        user: zod_1.default.string({
            error: "user must be string",
        }),
        amount: zod_1.default.coerce.number({
            error: "amount must be number",
        }),
        provider: zod_1.default.enum(enum_types_1.Provider, {
            error: "provider must be valid",
        }),
    }),
});
exports.deletePaymentSchema = zod_1.default.object({
    params: zod_1.default.object({
        id: zod_1.default
            .string()
            .refine((id) => mongoose_1.default.Types.ObjectId.isValid(id), "invalid id"),
    }),
});
exports.getByIdPaymentSchema = zod_1.default.object({
    params: zod_1.default.object({
        id: zod_1.default
            .string()
            .refine((id) => mongoose_1.default.Types.ObjectId.isValid(id), "invalid id"),
    }),
});
exports.paymentQuery = zod_1.default.object({
    query: zod_1.default.object({
        query: zod_1.default.string().optional(),
        order: zod_1.default.enum(["DESC", "ASC"]).default("DESC"),
        sortBy: zod_1.default.string().default("createdAt"),
    }),
});
