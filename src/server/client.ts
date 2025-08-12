import { io, Socket } from "socket.io-client"

export const ClientSocket = io(
  "http://localhost:3001",
)
