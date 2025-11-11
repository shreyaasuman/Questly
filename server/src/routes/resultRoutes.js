const express = require('express');
const router = express.Router();
const prisma = require('../prisma');

router.get('/:code/results', async (req, res) => {
  const { code } = req.params;
  const session = await prisma.gameSession.findUnique({ where: { code }, include: { players: { include: { answers: true } } } });
  if (!session) return res.status(404).json({ error: 'Not found' });
  res.json(session);
});

module.exports = router;
