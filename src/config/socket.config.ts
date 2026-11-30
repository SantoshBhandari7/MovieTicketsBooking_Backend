import { Server } from "socket.io";
import { Server as HttpServer } from "http";

let io: Server;

export const initializeSocket = (server: HttpServer) => {
  io = new Server(server, {
    cors: {
      origin: "http://localhost:3000",
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    console.log("Socket Connected", socket.id);
    socket.on("join-show ", (showId: string) => {
      socket.join(showId);
      console.log(`Socket ${socket.id} joined show ${showId}`);
    });
    socket.on("disconnect", () => {
      console.log("Socket disconnected:", socket.id);
    });
  });
  return io;
};

export const getIO = () => {
  if (!io) {
    throw new Error("Socket.Io has not been initialized");
  }
  return io;
};
