"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const show_controller_1 = require("../controllers/show.controller");
const validator_middleware_1 = require("../middlewares/validator.middleware");
const show_validator_1 = require("../validators/show.validator");
const auth_middleware_1 = require("../middlewares/auth.middleware");
const enum_types_1 = require("../@types/enum.types");
const router = express_1.default.Router();
router.get("/", (0, validator_middleware_1.validate)(show_validator_1.showQuery), show_controller_1.getAllShow);
router.get("/:id", (0, validator_middleware_1.validate)(show_validator_1.getByIdShowSchema), show_controller_1.getShowById);
router.post("/", (0, auth_middleware_1.authenticate)([enum_types_1.Role.SUPER_ADMIN, enum_types_1.Role.ADMIN]), (0, validator_middleware_1.validate)(show_validator_1.createShowSchema), show_controller_1.createShow);
router.put("/:id", (0, auth_middleware_1.authenticate)([enum_types_1.Role.SUPER_ADMIN, enum_types_1.Role.ADMIN]), (0, validator_middleware_1.validate)(show_validator_1.updateShowSchema), show_controller_1.updateShow);
router.delete("/:id", (0, auth_middleware_1.authenticate)([enum_types_1.Role.SUPER_ADMIN, enum_types_1.Role.ADMIN]), (0, validator_middleware_1.validate)(show_validator_1.deleteShowSchema), show_controller_1.deleteShow);
exports.default = router;
