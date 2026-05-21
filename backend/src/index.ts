import { createServer } from "node:http";
import { Server } from "socket.io";
import { createApp } from "./app.js";

const server = createServer();
const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

const app = createApp(io);

server.on("request", app);

io.on("connection", (socket) => {
  socket.on("join-agent", (agentId: string) => {
    socket.join(`agent:${agentId}`);
  });
});

server.listen(4000, () => {
  console.log("Sentryn backend listening on http://localhost:4000");
});

