"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const app_1 = __importDefault(require("./app"));
const db_config_1 = require("./config/db.config");
const Env_config_1 = __importDefault(require("./config/Env.config"));
const http_1 = require("http");
const socket_config_1 = require("./config/socket.config");
const Port = Env_config_1.default.port;
const DB_URI = Env_config_1.default.DB_URI;
const server = (0, http_1.createServer)(app_1.default);
(0, socket_config_1.initializeSocket)(server);
(0, db_config_1.connectDb)(DB_URI);
server.listen(Port, () => {
    console.log(`Server is running at http://localhost:${Port}`);
});
