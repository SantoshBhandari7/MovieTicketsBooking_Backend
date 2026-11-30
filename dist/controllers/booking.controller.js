"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteBooking = exports.updateBooking = exports.createBooking = exports.getBookingById = exports.getAllBooking = void 0;
const booking_model_1 = __importDefault(require("../models/booking.model"));
const apiError_utils_1 = require("../utils/apiError.utils");
const show_model_1 = __importDefault(require("../models/show.model"));
const user_model_1 = __importDefault(require("../models/user.model"));
const showSteat_model_1 = __importDefault(require("../models/showSteat.model"));
const enum_types_1 = require("../@types/enum.types");
const getPagination_util_1 = require("../utils/getPagination.util");
const getAllBooking = async (req, res, next) => {
    try {
        const { query, order = "DESC", sortBy = "createdAt", page = 1, limit = 10, } = req.query;
        const filter = {};
        const perPage = Number(limit);
        const currentPage = Number(page);
        const skip = perPage * (currentPage - 1);
        if (query) {
            filter.$or = [
                {
                    bookingNumber: Number(query) || -1,
                },
                {
                    status: {
                        $regex: query,
                        $options: "i",
                    },
                },
            ];
        }
        const booking = await booking_model_1.default.find(filter)
            .populate("user")
            .populate("show")
            .populate("seats")
            .limit(perPage)
            .skip(skip)
            .sort({
            [sortBy]: order === "DESC" ? -1 : 1,
        });
        const total_count = await booking_model_1.default.countDocuments(filter);
        res.status(200).json({
            message: "booking fetch",
            data: {
                booking,
                pagination: (0, getPagination_util_1.getPagination)(total_count, perPage, currentPage),
            },
            status: "success",
            success: true,
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.getAllBooking = getAllBooking;
const getBookingById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const booking = await booking_model_1.default.findById(id)
            .populate("user")
            .populate("seats")
            .populate("show");
        if (!booking) {
            throw new apiError_utils_1.ApiError("booking not found", 404);
        }
        res.status(200).json({
            message: "booking fetch",
            data: booking,
            status: "success",
            success: true,
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.getBookingById = getBookingById;
const createBooking = async (req, res, next) => {
    try {
        const { bookingNumber, user, seats, show } = req.body;
        if (!bookingNumber || !user || !seats || seats.length === 0 || !show) {
            throw new apiError_utils_1.ApiError("All fields are required", 409);
        }
        const booking = await booking_model_1.default.findOne({ bookingNumber });
        if (booking) {
            throw new apiError_utils_1.ApiError("this show seats already booked ", 409);
        }
        const newBooking = new booking_model_1.default({
            bookingNumber,
        });
        const bookingUser = await user_model_1.default.findOne({ _id: user });
        if (!bookingUser) {
            throw new apiError_utils_1.ApiError("user not found", 404);
        }
        newBooking.user = bookingUser._id;
        const bookingSeats = await showSteat_model_1.default.find({
            _id: { $in: seats },
        });
        if (bookingSeats.length !== seats.length) {
            throw new apiError_utils_1.ApiError("Some seats not found", 404);
        }
        newBooking.seats = bookingSeats.map((seat) => seat._id);
        const bookingShow = await show_model_1.default.findOne({ show });
        if (!bookingShow) {
            throw new apiError_utils_1.ApiError(`show:${show} not found`, 404);
        }
        newBooking.show = bookingShow._id;
        newBooking.totalAmount = seats.length * bookingShow.ticketPrice;
        newBooking.status = enum_types_1.BookingStatus.PENDING;
        newBooking.paymentStatus = enum_types_1.PaymentStatus.UNPAID;
        newBooking.expireAt = new Date(Date.now() + 10 * 60 * 1000);
        await newBooking.save();
        res.status(200).json({
            message: "booking created successfully",
            data: newBooking,
            success: true,
            status: "success",
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.createBooking = createBooking;
const updateBooking = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { seats, show } = req.body;
        const booking = await booking_model_1.default.findOne({ _id: id });
        if (!booking) {
            throw new apiError_utils_1.ApiError(`Booking: ${id} not found`, 404);
        }
        if (seats) {
            const bookingSeats = await showSteat_model_1.default.find({
                _id: { $in: seats },
            });
            if (bookingSeats.length !== seats.length) {
                throw new apiError_utils_1.ApiError("Some seats not found", 404);
            }
            booking.seats = bookingSeats.map((seat) => seat._id);
        }
        if (show) {
            const bookingShow = await show_model_1.default.findOne({ _id: show });
            if (!bookingShow) {
                throw new apiError_utils_1.ApiError(`Show: ${show} not found`, 404);
            }
            booking.show = bookingShow._id;
        }
        const bookingShow = await show_model_1.default.findById(booking.show);
        if (!bookingShow) {
            throw new apiError_utils_1.ApiError("Show not found", 404);
        }
        booking.totalAmount = booking.seats.length * bookingShow.ticketPrice;
        await booking.save();
        res.status(200).json({
            message: "Booking updated successfully",
            data: booking,
            status: "success",
            success: true,
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.updateBooking = updateBooking;
const deleteBooking = async (req, res, next) => {
    try {
        const { id } = req.params;
        const booking = await booking_model_1.default.findOne({ _id: id });
        if (!booking) {
            throw new apiError_utils_1.ApiError(`Booking: ${id} not found`, 404);
        }
        await booking_model_1.default.findByIdAndDelete(id);
        res.status(200).json({
            message: "Booking deleted successfully",
            data: booking,
            status: "success",
            success: true,
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.deleteBooking = deleteBooking;
