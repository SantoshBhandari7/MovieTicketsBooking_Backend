"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cinema_controller_1 = require("../controllers/cinema.controller");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const validator_middleware_1 = require("../middlewares/validator.middleware");
const cinema_validator_1 = require("../validators/cinema.validator");
const enum_types_1 = require("../@types/enum.types");
const router = express_1.default.Router();
router.get("/", (0, validator_middleware_1.validate)(cinema_validator_1.cinemaQuery), cinema_controller_1.getAllCinema);
router.get("/:id", (0, validator_middleware_1.validate)(cinema_validator_1.cinemaByIdSchema), cinema_controller_1.getCinemaById);
router.post("/", (0, auth_middleware_1.authenticate)([enum_types_1.Role.SUPER_ADMIN, enum_types_1.Role.ADMIN]), (0, validator_middleware_1.validate)(cinema_validator_1.createCinemaSchema), cinema_controller_1.createCinema);
router.put("/:id", (0, auth_middleware_1.authenticate)([enum_types_1.Role.ADMIN, enum_types_1.Role.SUPER_ADMIN]), (0, validator_middleware_1.validate)(cinema_validator_1.updateCinemaSchema), cinema_controller_1.updateCinema);
router.delete("/:id", (0, auth_middleware_1.authenticate)([enum_types_1.Role.SUPER_ADMIN, enum_types_1.Role.ADMIN]), (0, validator_middleware_1.validate)(cinema_validator_1.deleteCinemaSchema), cinema_controller_1.deleteCinema);
exports.default = router;
