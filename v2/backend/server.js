const express = require('express');
const cors = require('cors');
const session = require('express-session');
const http = require('http');
const {Server} = require("socket.io");
const interviewSocket = require("./sockets/interviewSocket");
const passport = require('passport');
require('dotenv').config();
const sessionRoutes = require('./routes/session');
const authRoutes = require('./routes/auth');

require('./middleware/passport');

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
   cors: {
    origin: 'http://localhost:3000',
    methods: ["GET", "POST"],
    credentials: true
  }
});


io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);
  interviewSocket(socket, io);
});


app.use(cors(
    {
      origin :'http://localhost:3000',
      credentials: true,
      methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With", "Accept"]
    }
));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret:process.env.SESSION_SECRET,
  resave:false,
  saveUninitialized:false,
  cookie: {
        sameSite: 'lax',
        secure: false
    }
}))

app.use(passport.initialize());
app.use(passport.session());

// API routes

app.use('/api', sessionRoutes);
app.use('/api/auth',authRoutes);

const PORT = process.env.PORT || 8000;
server.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});
