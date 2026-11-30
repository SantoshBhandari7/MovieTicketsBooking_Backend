"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const enum_types_1 = require("../@types/enum.types");
const paymentSchema = new mongoose_1.default.Schema({
    booking: {
        type: mongoose_1.default.Types.ObjectId,
        ref: "booking",
        required: true,
    },
    user: {
        type: mongoose_1.default.Types.ObjectId,
        ref: "user",
        required: true,
    },
    amount: {
        type: Number,
        required: true,
        min: 0,
    },
    provider: {
        type: String,
        enum: Object.values(enum_types_1.Provider),
        required: true,
    },
    transactionId: {
        type: String,
        unique: true,
        sparse: true,
    },
}, { timestamps: true });
const Payment = mongoose_1.default.model("payment", paymentSchema);
exports.default = Payment;
