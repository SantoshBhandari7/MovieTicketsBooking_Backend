"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteSeat = exports.updateSeats = exports.createSeats = exports.getSeatsById = exports.getAllSeats = void 0;
const showSteat_model_1 = __importDefault(require("../models/showSteat.model"));
const apiError_utils_1 = require("../utils/apiError.utils");
const show_model_1 = __importDefault(require("../models/show.model"));
const booking_model_1 = __importDefault(require("../models/booking.model"));
const getPagination_util_1 = require("../utils/getPagination.util");
const getAllSeats = async (req, res, next) => {
    try {
        const { query, order = "DESC", sortBy = "createdAt", limit = 10, page = 1, } = req.query;
        const perPage = Number(limit);
        const currentPage = Number(page);
        const skip = perPage * (currentPage - 1);
        const filter = {};
        if (query) {
            filter.$or = [
                {
                    seatNumber: {
                        $regex: query,
                        $options: "i",
                    },
                },
                {
                    row: {
                        $regex: query,
                        $options: "i",
                    },
                },
                {
                    type: {
                        $regex: query,
                        $options: "i",
                    },
                },
            ];
        }
        const seats = await showSteat_model_1.default.find(filter)
            .limit(perPage)
            .skip(skip)
            .sort({ [sortBy]: order === "DESC" ? -1 : 1 });
        const total_count = await showSteat_model_1.default.countDocuments(filter);
        res.status(200).json({
            message: "all seats fetched",
            data: {
                seats,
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
exports.getAllSeats = getAllSeats;
const getSeatsById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const seat = await showSteat_model_1.default.findById(id);
        if (!seat) {
            throw new apiError_utils_1.ApiError("Seat not found", 404);
        }
        res.status(200).json({
            message: "seat fetch",
            data: seat,
            success: true,
            status: "success",
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.getSeatsById = getSeatsById;
const createSeats = async (req, res, next) => {
    try {
        const { seatNumber, show, seatType, price, status, holdExpiredAt, booking, } = req.body;
        const seat = await showSteat_model_1.default.findOne({ seatNumber, show });
        if (seat) {
            throw new apiError_utils_1.ApiError("seat already exists", 409);
        }
        const newSeat = new showSteat_model_1.default({
            seatNumber,
            seatType,
            price,
            status,
            holdExpiredAt,
        });
        const showSeat = await show_model_1.default.findOne({ _id: show });
        if (!showSeat) {
            throw new apiError_utils_1.ApiError(`showSeat:${showSeat} not found`, 404);
        }
        newSeat.show = showSeat._id;
        const showBooking = await booking_model_1.default.findOne({ _id: booking });
        if (!showBooking) {
            throw new apiError_utils_1.ApiError(`bookingShow:${showBooking} not found`, 404);
        }
        newSeat.booking = showBooking._id;
        await newSeat.save();
        res.status(201).json({
            message: "show seats create successfully",
            data: newSeat,
            success: true,
            status: "success",
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.createSeats = createSeats;
const updateSeats = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { seatNumber, show, seatType, price, status, holdExpiredAt, booking, } = req.body;
        const seat = await showSteat_model_1.default.findById(id);
        if (!seat) {
            throw new apiError_utils_1.ApiError("seat not found", 404);
        }
        if (seatNumber)
            seat.seatNumber = seatNumber;
        if (seatType)
            seat.seatType = seatType;
        if (show)
            seat.show = show;
        if (price)
            seat.price = price;
        if (status)
            seat.status = status;
        await seat.save();
        res.status(200).json({
            message: "seat update success",
            data: seat,
            status: "success",
            success: true,
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.updateSeats = updateSeats;
const deleteSeat = async (req, res, next) => {
    try {
        const { id } = req.params;
        const seat = await showSteat_model_1.default.findByIdAndDelete(id);
        if (!seat) {
            throw new apiError_utils_1.ApiError("seat not found", 404);
        }
        res.status(200).json({
            message: "seat delete success",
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
exports.deleteSeat = deleteSeat;
