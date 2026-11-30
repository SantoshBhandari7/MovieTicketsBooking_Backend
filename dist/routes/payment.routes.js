"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const payment_controller_1 = require("../controllers/payment.controller");
const validator_middleware_1 = require("../middlewares/validator.middleware");
const payment_validator_1 = require("../validators/payment.validator");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const enum_types_1 = require("../@types/enum.types");
const router = express_1.default.Router();
router.get("/", (0, validator_middleware_1.validate)(payment_validator_1.paymentQuery), payment_controller_1.getAllPayments);
router.get("/:id", (0, validator_middleware_1.validate)(payment_validator_1.getByIdPaymentSchema), payment_controller_1.getPaymentsById);
router.post("/", (0, auth_middleware_1.authenticate)([enum_types_1.Role.SUPER_ADMIN, enum_types_1.Role.ADMIN]), (0, validator_middleware_1.validate)(payment_validator_1.createPaymentSchema), payment_controller_1.createPayment);
router.put("/:id", (0, auth_middleware_1.authenticate)([enum_types_1.Role.SUPER_ADMIN, enum_types_1.Role.ADMIN]), (0, validator_middleware_1.validate)(payment_validator_1.updatePaymentSchema), payment_controller_1.updatePayment);
router.delete("/:id", (0, auth_middleware_1.authenticate)([enum_types_1.Role.SUPER_ADMIN, enum_types_1.Role.ADMIN]), (0, validator_middleware_1.validate)(payment_validator_1.deletePaymentSchema), payment_controller_1.deletePayment);
exports.default = router;
