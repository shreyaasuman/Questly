require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');
const Redis = require('ioredis');
const prisma = require('./prisma');
const authRoutes = require('./routes/authRoutes');
const quizRoutes = require('./routes/quizRoutes');
const resultRoutes = require('./routes/resultRoutes');
const socketHandler = require('./socket');

const app = express();
app.use(express.json());
app.use(cors());

app.use('/api/auth', authRoutes);
app.use('/api/quizzes', quizRoutes);
app.use('/api/games', resultRoutes);

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: process.env.CLIENT_URL || 'http://localhost:5173' }
});

const redis = new Redis(process.env.REDIS_URL);

io.on('connection', (socket) => {
  console.log('socket connected', socket.id);
  socketHandler(io, socket, redis);
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
  console.log(`Questly server running on port ${PORT}`);
});
