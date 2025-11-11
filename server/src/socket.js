const { v4: uuidv4 } = require('uuid');
const prisma = require('./prisma');

module.exports = function(io, socket, redis) {
  function genCode() {
    return Math.random().toString(36).substring(2,8).toUpperCase();
  }

  socket.on('host:create_game', async (payload, ack) => {
    try {
      const { quizId, hostId } = payload;
      const code = genCode();
      const session = await prisma.gameSession.create({
        data: { quizId: parseInt(quizId), hostId: parseInt(hostId), code }
      });
      const key = `game:${code}`;
      await redis.hset(key, { quizId: String(quizId), hostId: String(hostId), status: 'waiting', currentQuestion: '0' });
      await redis.expire(key, 60 * 60);
      ack({ code });
    } catch (err) {
      console.error(err);
      ack({ error: err.message });
    }
  });

  socket.on('player:join', async (payload, ack) => {
    try {
      const { code, name } = payload;
      const key = `game:${code}`;
      const exists = await redis.exists(key);
      if (!exists) return ack({ error: 'Game not found' });
      const playerId = uuidv4();
      const playerData = JSON.stringify({ playerId, name, socketId: socket.id, score: 0 });
      await redis.rpush(`${key}:players`, playerData);
      socket.join(`room:${code}`);
      const list = await redis.lrange(`${key}:players`, 0, -1);
      const players = list.map(p => JSON.parse(p));
      io.to(`room:${code}`).emit('server:player_joined', { players });
      ack({ playerId, ok: true });
    } catch (err) {
      console.error(err);
      ack({ error: err.message });
    }
  });

  socket.on('host:start_game', async (payload) => {
    const { code } = payload;
    const key = `game:${code}`;
    await redis.hset(key, 'status', 'in_progress');
    const session = await prisma.gameSession.findUnique({ where: { code }, include: { quiz: { include: { questions: true } } } });
    if (!session) return;
    const questions = session.quiz.questions;
    const q = questions[0];
    await redis.hset(key, 'currentQuestion', String(q.id));
    io.to(`room:${code}`).emit('server:show_question', { questionId: q.id, text: q.text, options: q.options, timeLimit: q.timeLimit });
  });

  socket.on('player:submit_answer', async (payload, ack) => {
    try {
      const { code, playerId, questionId, selectedIndex } = payload;
      const key = `game:${code}:players`;
      const list = await redis.lrange(key, 0, -1);
      let updated = false;
      for (let i=0;i<list.length;i++) {
        const p = JSON.parse(list[i]);
        if (p.playerId === playerId) {
          const q = await prisma.question.findUnique({ where: { id: parseInt(questionId) } });
          let delta = 0;
          if (q.correctIndex === selectedIndex) delta = 100;
          p.score += delta;
          list[i] = JSON.stringify(p);
          updated = true;
          await redis.lset(key, i, list[i]);
          break;
        }
      }
      const players = list.map(p => JSON.parse(p));
      io.to(`room:${code}`).emit('server:leaderboard_update', { top: players.sort((a,b)=>b.score-a.score) });
      ack({ received: true });
    } catch (err) {
      console.error(err);
      ack({ error: err.message });
    }
  });

  socket.on('disconnect', () => {
    // TODO: handle disconnects
  });
};
