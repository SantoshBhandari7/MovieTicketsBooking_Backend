"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const cinemaSchema = new mongoose_1.default.Schema({
    name: {
        type: String,
        required: [true, "cinema name is required"],
    },
    location: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
        required: true,
    },
    isActive: {
        type: Boolean,
        required: true,
    },
}, { timestamps: true });
const Cinema = mongoose_1.default.model("cinema", cinemaSchema);
exports.default = Cinema;
