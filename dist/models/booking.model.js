"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const enum_types_1 = require("../@types/enum.types");
const bookingSchema = new mongoose_1.default.Schema({
    bookingNumber: {
        type: Number,
        required: true,
    },
    user: {
        type: mongoose_1.default.Types.ObjectId,
        ref: "user",
        required: true,
    },
    seats: [
        {
            type: mongoose_1.default.Types.ObjectId,
            ref: "showseats",
            required: true,
        },
    ],
    show: {
        type: mongoose_1.default.Types.ObjectId,
        ref: "show",
        required: true,
    },
    totalAmount: {
        type: Number,
        required: true,
        min: 0,
    },
    status: {
        type: String,
        enum: Object.values(enum_types_1.BookingStatus),
        default: "PENDING",
    },
    paymentStatus: {
        type: String,
        enum: Object.values(enum_types_1.PaymentStatus),
        default: "UNPAID",
    },
    expireAt: {
        type: Date,
        default: null,
    },
}, { timestamps: true });
const Booking = mongoose_1.default.model("booking", bookingSchema);
exports.default = Booking;
