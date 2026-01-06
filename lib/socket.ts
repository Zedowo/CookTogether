import { io } from "socket.io-client";
export const socket = io("http://localhost:5001", { // prevent multiple socket instances
  autoConnect: true,
});