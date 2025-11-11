# API Specification (Questly)

## Auth
- POST /api/auth/register
  - body: { name, email, password }
  - returns: { id, email }

- POST /api/auth/login
  - body: { email, password }
  - returns: { token }

## Quizzes
- GET /api/quizzes
- POST /api/quizzes
  - body: { title, category, creatorId, questions: [{text, options, correctIndex, timeLimit}] }
- GET /api/quizzes/:id

## Game Results
- GET /api/games/:code/results
