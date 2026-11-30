"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteShow = exports.updateShow = exports.createShow = exports.getShowById = exports.getAllShow = void 0;
const show_model_1 = __importDefault(require("../models/show.model"));
const apiError_utils_1 = require("../utils/apiError.utils");
const movie_model_1 = __importDefault(require("../models/movie.model"));
const screen_model_1 = __importDefault(require("../models/screen.model"));
const getAllShow = async (req, res, next) => {
    try {
        const shows = await show_model_1.default.find();
        res.status(200).json({
            message: "all show fetched",
            data: shows,
            status: "success",
            success: true,
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.getAllShow = getAllShow;
const getShowById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const show = await show_model_1.default.findById(id);
        if (!show) {
            throw new apiError_utils_1.ApiError("show does not exists with given id", 404);
        }
        res.status(200).json({
            message: "Show fetched",
            data: show,
            status: "success",
            success: true,
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.getShowById = getShowById;
const createShow = async (req, res, next) => {
    try {
        const { movie, screen, startTime, endTime, ticketPrice, status } = req.body;
        if (!movie ||
            !screen ||
            !startTime ||
            !endTime ||
            !ticketPrice ||
            !status) {
            throw new apiError_utils_1.ApiError("all filed are required", 409);
        }
        const show = new show_model_1.default({ startTime, endTime, ticketPrice, status });
        const movieShow = await movie_model_1.default.findOne({ _id: movie });
        if (!movieShow) {
            throw new apiError_utils_1.ApiError(`Movie:${movie} not found `, 404);
        }
        show.movie = movieShow._id;
        const screenShow = await screen_model_1.default.findOne({ _id: screen });
        if (!screenShow) {
            throw new apiError_utils_1.ApiError(`Screen:${screen} not found`, 404);
        }
        show.screen = screenShow._id;
        show.save();
        res.status(200).json({
            message: "show create successfully",
            data: show,
            status: "success",
            success: true,
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.createShow = createShow;
const updateShow = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { movie, screen, startTime, endTime, ticketPrice, status } = req.body;
        const show = await show_model_1.default.findById(id);
        if (!show) {
            throw new apiError_utils_1.ApiError("show not found", 404);
        }
        if (movie)
            show.movie = movie;
        if (screen)
            show.screen = screen;
        if (startTime)
            show.startTime = startTime;
        if (endTime)
            show.endTime = endTime;
        if (status)
            show.status = status;
        if (ticketPrice)
            show.ticketPrice = ticketPrice;
        await show.save();
        res.status(201).json({
            message: "show updated",
            data: show,
            success: true,
            status: "success",
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.updateShow = updateShow;
const deleteShow = async (req, res, next) => {
    try {
        const { id } = req.params;
        const show = await show_model_1.default.findByIdAndDelete(id);
        if (!show) {
            throw new apiError_utils_1.ApiError("show not found", 404);
        }
        res.status(200).json({
            message: "show deleted successfully",
            data: null,
            status: "success",
            success: true,
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.deleteShow = deleteShow;
