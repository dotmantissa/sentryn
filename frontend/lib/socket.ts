import { io, type Socket } from "socket.io-client";

let socket: Socket | null = null;

export function getSocket() {
  if (process.env.NEXT_PUBLIC_USE_MOCK === "true") return null;
  if (!socket) {
    const target = process.env.NEXT_PUBLIC_BACKEND_URL || "https://sentryn.vercel.app";
    socket = io(target, { transports: ["websocket", "polling"] });
  }
  return socket;
}
