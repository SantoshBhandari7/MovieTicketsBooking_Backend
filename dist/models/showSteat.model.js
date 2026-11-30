"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const enum_types_1 = require("../@types/enum.types");
const showSeatSchema = new mongoose_1.default.Schema({
    seatNumber: {
        type: Number,
        required: true,
    },
    show: {
        type: mongoose_1.default.Types.ObjectId,
        ref: "show",
        required: true,
    },
    seatType: {
        type: String,
        enum: Object.values(enum_types_1.Type),
        required: true,
    },
    price: {
        type: Number,
        required: true,
        min: 0,
    },
    status: {
        type: String,
        enum: Object.values(enum_types_1.SeatStatus),
        default: "AVAILABLE",
    },
    holdExpiredAt: {
        type: Date,
        default: null,
    },
    booking: {
        type: mongoose_1.default.Types.ObjectId,
        ref: "booking",
        required: true,
    },
}, { timestamps: true });
const ShowSeat = mongoose_1.default.model("showseats", showSeatSchema);
exports.default = ShowSeat;
