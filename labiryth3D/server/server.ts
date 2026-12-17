import { WebSocketServer, type WebSocket } from "ws";

const PORT = 3001;

const wss = new WebSocketServer({ port: PORT });
const rooms = new Map<string, Set<WebSocket>>();

wss.on("connection", (socket, request) => {
  const url = new URL(request.url ?? "/", "http://localhost");
  const room = url.searchParams.get("room");

  if (room === null) {
    socket.close();

    return;
  }

  const members = rooms.get(room) ?? new Set<WebSocket>();
  members.add(socket);
  rooms.set(room, members);
  
  socket.on("message", (data) => {
    for (const other of members) {
      if (other !== socket) {
        other.send(String(data));
      }
    }
  });
   socket.on("close", () => {
      members.delete(socket);

      if (members.size === 0) {
        rooms.delete(room);
      }
    });
  console.log("ktoś się połączył:", request.url);
});

console.log(`WebSocket server: ws://localhost:${PORT}`);
