"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Provider = exports.PaymentStatus = exports.BookingStatus = exports.SeatStatus = exports.Status = exports.Type = exports.Role = void 0;
var Role;
(function (Role) {
    Role["ADMIN"] = "ADMIN";
    Role["SUPER_ADMIN"] = "SUPER_ADMIN";
    Role["USER"] = "USER";
})(Role || (exports.Role = Role = {}));
var Type;
(function (Type) {
    Type["REGULAR"] = "REGULAR";
    Type["PREMIUM"] = "PREMIUM";
    Type["VIP"] = "VIP";
})(Type || (exports.Type = Type = {}));
var Status;
(function (Status) {
    Status["SCHEDULED"] = "SCHEDULED";
    Status["CANCELED"] = "CANCELED";
    Status["COMPLETED"] = "COMPLETED";
})(Status || (exports.Status = Status = {}));
var SeatStatus;
(function (SeatStatus) {
    SeatStatus["AVAILABLE"] = "AVAILABLE";
    SeatStatus["HELD"] = "HELD";
    SeatStatus["BOOKED"] = "BOOKED";
})(SeatStatus || (exports.SeatStatus = SeatStatus = {}));
var BookingStatus;
(function (BookingStatus) {
    BookingStatus["PENDING"] = "PENDING";
    BookingStatus["CANCELED"] = "CANCEL";
    BookingStatus["COMPLETED"] = "COMPLETED";
    BookingStatus["EXPIRED"] = "EXPIRED";
})(BookingStatus || (exports.BookingStatus = BookingStatus = {}));
var PaymentStatus;
(function (PaymentStatus) {
    PaymentStatus["UNPAID"] = "UNPAID";
    PaymentStatus["PAID"] = "PAID";
    PaymentStatus["FAILED"] = "FAILED";
    PaymentStatus["REFUND"] = "REFUND";
})(PaymentStatus || (exports.PaymentStatus = PaymentStatus = {}));
var Provider;
(function (Provider) {
    Provider["ESEWA"] = "ESEWA";
    Provider["KHALTI"] = "KHALTI";
    Provider["OTHERS"] = "OTHERS";
})(Provider || (exports.Provider = Provider = {}));
