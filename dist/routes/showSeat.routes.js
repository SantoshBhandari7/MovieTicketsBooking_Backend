"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const showSeat_controller_1 = require("../controllers/showSeat.controller");
const validator_middleware_1 = require("../middlewares/validator.middleware");
const showSeat_validator_1 = require("../validators/showSeat.validator");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const enum_types_1 = require("../@types/enum.types");
const router = express_1.default.Router();
router.get("/", (0, validator_middleware_1.validate)(showSeat_validator_1.ShowSeatsQuery), showSeat_controller_1.getAllSeats);
router.get("/:id", (0, validator_middleware_1.validate)(showSeat_validator_1.getByIdShowSeatsSchema), showSeat_controller_1.getSeatsById);
router.post("/", (0, auth_middleware_1.authenticate)([enum_types_1.Role.SUPER_ADMIN, enum_types_1.Role.ADMIN]), (0, validator_middleware_1.validate)(showSeat_validator_1.createShowSeatsSchema), showSeat_controller_1.createSeats);
router.put("/:id", (0, auth_middleware_1.authenticate)([enum_types_1.Role.SUPER_ADMIN, enum_types_1.Role.ADMIN]), (0, validator_middleware_1.validate)(showSeat_validator_1.updateShowSeatsSchema), showSeat_controller_1.updateSeats);
router.delete("/:id", (0, auth_middleware_1.authenticate)([enum_types_1.Role.SUPER_ADMIN, enum_types_1.Role.ADMIN]), (0, validator_middleware_1.validate)(showSeat_validator_1.deleteShowSeatsSchema), showSeat_controller_1.deleteSeat);
exports.default = router;
