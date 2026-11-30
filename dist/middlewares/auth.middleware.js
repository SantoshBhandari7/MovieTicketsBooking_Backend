"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticate = void 0;
const apiError_utils_1 = require("../utils/apiError.utils");
const jwt_utils_1 = require("../utils/jwt.utils");
const authenticate = (roles) => {
    return async (req, res, next) => {
        try {
            const access_token = req.cookies["access_token"];
            if (!access_token) {
                throw new apiError_utils_1.ApiError("Unauthorized, Access denied", 401);
            }
            const decoded_date = (0, jwt_utils_1.verifyJwtToken)(access_token);
            if (!decoded_date) {
                throw new apiError_utils_1.ApiError("Unauthorized, access denied", 401);
            }
            if (decoded_date.exp * 60 * 60 * 1000 <= Date.now()) {
                throw new apiError_utils_1.ApiError("Unauthorized, token is expired", 401);
            }
            if (roles && !roles.includes(decoded_date.role)) {
                throw new apiError_utils_1.ApiError("Unauthorized, Access denied", 403);
            }
            req.user = {
                _id: decoded_date._id,
                email: decoded_date.email,
                full_name: decoded_date.full_name,
                role: decoded_date.role,
            };
            next();
        }
        catch (error) {
            console.log(error);
            next(error);
        }
    };
};
exports.authenticate = authenticate;
