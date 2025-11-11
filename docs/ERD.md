# ERD - Questly (summary)

Postgres tables:
- users (id, name, email, password_hash, role, createdAt)
- quizzes (id, title, category, createdBy)
- questions (id, quizId, text, options JSON, correctIndex, timeLimit)
- game_sessions (id, quizId, hostId, code, status, startedAt, endedAt)
- players (id, gameId, name, socketId, score, joinedAt)
- answers (id, playerId, questionId, selectedIndex, isCorrect, answeredAt)

Redis keys (runtime):
- game:{code} -> hash { quizId, hostId, status, currentQuestion }
- game:{code}:players -> list of player JSON
- leaderboard:{code} -> sorted set playerId => score
