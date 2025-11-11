const express = require('express');
const router = express.Router();
const prisma = require('../prisma');

router.get('/', async (req, res) => {
  const quizzes = await prisma.quiz.findMany({ include: { questions: true } });
  res.json(quizzes);
});

router.post('/', async (req, res) => {
  const { title, category, creatorId, questions } = req.body;
  try {
    const quiz = await prisma.quiz.create({
      data: {
        title,
        category,
        createdBy: creatorId,
        questions: { create: questions }
      },
      include: { questions: true }
    });
    res.json(quiz);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const quiz = await prisma.quiz.findUnique({ where: { id }, include: { questions: true } });
  res.json(quiz);
});

module.exports = router;
