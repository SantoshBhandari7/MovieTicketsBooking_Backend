"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getIO = exports.initializeSocket = void 0;
const socket_io_1 = require("socket.io");
let io;
const initializeSocket = (server) => {
    io = new socket_io_1.Server(server, {
        cors: {
            origin: "http://localhost:3000",
            credentials: true,
        },
    });
    io.on("connection", (socket) => {
        console.log("Socket Connected", socket.id);
        socket.on("join-show ", (showId) => {
            socket.join(showId);
            console.log(`Socket ${socket.id} joined show ${showId}`);
        });
        socket.on("disconnect", () => {
            console.log("Socket disconnected:", socket.id);
        });
    });
    return io;
};
exports.initializeSocket = initializeSocket;
const getIO = () => {
    if (!io) {
        throw new Error("Socket.Io has not been initialized");
    }
    return io;
};
exports.getIO = getIO;
