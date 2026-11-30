"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const enum_types_1 = require("../@types/enum.types");
const screenSchema = new mongoose_1.default.Schema({
    name: {
        type: String,
        required: [true, "name is required"],
    },
    cinema: {
        type: mongoose_1.default.Types.ObjectId,
        ref: "cinema",
        required: true,
    },
    totalSeats: {
        seats: [
            {
                seatNumber: {
                    type: Number,
                },
                row: {
                    type: String,
                },
                type: {
                    type: String,
                    enum: Object.values(enum_types_1.Type),
                    default: "REGULAR",
                },
            },
        ],
        isActive: {
            type: Boolean,
            required: true,
        },
    },
}, { timestamps: true });
const Screen = mongoose_1.default.model("screen", screenSchema);
exports.default = Screen;
