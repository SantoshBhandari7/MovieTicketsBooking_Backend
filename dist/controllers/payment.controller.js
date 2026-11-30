"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deletePayment = exports.updatePayment = exports.createPayment = exports.getPaymentsById = exports.getAllPayments = void 0;
const payment_model_1 = __importDefault(require("../models/payment.model"));
const apiError_utils_1 = require("../utils/apiError.utils");
const booking_model_1 = __importDefault(require("../models/booking.model"));
const user_model_1 = __importDefault(require("../models/user.model"));
const getPagination_util_1 = require("../utils/getPagination.util");
const getAllPayments = async (req, res, next) => {
    try {
        const { query, order = "DESC", sortBy = "createdAt", limit = 10, page = 1, } = req.query;
        const perPage = Number(limit);
        const currentPage = Number(page);
        const skip = perPage * (currentPage - 1);
        const filter = {};
        if (query) {
            filter.$or = [
                {
                    transactionId: {
                        $regex: query,
                        $options: "i",
                    },
                },
                {
                    paymentStatus: {
                        $regex: query,
                        $options: "i",
                    },
                },
            ];
        }
        const payments = await payment_model_1.default.find(filter)
            .limit(perPage)
            .skip(skip)
            .sort({ [sortBy]: order === "DESC" ? -1 : 1 });
        const total_count = await payment_model_1.default.countDocuments(filter);
        res.status(200).json({
            message: "all payments are fetched",
            data: {
                payments,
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
exports.getAllPayments = getAllPayments;
const getPaymentsById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const payment = await payment_model_1.default.findById(id);
        if (!payment) {
            throw new apiError_utils_1.ApiError("payment not found", 404);
        }
        res.status(200).json({
            message: "payment fetch",
            data: payment,
            success: true,
            status: "success",
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.getPaymentsById = getPaymentsById;
const createPayment = async (req, res, next) => {
    try {
        const { booking, user, amount, provider, transactionId } = req.body;
        if (!booking || !user || !amount || !provider) {
            throw new apiError_utils_1.ApiError("all fields are required", 400);
        }
        const payment = new payment_model_1.default({
            amount,
            provider,
            transactionId,
        });
        const paymentBooking = await booking_model_1.default.findOne({ _id: booking });
        if (!paymentBooking) {
            throw new apiError_utils_1.ApiError("payment booking not found", 404);
        }
        payment.booking = paymentBooking._id;
        const paymentUser = await user_model_1.default.findOne({ _id: user });
        if (!paymentUser) {
            throw new apiError_utils_1.ApiError("payment user not found", 404);
        }
        payment.user = paymentUser._id;
        await payment.save();
        res.status(200).json({
            message: "create payment successfully",
            data: payment,
            success: true,
            status: "success",
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.createPayment = createPayment;
const updatePayment = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { booking, user, amount, provider, transactionId } = req.body;
        const payment = await payment_model_1.default.findById(id);
        if (!payment) {
            throw new apiError_utils_1.ApiError("payment not found", 404);
        }
        if (booking) {
            const paymentBooking = await booking_model_1.default.findOne({ _id: booking });
            if (!paymentBooking) {
                throw new apiError_utils_1.ApiError("payment booking not found", 404);
            }
            payment.booking = paymentBooking._id;
        }
        if (user) {
            const paymentUser = await user_model_1.default.findOne({ _id: user });
            if (!paymentUser) {
                throw new apiError_utils_1.ApiError("payment user not found", 404);
            }
            payment.user = paymentUser._id;
        }
        if (amount)
            payment.amount = amount;
        if (provider)
            payment.provider = provider;
        if (transactionId)
            payment.transactionId = transactionId;
        await payment.save();
        res.status(200).json({
            message: "payment updated successfully",
            data: payment,
            status: "success",
            success: true,
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.updatePayment = updatePayment;
const deletePayment = async (req, res, next) => {
    try {
        const { id } = req.params;
        const payment = await payment_model_1.default.findByIdAndDelete(id);
        if (!payment) {
            throw new apiError_utils_1.ApiError("payment not found", 404);
        }
        res.status(200).json({
            message: "payment deleted successfully",
            data: payment,
            status: "success",
            success: true,
        });
    }
    catch (error) {
        console.log(error);
        next(error);
    }
};
exports.deletePayment = deletePayment;
