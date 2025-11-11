const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const u = await prisma.user.upsert({
    where: { email: 'host@example.com' },
    update: {},
    create: { name: 'Host', email: 'host@example.com', passwordHash: '$2b$10$examplehashexamplehashex' }
  });

  await prisma.quiz.create({
    data: {
      title: 'Sample Quiz',
      category: 'General',
      createdBy: u.id,
      questions: {
        create: [
          { text: 'Which planet is closest to the Sun?', options: ['Venus','Mercury','Earth','Mars'], correctIndex: 1, timeLimit: 15 },
          { text: 'What is 2+2?', options: ['3','4','5','22'], correctIndex: 1, timeLimit: 10 }
        ]
      }
    }
  });

  console.log('Seed complete');
}

main().catch(e => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
