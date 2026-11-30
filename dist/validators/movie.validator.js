"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MovieQuery = exports.deleteMovieSchema = exports.MovieByIdSchema = exports.updateMovieSchema = exports.createMovieSchema = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const zod_1 = __importDefault(require("zod"));
exports.createMovieSchema = zod_1.default.object({
    body: zod_1.default.object({
        title: zod_1.default
            .string({
            error: (issue) => issue.input === null ? "title is required" : "title must be string",
        })
            .min(3, "title should at least 3 character long")
            .max(100, "title should not exceed than 100 character"),
        description: zod_1.default
            .string({
            error: (issue) => issue.input === null
                ? "description is required"
                : "description must be string",
        })
            .min(25, "description should be at least 25 character long")
            .max(500, "description should not be exceed than 500 character"),
        duration: zod_1.default.coerce
            .number({
            error: (issue) => issue.input === null
                ? "duration is required"
                : "duration must be number",
        })
            .min(0),
        language: zod_1.default
            .string({
            error: (issue) => issue.input === null
                ? "language is required"
                : "language must be string",
        })
            .default("Nepali"),
        releaseDate: zod_1.default.coerce.date({
            error: (issue) => issue.input === null
                ? "release date is required"
                : "release date must be in date",
        }),
    }),
});
exports.updateMovieSchema = zod_1.default.object({
    body: zod_1.default.object({
        title: zod_1.default.string({
            error: "title must be string",
        }),
        description: zod_1.default.string({
            error: "description must be string",
        }),
        duration: zod_1.default.coerce.number({
            error: "duration must be number",
        }),
        language: zod_1.default.string({
            error: "language must be string",
        }),
        releaseDate: zod_1.default.date({
            error: "release date must be real time date",
        }),
    }),
});
exports.MovieByIdSchema = zod_1.default.object({
    params: zod_1.default.object({
        id: zod_1.default
            .string()
            .refine((id) => mongoose_1.default.Types.ObjectId.isValid(id), "invalid id"),
    }),
});
exports.deleteMovieSchema = zod_1.default.object({
    params: zod_1.default.object({
        id: zod_1.default
            .string()
            .refine((id) => mongoose_1.default.Types.ObjectId.isValid(id), "invalid id"),
    }),
});
exports.MovieQuery = zod_1.default.object({
    query: zod_1.default.object({
        query: zod_1.default.string().optional(),
        order: zod_1.default.enum(["DESC", "ASC"]).default("DESC"),
        sortBy: zod_1.default.string().default("createdAt"),
    }),
});
