// backend/server.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const http = require('http');
const {Server} = require("socket.io");
const interviewSocket = require("./sockets/interviewSocket");

const app = express();
const server = http.createServer(app);


const io = new Server(server, {
   cors: { 
    origin: '*',
    methods: ["GET", "POST"] 
} });


io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);
  interviewSocket(socket, io);
});


app.use(cors(
    {origin :  "http://localhost:3000"}
));
app.use(express.json());

// API routes
const sessionRoutes = require('./routes/session');
app.use('/api', sessionRoutes);

const PORT = process.env.PORT || 8000;
server.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});
