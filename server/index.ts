import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" },
});

io.on("connection", (socket) => {
  console.log("Connected:", socket.id);

  socket.on("join-room", (roomId) => { // handle joining a room
    socket.join(roomId);
    console.log(`${socket.id} joined ${roomId}! Say Hi!`); 
    socket.to(roomId).emit("user-joined", socket.id);
  });

  socket.on("disconnect", () => {
    console.log("Disconnected:", socket.id);
  });
});

server.listen(5001, () => { //hardcoded port number, change later
  console.log("The Socket server running on port 5001!");
});
