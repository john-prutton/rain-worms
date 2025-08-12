import {Server} from "socket.io"

const io = new Server(3001, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

const gameState: { players: {id: string, name: string}[] } = {
  players: [],
}

io.on("connection", (socket) => {
  socket.on("client:join-game", ({playerName}) => {
    console.log("Player joined:", playerName);
    gameState.players.push({id: socket.id, name: playerName});
    io.emit("server:player-joined", { playerName, players: gameState.players }); 
  });

  socket.on("disconnect", () => {
    console.log("A user disconnected");
  });
})