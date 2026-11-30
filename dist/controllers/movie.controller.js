"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteMovie = exports.updateMovie = exports.createMovie = exports.getMovieById = exports.getAllMovies = void 0;
const movie_model_1 = __importDefault(require("../models/movie.model"));
const apiError_utils_1 = require("../utils/apiError.utils");
const cloudinary_utils_1 = require("../utils/cloudinary.utils");
const getPagination_util_1 = require("../utils/getPagination.util");
const folder = "/posters";
const getAllMovies = async (req, res, next) => {
    try {
        const { query, order = "DESC", sortBy = "createdAt", limit = 10, page = 1, } = req.query;
        const perPage = Number(limit);
        const currentPage = Number(page);
        const skip = perPage * (currentPage - 1);
        const filter = {};
        if (query) {
            filter.$or = [
                {
                    title: {
                        $regex: query,
                        $options: "i",
                    },
                    description: {
                        $regex: query,
                        $options: "i",
                    },
                },
            ];
        }
        const movies = await movie_model_1.default.find(filter)
            .limit(perPage)
            .skip(skip)
            .sort({ [sortBy]: order === "DESC" ? -1 : 1 });
        const total_count = await movie_model_1.default.countDocuments(filter);
        res.status(200).json({
            message: "Movies fetched successfully",
            data: {
                movies,
                pagination: (0, getPagination_util_1.getPagination)(total_count, perPage, currentPage),
            },
            success: true,
            status: "success",
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.getAllMovies = getAllMovies;
const getMovieById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const movie = await movie_model_1.default.findById(id);
        if (!movie) {
            throw new apiError_utils_1.ApiError("movie with this id is not found", 404);
        }
        res.status(200).json({
            message: "Movie fetch",
            data: movie,
            success: true,
            status: "success",
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.getMovieById = getMovieById;
const createMovie = async (req, res, next) => {
    try {
        const { title, description, duration, language, releaseDate } = req.body;
        const poster = req.file;
        if (!title || !description || !duration || !language || !releaseDate) {
            throw new apiError_utils_1.ApiError("all fields are required", 400);
        }
        const oldMovie = await movie_model_1.default.findOne({ title });
        if (oldMovie) {
            throw new apiError_utils_1.ApiError("Movie with this name is already exists", 409);
        }
        const movie = new movie_model_1.default({
            title,
            description,
            duration,
            language,
            releaseDate,
        });
        if (poster) {
            const { path, public_id } = await (0, cloudinary_utils_1.upload)(poster, folder);
            movie.poster = {
                path,
                public_id,
            };
        }
        await movie.save();
        res.status(201).json({
            message: "movie created successfully",
            data: movie,
            status: "success",
            success: true,
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.createMovie = createMovie;
const updateMovie = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { title, description, duration, language, releaseDate } = req.body;
        const file = req.file;
        const movie = await movie_model_1.default.findOne({ _id: id });
        if (!movie) {
            throw new apiError_utils_1.ApiError("Movie not found with given id", 404);
        }
        if (title)
            movie.title = title;
        if (description)
            movie.description = description;
        if (duration)
            movie.duration = duration;
        if (language)
            movie.language = language;
        if (releaseDate)
            movie.releaseDate = releaseDate;
        if (file) {
            if (movie.poster?.public_id) {
                await (0, cloudinary_utils_1.removeFile)(movie.poster.public_id);
            }
            const { path, public_id } = await (0, cloudinary_utils_1.upload)(file, folder);
            movie.poster = {
                path,
                public_id,
            };
        }
        await movie.save();
        res.status(200).json({
            message: "movie updated successfully",
            data: movie,
            success: true,
            status: "success",
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.updateMovie = updateMovie;
const deleteMovie = async (req, res, next) => {
    try {
        const { id } = req.params;
        const file = req.file;
        const movie = await movie_model_1.default.findOne({ _id: id });
        if (!movie) {
            throw new apiError_utils_1.ApiError("movie not found with that id", 404);
        }
        if (movie.poster?.public_id) {
            await (0, cloudinary_utils_1.removeFile)(movie.poster.public_id);
        }
        await movie.deleteOne();
        res.status(200).json({
            message: "movie deleted successfully",
            data: null,
            success: true,
            status: "success",
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.deleteMovie = deleteMovie;
