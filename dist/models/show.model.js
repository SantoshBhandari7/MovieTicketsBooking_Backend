"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const enum_types_1 = require("../@types/enum.types");
const showSchema = new mongoose_1.default.Schema({
    movie: {
        type: mongoose_1.default.Types.ObjectId,
        ref: "movie",
        required: true,
    },
    screen: {
        type: mongoose_1.default.Types.ObjectId,
        ref: "screen",
        required: true,
    },
    startTime: {
        type: Date,
        required: true,
    },
    endTime: {
        type: Date,
        required: true,
    },
    ticketPrice: {
        type: Number,
        required: true,
        min: 0,
    },
    status: {
        type: String,
        enum: Object.values(enum_types_1.Status),
        //   enum :
        default: " SCHEDULED",
    },
}, { timestamps: true });
const Show = mongoose_1.default.model("show", showSchema);
exports.default = Show;
