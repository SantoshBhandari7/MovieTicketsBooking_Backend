"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteScreen = exports.updateScreen = exports.createScreen = exports.getScreenById = exports.getAllScreen = void 0;
const screen_model_1 = __importDefault(require("../models/screen.model"));
const apiError_utils_1 = require("../utils/apiError.utils");
const cinema_model_1 = __importDefault(require("../models/cinema.model"));
const getPagination_util_1 = require("../utils/getPagination.util");
const getAllScreen = async (req, res, next) => {
    try {
        const { query, order = "DESC", sortBy = "createdAt", limit = 10, page = 1, } = req.query;
        const perPage = Number(limit);
        const currentPage = Number(page);
        const skip = perPage * (currentPage - 1);
        const filter = {};
        if (query) {
            filter.$or = [
                {
                    name: {
                        $regex: query,
                        $options: "i",
                    },
                },
                {
                    screenNumber: {
                        $regex: query,
                        $options: "i",
                    },
                },
            ];
        }
        const screens = await screen_model_1.default.find(filter)
            .populate("cinema")
            .limit(perPage)
            .skip(skip)
            .sort({ [sortBy]: order === "DESC" ? -1 : 1 });
        const total_count = await screen_model_1.default.countDocuments(filter);
        res.status(200).json({
            message: "Screen fetched success",
            data: {
                screens,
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
exports.getAllScreen = getAllScreen;
const getScreenById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const screen = await screen_model_1.default.findById(id).populate("cinema");
        if (!screen) {
            throw new apiError_utils_1.ApiError("Screen not found", 404);
        }
        res.status(200).json({
            message: "screen fetch successfully",
            data: screen,
            success: true,
            status: "success",
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.getScreenById = getScreenById;
const createScreen = async (req, res, next) => {
    try {
        const { name, cinema, totalSeats } = req.body;
        if (!name || !cinema || !totalSeats) {
            throw new apiError_utils_1.ApiError("All field are required", 400);
        }
        const screen = await screen_model_1.default.findOne({ name, cinema });
        if (screen) {
            throw new apiError_utils_1.ApiError("Screen already exists", 409);
        }
        const newScreen = new screen_model_1.default({ name, totalSeats });
        const screenCinema = await cinema_model_1.default.findOne({ _id: cinema });
        if (!screenCinema) {
            throw new apiError_utils_1.ApiError(`screenCinema:${screenCinema} not found`, 404);
        }
        newScreen.cinema = screenCinema._id;
        await newScreen.save();
        res.status(201).json({
            message: "screen create successfully",
            data: newScreen,
            success: true,
            status: "success",
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.createScreen = createScreen;
const updateScreen = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { name, cinema, totalSeats } = req.body;
        const screen = await screen_model_1.default.findById(id);
        if (!screen) {
            throw new apiError_utils_1.ApiError("screen not found", 404);
        }
        if (name)
            screen.name = name;
        if (cinema)
            screen.cinema = cinema;
        if (totalSeats)
            screen.totalSeats = totalSeats;
        await screen.save();
        res.status(201).json({
            message: "screen updated successfully",
            data: screen,
            status: "success",
            success: true,
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.updateScreen = updateScreen;
const deleteScreen = async (req, res, next) => {
    try {
        const { id } = req.params;
        const screen = await screen_model_1.default.findByIdAndDelete(id);
        if (!screen) {
            throw new apiError_utils_1.ApiError("screen not found", 404);
        }
        res.status(200).json({
            message: "screen deleted",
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
exports.deleteScreen = deleteScreen;
