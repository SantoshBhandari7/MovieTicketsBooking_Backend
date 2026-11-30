"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDb = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const connectDb = (DB_URI) => {
    mongoose_1.default
        .connect(DB_URI)
        .then(() => {
        console.log("DataBase is connected");
    })
        .catch((error) => {
        console.log("Database connection failed");
        console.log(error);
    });
};
exports.connectDb = connectDb;
