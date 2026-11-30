"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteCinema = exports.updateCinema = exports.createCinema = exports.getCinemaById = exports.getAllCinema = void 0;
const cinema_model_1 = __importDefault(require("../models/cinema.model"));
const apiError_utils_1 = require("../utils/apiError.utils");
const getPagination_util_1 = require("../utils/getPagination.util");
const getAllCinema = async (req, res, next) => {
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
                    location: {
                        $regex: query,
                        $options: "i",
                    },
                },
            ];
        }
        const cinemas = await cinema_model_1.default.find(filter)
            .limit(perPage)
            .skip(skip)
            .sort({ [sortBy]: order === "DESC" ? -1 : 1 });
        const total_count = await cinema_model_1.default.countDocuments(filter);
        res.status(200).json({
            message: "Cinema is fetched successfully",
            data: {
                cinemas,
                pagination: (0, getPagination_util_1.getPagination)(total_count, perPage, currentPage),
            },
            status: "Success",
            success: true,
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.getAllCinema = getAllCinema;
const getCinemaById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const cinema = await cinema_model_1.default.findById(id);
        if (!cinema) {
            throw new apiError_utils_1.ApiError("There no cinema is exists with that id", 404);
        }
        res.status(200).json({
            message: "Cinema fetched success fully",
            data: cinema,
            status: "success",
            success: true,
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.getCinemaById = getCinemaById;
const createCinema = async (req, res, next) => {
    try {
        const { name, location, phone, isActive } = req.body;
        if (!name || !location || !phone || !isActive) {
            throw new apiError_utils_1.ApiError("all fields are required", 400);
        }
        const oldCinema = await cinema_model_1.default.findOne({ name, location });
        if (oldCinema) {
            throw new apiError_utils_1.ApiError("This cinema is already exists", 409);
        }
        const cinema = new cinema_model_1.default({ name, location, phone, isActive });
        await cinema.save();
        res.status(201).json({
            message: "Cinema create successfully",
            data: cinema,
            success: true,
            status: "success",
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.createCinema = createCinema;
const updateCinema = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { name, location, phone, isActive } = req.body;
        const cinema = await cinema_model_1.default.findByIdAndUpdate(id);
        if (!cinema) {
            throw new apiError_utils_1.ApiError("cinema is not found", 404);
        }
        const newCinema = new cinema_model_1.default({ name, location, phone, isActive });
        await newCinema.save();
        res.status(200).json({
            message: "Cinema updated",
            data: newCinema,
            success: true,
            status: "success",
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.updateCinema = updateCinema;
const deleteCinema = async (req, res, next) => {
    try {
        const { id } = req.params;
        const cinema = await cinema_model_1.default.findByIdAndDelete(id);
        if (!cinema) {
            throw new apiError_utils_1.ApiError("cinema not found with given id", 404);
        }
        res.status(200).json({
            message: "cinema delete success",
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
exports.deleteCinema = deleteCinema;
