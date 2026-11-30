"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const movieSchema = new mongoose_1.default.Schema({
    title: {
        type: String,
        required: [true, "title is required"],
    },
    description: {
        type: String,
        required: true,
    },
    duration: {
        type: Number,
        required: true,
    },
    language: {
        type: String,
        required: true,
    },
    releaseDate: {
        type: Date,
        required: true,
    },
    poster: {
        type: {
            path: {
                type: String,
                required: [true, "path is required"],
            },
            public_id: {
                type: String,
                required: [true, "public_id is required"],
            },
        },
        default: null,
    },
}, { timestamps: true });
const Movie = mongoose_1.default.model("movie", movieSchema);
exports.default = Movie;
