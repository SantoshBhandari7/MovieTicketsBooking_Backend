import "dotenv/config";
import app from "./app";
import { connectDb } from "./config/db.config";
import ENV_CONFIG from "./config/Env.config";
import { createServer } from "http";
import { initializeSocket } from "./config/socket.config";

const Port = ENV_CONFIG.port;
const DB_URI = ENV_CONFIG.DB_URI;

const server = createServer(app);
initializeSocket(server);

connectDb(DB_URI);

server.listen(Port, () => {
  console.log(`Server is running at http://localhost:${Port}`);
});
