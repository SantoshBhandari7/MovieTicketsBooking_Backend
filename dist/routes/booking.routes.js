"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const booking_controller_1 = require("../controllers/booking.controller");
const validator_middleware_1 = require("../middlewares/validator.middleware");
const booking_validator_1 = require("../validators/booking.validator");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const enum_types_1 = require("../@types/enum.types");
const router = express_1.default.Router();
router.get("/", (0, auth_middleware_1.authenticate)([enum_types_1.Role.ADMIN, enum_types_1.Role.SUPER_ADMIN]), (0, validator_middleware_1.validate)(booking_validator_1.BookingQuerySchema), booking_controller_1.getAllBooking);
router.get("/:id", (0, auth_middleware_1.authenticate)([enum_types_1.Role.USER]), (0, validator_middleware_1.validate)(booking_validator_1.getByIdBookingSchema), booking_controller_1.getBookingById);
router.post("/", (0, auth_middleware_1.authenticate)(), (0, validator_middleware_1.validate)(booking_validator_1.createBookingSchema), booking_controller_1.createBooking);
router.put("/:id", (0, auth_middleware_1.authenticate)([enum_types_1.Role.ADMIN, enum_types_1.Role.SUPER_ADMIN]), (0, validator_middleware_1.validate)(booking_validator_1.updateBookingSchema), booking_controller_1.updateBooking);
router.delete("/:id", (0, auth_middleware_1.authenticate)([enum_types_1.Role.ADMIN, enum_types_1.Role.SUPER_ADMIN]), (0, validator_middleware_1.validate)(booking_validator_1.deleteBookingSchema), booking_controller_1.deleteBooking);
exports.default = router;
