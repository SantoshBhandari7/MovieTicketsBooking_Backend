"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const screen_controller_1 = require("../controllers/screen.controller");
const validator_middleware_1 = require("../middlewares/validator.middleware");
const screen_validator_1 = require("../validators/screen.validator");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const enum_types_1 = require("../@types/enum.types");
const router = express_1.default.Router();
router.get("/", (0, validator_middleware_1.validate)(screen_validator_1.ScreenQuery), screen_controller_1.getAllScreen);
router.get("/:id", (0, validator_middleware_1.validate)(screen_validator_1.getScreenByIdSchema), screen_controller_1.getScreenById);
router.post("/", (0, auth_middleware_1.authenticate)([enum_types_1.Role.SUPER_ADMIN, enum_types_1.Role.ADMIN]), (0, validator_middleware_1.validate)(screen_validator_1.createScreenSchema), screen_controller_1.createScreen);
router.put("/:id", (0, auth_middleware_1.authenticate)([enum_types_1.Role.SUPER_ADMIN, enum_types_1.Role.ADMIN]), (0, validator_middleware_1.validate)(screen_validator_1.updateScreenSchema), screen_controller_1.updateScreen);
router.delete("/:id", (0, auth_middleware_1.authenticate)([enum_types_1.Role.SUPER_ADMIN, enum_types_1.Role.ADMIN]), (0, validator_middleware_1.validate)(screen_validator_1.deleteScreenSchema), screen_controller_1.deleteScreen);
exports.default = router;
