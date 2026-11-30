"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const errorHandler_middleware_1 = require("./middlewares/errorHandler.middleware");
const auth_routes_1 = __importDefault(require("./routes/auth.routes"));
const movie_routes_1 = __importDefault(require("./routes/movie.routes"));
const cinema_routes_1 = __importDefault(require("./routes/cinema.routes"));
const screen_routes_1 = __importDefault(require("./routes/screen.routes"));
const show_routes_1 = __importDefault(require("./routes/show.routes"));
const showSeat_routes_1 = __importDefault(require("./routes/showSeat.routes"));
const booking_routes_1 = __importDefault(require("./routes/booking.routes"));
const payment_routes_1 = __importDefault(require("./routes/payment.routes"));
const app = (0, express_1.default)();
// app.use();
app.use((0, cookie_parser_1.default)());
app.use(express_1.default.json());
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Server is running",
        data: null,
        success: true,
        status: "success",
    });
});
app.use("/api/v1/auth", auth_routes_1.default);
app.use("/api/v1/movies", movie_routes_1.default);
app.use("/api/v1/cinemas", cinema_routes_1.default);
app.use("/api/v1/screens", screen_routes_1.default);
app.use("/api/v1/shows", show_routes_1.default);
app.use("/api/v1/showSeats", showSeat_routes_1.default);
app.use("/api/v1/bookings", booking_routes_1.default);
app.use("/api/v1/payments", payment_routes_1.default);
app.use((req, res, next) => {
    const error = new Error(`Cannot on ${req.method} on ${req.path}`);
    error.statusCode = 404;
    error.status = "fail";
    next(error);
});
app.use(errorHandler_middleware_1.errorHandler);
exports.default = app;
